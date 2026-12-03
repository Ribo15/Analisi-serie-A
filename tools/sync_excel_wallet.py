#!/usr/bin/env python3
"""Read the official Dropbox SCHEDINE sheet and safely reconcile only source=excel rows.
Runs in GitHub Actions with secrets; no password or privileged key belongs in GitHub files.
No delete operation is implemented. Use --apply only after a successful dry-run.
"""
import argparse
import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from decimal import Decimal, InvalidOperation
from io import BytesIO

DROPBOX_PATH = "/Prono/PronosticiRibo15.xlsx"
SUPABASE_PROJECT = "esconlbopmnwsorenrkd"
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
      "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      "p": "http://schemas.openxmlformats.org/package/2006/relationships"}
ROOT = "https://%s.supabase.co/rest/v1/wallet_entries" % SUPABASE_PROJECT


def request(url, data=None, headers=None, method=None):
    raw = None if data is None else (data if isinstance(data, bytes) else json.dumps(data).encode())
    hdr = dict(headers or {})
    if data is not None and not isinstance(data, bytes):
        hdr.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=raw, headers=hdr, method=method)
    try:
        with urllib.request.urlopen(req, timeout=50) as resp:
            body = resp.read()
            return json.loads(body) if resp.headers.get("Content-Type", "").startswith("application/json") and body else body
    except urllib.error.HTTPError as e:
        # Never echo HTTP response bodies: they may contain credentials, IDs or user data.
        raise RuntimeError("HTTP %s at %s" % (e.code, url.split("?")[0])) from None


def dropbox_file():
    key = os.environ["DROPBOX_APP_KEY"]
    secret = os.environ["DROPBOX_APP_SECRET"]
    refresh = os.environ["DROPBOX_REFRESH_TOKEN"]
    import base64
    auth = base64.b64encode(("%s:%s" % (key, secret)).encode()).decode()
    from urllib.parse import urlencode
    token_res = request(
        "https://api.dropboxapi.com/oauth2/token",
        urlencode({"grant_type": "refresh_token", "refresh_token": refresh}).encode(),
        {"Authorization": "Basic " + auth,
         "Content-Type": "application/x-www-form-urlencoded"}, "POST")
    token = token_res["access_token"]
    hdr = {"Authorization": "Bearer " + token}
    info = request("https://api.dropboxapi.com/2/files/get_metadata",
                   {"path": DROPBOX_PATH}, hdr, "POST")
    binary = request("https://content.dropboxapi.com/2/files/download", b"",
                     {**hdr, "Dropbox-API-Arg": json.dumps({"path": DROPBOX_PATH})}, "POST")
    return binary, info["rev"]


def col_num(a):
    n = 0
    for ch in a:
        n = n * 26 + ord(ch) - 64
    return n


def text(s):
    return " ".join(str(s or "").strip().split())


def num(v):
    if v is None or str(v).strip() == "":
        return Decimal("0")
    try:
        n = Decimal(str(v).replace(",", ".").strip())
    except InvalidOperation:
        raise ValueError("Invalid money cell")
    if n < 0 or n != n.quantize(Decimal("0.01")):
        raise ValueError("Invalid or negative money cell")
    return n


def as_round(v):
    try:
        d = Decimal(str(v))
        n = int(d)
        return n if d == n and 1 <= n <= 38 else None
    except Exception:
        return None


def excel_date(v):
    s = str(v or "").strip()
    if not s:
        return None
    try:
        if re.fullmatch(r"\d{4,5}(?:\.0+)?", s):
            return dt.date(1899, 12, 30) + dt.timedelta(days=int(float(s)))
        for fmt in ("%Y-%m-%d", "%m/%d/%y", "%m/%d/%Y", "%d/%m/%Y"):
            try:
                return dt.datetime.strptime(s, fmt).date()
            except ValueError:
                continue
    except (ValueError, OverflowError):
        return None
    return None


