-- FASE 1 / ARCHIVIO SCHEDINE ONLINE
-- Applicare SOLO nel progetto Supabase privato dopo aver verificato proprietario e backup.
-- Non tocca Excel, GitHub Pages o localStorage; non contiene credenziali.

create extension if not exists pgcrypto;

create table if not exists public.wallet_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source text not null check (source in ('excel','app')),
  source_key text not null check (length(source_key) between 1 and 200),
  match_round integer check (match_round between 1 and 38),
  entry_type text not null check (entry_type in ('bet','topup','withdrawal')),
  amount numeric(12,2) not null check (amount > 0),
  status text check (status is null or status in ('open','won','lost')),
  payout numeric(12,2) not null default 0 check (payout >= 0),
  description text not null default '',
  selections jsonb not null default '[]'::jsonb
    check (jsonb_typeof(selections) = 'array'),
  metadata jsonb not null default '{}'::jsonb
    check (jsonb_typeof(metadata) = 'object'),
  entry_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  revision bigint not null default 1 check (revision >= 1),
  unique (user_id, source, source_key),
  constraint bet_status_valid check (
    (entry_type = 'bet' and status in ('open','won','lost'))
    or (entry_type <> 'bet' and status is null)
  ),
  constraint won_payout_valid check (
    entry_type <> 'bet'
    or status = 'won'
    or payout = 0
  )
);

-- Ogni utente vede SOLO le proprie righe. Le chiavi pubblicabili (anon) non
-- sono chiavi amministratore; nessuna SERVICE_ROLE_KEY nel sito statico.
alter table public.wallet_entries enable row level security;

revoke all on public.wallet_entries from anon;
grant select, insert, update on public.wallet_entries to authenticated;

drop policy if exists "wallet_select_own" on public.wallet_entries;
create policy "wallet_select_own"
  on public.wallet_entries for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "wallet_insert_own" on public.wallet_entries;
create policy "wallet_insert_own"
  on public.wallet_entries for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "wallet_update_own" on public.wallet_entries;
create policy "wallet_update_own"
  on public.wallet_entries for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Nessuna eliminazione fisica disponibile al client: eventuali cancellazioni
-- richiederanno un flusso di conferma e audit dedicato.

create or replace function public.wallet_set_updated_at()
returns trigger language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  new.revision = old.revision + 1;
  return new;
end;
$$;

drop trigger if exists wallet_entries_update_revision on public.wallet_entries;
create trigger wallet_entries_update_revision
  before update on public.wallet_entries
  for each row execute function public.wallet_set_updated_at();

create index if not exists wallet_entries_user_round_idx
  on public.wallet_entries (user_id, match_round);
