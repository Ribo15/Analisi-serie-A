#!/usr/bin/env python3
"""Read-only daily backup of BetWallet monetary ledger to a JSON file.
Only use with encrypted artifact upload. No credentials or transaction details
are emitted to CI logs. This script NEVER modifies the database.
"""
import datetime as dt
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request
from decimal import Decimal

PROJECT_ID = "esconlbopmnwsorenrkd"
ENDPOINT = f"https://{PROJECT_ID}.supabase.co/rest/v1/wallet_entries"
COLUMNS = ("id", "user_id", "source", "source_key", "entry_date",
           "match_round", "entry_type", "amount", "status", "payout",
           "description", "revision", "created_at")
PAGE_SIZE = 500


def fetch_entries():
    key = os.environ["SUPABASE_SERVICE_ROLE_KEY"].strip()
    if not key:
        raise ValueError("Missing Supabase backup secret")
    query = urllib.parse.urlencode({"select": ",".join(COLUMNS), "order": "created_at.asc,id.asc"})
    records = []
    for offset in range(0, 100000, PAGE_SIZE):
        headers = {
            "apikey": key, "Authorization": "Bearer " + key,
            "Range-Unit": "items", "Range": f"{offset}-{offset+PAGE_SIZE-1}",
        }
        req = urllib.request.Request(ENDPOINT + "?" + query, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=45) as res:
                batch = json.load(res)
        except urllib.error.HTTPError as error:
            raise RuntimeError(f"Supabase query failed: HTTP {error.code}") from None
        if not isinstance(batch, list):
            raise RuntimeError("Unexpected Supabase data")
        records.extend(batch)
        if len(batch) < PAGE_SIZE:
            return records
    raise RuntimeError("Unbounded ledger result: backup aborted")


def positive_money(value):
    d = Decimal(str(value))
    if not d.is_finite() or d < 0 or d != d.quantize(Decimal("0.01")):
        raise ValueError("Invalid money in ledger")
    return d


def create_backup(rows):
    if not rows:
        raise ValueError("Empty ledger: never replace backup with an empty file")
    ids = set()
    keys = set()
    users = set()
    excel_count = 0
    topups = stakes = payouts = withdrawals = Decimal("0")
    for row in rows:
        if not isinstance(row, dict) or set(row) != set(COLUMNS):
            raise ValueError("Missing or unexpected fields in ledger")
        entry_id = row["id"]
        unique_key = (row["user_id"], row["source"], row["source_key"])
        if entry_id in ids or unique_key in keys:
            raise ValueError("Duplicate ledger entries")
        ids.add(entry_id)
        keys.add(unique_key)
        users.add(row["user_id"])
        if row["source"] == "excel":
            excel_count += 1
        elif row["source"] != "app":
            raise ValueError("Unknown ledger source")
        amount = positive_money(row["amount"])
        payout = positive_money(row["payout"])
        typ = row["entry_type"]
        if typ == "topup":
            topups += amount
        elif typ == "withdrawal":
            withdrawals += amount
        elif typ == "bet":
            stakes += amount
            payouts += payout
        else:
            raise ValueError("Unknown entry type")
    if len(users) != 1:
        raise ValueError("Expected exactly one BetWallet account")
    if excel_count < 26:
        raise ValueError("Historical Excel entries missing: backup aborted")
    summary = {
        "movements": len(rows),
        "excel_entries": excel_count,
        "app_entries": len(rows) - excel_count,
        "topups_eur": str(topups),
        "stakes_eur": str(stakes),
        "payouts_eur": str(payouts),
        "withdrawals_eur": str(withdrawals),
        "balance_eur": str(topups - stakes + payouts - withdrawals),
    }
    return {
        "format": "betwallet-economic-backup",
        "version": 1,
        "created_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        "project": PROJECT_ID,
        "summary": summary,
        "movements": rows,
        "note": "Financial movements only. No selections or passwords. Restore requires controlled validation.",
    }


def main():
    if len(sys.argv) != 2:
        raise ValueError("Usage: backup_economic.py OUTPUT_FILE")
    path = pathlib.Path(sys.argv[1])
    path.parent.mkdir(parents=True, exist_ok=True)
    backup = create_backup(fetch_entries())
    path.write_text(json.dumps(backup, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Validated economic backup: {backup['summary']['movements']} movements; "
          f"{backup['summary']['excel_entries']} protected Excel entries. No data printed.")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(f"Backup FAILED: {error}", file=sys.stderr)
        sys.exit(1)