def extract_rows(blob):
    with zipfile.ZipFile(BytesIO(blob)) as z:
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rel = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        sheet_el = next((x for x in wb.findall(".//m:sheet", NS)
                         if x.attrib.get("name", "").strip().upper() == "SCHEDINE"), None)
        if sheet_el is None:
            raise ValueError("Sheet SCHEDINE not found")
        rid = sheet_el.attrib["{%s}id" % NS["r"]]
        relation = next((x for x in rel if x.attrib.get("Id") == rid), None)
        if relation is None:
            raise ValueError("SCHEDINE XML relationship not found")
        target = relation.attrib["Target"].lstrip("/")
        path = target if target.startswith("xl/") else "xl/" + target
        shared = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            shared = ["".join((n.text or "") for n in si.iter("{%s}t" % NS["m"]))
                      for si in root.findall("m:si", NS)]
        sheet = ET.fromstring(z.read(path))
        rows = []
        for row in sheet.findall(".//m:sheetData/m:row", NS):
            cells = {}
            for c in row.findall("m:c", NS):
                addr = c.attrib.get("r", "")
                m = re.match(r"([A-Z]+)", addr)
                if not m:
                    continue
                v = c.find("m:v", NS)
                t = c.attrib.get("t", "")
                if t == "inlineStr":
                    inline = c.find("m:is", NS)
                    value = "".join(inline.itertext()) if inline is not None else ""
                elif v is None:
                    value = ""
                elif t == "s":
                    value = shared[int(v.text)]
                else:
                    value = v.text or ""
                if text(value):
                    cells[col_num(m.group(1))] = text(value)
            if cells:
                rows.append(cells)
        return rows


def parse_sheet(rows, revision):
    header_at = None
    home_col = away_col = round_col = None
    slots = {}
    for ix, row in enumerate(rows):
        normalized = {c: text(v).upper().replace(" ", "") for c, v in row.items()}
        for c, v in normalized.items():
            m = re.fullmatch(r"GIOC\.?([1-5])", v)
            if m:
                slots[int(m.group(1))] = c
        if len(slots) == 5 and "GIORNATA" in normalized.values() and "SQUADRACASA" in normalized.values():
            header_at = ix
            round_col = next(c for c, v in normalized.items() if v == "GIORNATA")
            home_col = next(c for c, v in normalized.items() if v == "SQUADRACASA")
            away_col = next(c for c, v in normalized.items() if "SQUADRAF.CASA" in v or v == "SQUADRAF.CASA")
            break
        slots = {}
    if header_at is None:
        raise ValueError("SCHEDINE game table columns not found")

    # Ricarica (top-up) summary sits directly above the fixture table.
    # Require a known round in the summary, then take the first numeric value right of it.
    topups = {}
    for row in rows[:header_at]:
        for c, v in row.items():
            rnd = as_round(v)
            if rnd is not None and c + 1 in row:
                try:
                    amount = num(row[c + 1])
                except ValueError:
                    continue
                if rnd not in topups:
                    topups[rnd] = amount
                break

    entries = {}
    current = {}
    for row in rows[header_at + 1:]:
        rnd = as_round(row.get(round_col))
        if rnd is None:
            continue
        home = text(row.get(home_col))
        away = text(row.get(away_col))
        # The Excel footer uses merged/shifted labels in some revisions.
        # Detect GIOCATA/VITTORIA by repeated footer markers, not by home/away cells.
        markers = [text(v).upper() for v in row.values()]
        if markers.count("GIOCATA") >= 2:
            current.setdefault(rnd, {})["stakes"] = row
        elif markers.count("VITTORIA") >= 2:
            current.setdefault(rnd, {})["wins"] = row
        elif home and away:
            for slot, col in slots.items():
                market = text(row.get(col))
                if market:
                    current.setdefault(rnd, {}).setdefault("selections", {}).setdefault(slot, []).append({
                        "home": home, "away": away, "market": market, "odds": None,
                        "_fixture_date": row.get(round_col + 1)})
    for rnd in sorted(current):
        group = current[rnd]
        stakes = group.get("stakes", {})
        wins = group.get("wins", {})
        for slot, col in sorted(slots.items()):
            stake = num(stakes.get(col))
            payout = num(wins.get(col))
            picks = group.get("selections", {}).get(slot, [])
            if stake == 0:
                if payout > 0:
                    raise ValueError("Winning amount without stake in G%s slot %s" % (rnd, slot))
                continue
            if not picks:
                raise ValueError("Stake with no selections in G%s slot %s" % (rnd, slot))
            dates = [excel_date(p.pop("_fixture_date")) for p in picks]
            # An unsettled future bet must not be declared lost.
            status = "won" if payout > 0 else (
                "open" if any(d is None or d >= dt.date.today() for d in dates) else "lost")
            key = "seriea-2026-r%02d-b%s" % (rnd, slot)
            entries[key] = {"source": "excel", "source_key": key, "match_round": rnd,
                            "entry_type": "bet", "amount": str(stake), "status": status,
                            "payout": str(payout), "entry_date": None,
                            "description": "Schedina Excel • giornata %s • n. %s" % (rnd, slot),
                            "selections": picks,
                            "metadata": {"source": "official", "sheet": "SCHEDINE",
                                         "workbook": "PronosticiRibo15.xlsx", "rev": revision, "slot": slot}}
    for rnd, amount in sorted(topups.items()):
        if amount <= 0:
            continue
        key = "seriea-2026-r%02d-topup" % rnd
        entries[key] = {"source": "excel", "source_key": key, "match_round": rnd,
                        "entry_type": "topup", "amount": str(amount), "status": None,
                        "payout": "0", "entry_date": None,
                        "description": "Ricarica Excel • giornata %s" % rnd,
                        "selections": [],
                        "metadata": {"source": "official", "sheet": "SCHEDINE",
                                     "workbook": "PronosticiRibo15.xlsx", "rev": revision}}
    return entries


def sync(entries, rev, apply):
    key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    hdr = {"apikey": key, "Authorization": "Bearer " + key}
    from urllib.parse import urlencode
    old = request(ROOT + "?" + urlencode({"select": "user_id,source_key,source,match_round,entry_type,amount,status,payout,selections,description,metadata",
                                           "source": "eq.excel", "limit": 1000}), headers=hdr)
    users = set(r["user_id"] for r in old)
    if len(users) != 1:
        raise ValueError("Expected exactly one existing Excel archive owner")
    user_id = users.pop()
    by_key = {r["source_key"]: r for r in old}
    if len(by_key) != len(old):
        raise ValueError("Duplicate source keys in online archive")
    missing = set(by_key) - set(entries)
    if missing:
        raise ValueError("Excel appears incomplete: %s previously imported keys missing. NO WRITES." % len(missing))
    # If the workbook has the same revision as the imported snapshot, monetary
    # values must match exactly. A mismatch indicates a parser/mapping error.
    # Fail before any write, even if --apply was requested.
    for sk in set(by_key) & set(entries):
        old_row = by_key[sk]
        if (old_row.get("metadata") or {}).get("rev") == rev:
            e = entries[sk]
            if (Decimal(str(old_row["amount"])) != Decimal(e["amount"]) or
                Decimal(str(old_row["payout"])) != Decimal(e["payout"]) or
                old_row["status"] != e["status"] or old_row["entry_type"] != e["entry_type"]):
                raise ValueError("Same Dropbox revision disagrees with imported financial data. NO WRITES.")
    new_keys = set(entries) - set(by_key)
    if len(new_keys) > 20:
        raise ValueError("Unexpected spike of %s new records; review before applying" % len(new_keys))
    changes = []
    compare = ("match_round", "entry_type", "amount", "status", "payout", "selections")
    for sk, e in sorted(entries.items()):
        old_row = by_key.get(sk)
        if not old_row or any(
            (Decimal(str(old_row[f])) != Decimal(str(e[f])) if f in ("amount", "payout")
             else old_row[f] != e[f]) for f in compare):
            changes.append((sk, e, old_row))
    print("Excel revision: %s; Excel entries: %d; cloud Excel entries: %d; new: %d; modified: %d; cloud app entries: untouched." %
          (rev, len(entries), len(old), len(new_keys), len(changes) - len(new_keys)))
    if not apply:
        print("DRY RUN - no data written. Set apply=true in GitHub Actions after review.")
        return
    for sk, entry, previous in changes:
        payload = {**entry, "user_id": user_id}
        if previous is None:
            request(ROOT, [payload], {**hdr, "Prefer": "return=minimal"}, "POST")
        else:
            # PATCH only this user's exact Excel record, NEVER app entries.
            url = ROOT + "?" + urlencode({"user_id": "eq." + user_id, "source": "eq.excel",
                                           "source_key": "eq." + sk})
            request(url, payload, {**hdr, "Prefer": "return=minimal"}, "PATCH")
    print("Applied %d Excel-only changes; no app records modified or deleted." % len(changes))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    blob, rev = dropbox_file()
    if len(blob) < 5000 or len(blob) > 30 * 1024 * 1024:
        raise ValueError("Unexpected workbook size")
    entries = parse_sheet(extract_rows(blob), rev)
    if not entries:
        raise ValueError("No official Excel entries found")
    sync(entries, rev, args.apply)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print("ABORT: %s" % exc, file=sys.stderr)
        sys.exit(1)
