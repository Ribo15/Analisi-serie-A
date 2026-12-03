# BetWallet – sincronizzazione ufficiale da Excel a Supabase

Stato: infrastruttura predisposta il 3 dicembre 2026. **Non attiva in scrittura finché non vengono configurate le credenziali e abilitata esplicitamente.**

## Scopo e limitazioni

- Fonte: file Dropbox `/Prono/PronosticiRibo15.xlsx`, foglio `SCHEDINE`.
- Destinazione: Supabase, tabella `public.wallet_entries`, **solo** righe `source='excel'`.
- Le nuove schedine create da BetWallet (`source='app'`) non vengono modificate né eliminate.
- Nessuna cancellazione automatica delle vecchie registrazioni Excel.
- Ricariche e schedine hanno una chiave univoca basata su giornata e posizione (GIOC.1–GIOC.5).
- In caso di righe precedentemente importate assenti, numeri non validi, eccessive aggiunte o incoerenze rispetto a una revisione Dropbox invariata, lo script si arresta **prima di scrivere**.
- La sincronizzazione è a cadenza giornaliera, non istantanea e **non aggiorna le analisi/pronostici del sito**.
- Non sincronizza BetWallet → Excel.

## Attivazione (le credenziali vanno inserite solo in GitHub, mai in chat)

1. Crea un'app Dropbox personale dalla [console Dropbox Developers](https://www.dropbox.com/developers/apps), con accesso **Full Dropbox** e permessi `files.metadata.read` e `files.content.read`. L'app non deve essere pubblicata.
2. Ottieni un **refresh token OAuth offline** per quella app (autorizzazione con `token_access_type=offline`). Conserva la App key, la App secret e il refresh token: **non** inserirli nel repository o nel browser.
3. Dalla [dashboard Supabase](https://supabase.com/dashboard/project/esconlbopmnwsorenrkd/settings/api-keys), copia la chiave **service_role / secret**; attenzione, dà accesso privilegiato al database.
4. Su GitHub vai in [Repository → Settings → Secrets and variables → Actions](https://github.com/Ribo15/Analisi-serie-A/settings/secrets/actions) e crea 4 repository secrets: `DROPBOX_APP_KEY`, `DROPBOX_APP_SECRET`, `DROPBOX_REFRESH_TOKEN`, `SUPABASE_SERVICE_ROLE_KEY`.
5. Apri [Actions → Excel SCHEDINE → BetWallet Cloud](https://github.com/Ribo15/Analisi-serie-A/actions/workflows/sync-excel-wallet.yml). Avvia `Run workflow` con `apply=false` e verifica il report di confronto. Con la stessa revisione già importata, non dovrebbero emergere variazioni finanziarie.
6. Solo dopo un dry-run riuscito, esegui manualmente `apply=true` oppure imposta nella sezione **Variables** di GitHub Actions `BETWALLET_SYNC_ENABLED=true` per autorizzare l'applicazione automatica giornaliera.

Il job è impostato per le **06:20 UTC** ogni giorno. Gli avvii automatici sono in modalità di **sola anteprima** se `BETWALLET_SYNC_ENABLED` non è `true`.

## Verifiche e recupero

- Prima della sincronizzazione l'archivio Supabase conteneva 26 registrazioni Excel (21 schedine, 5 ricariche), saldo 143,48 €.
- Il codice è in [tools/sync_excel_wallet.py](../tools/sync_excel_wallet.py).
- Gli avvisi/errori vengono registrati negli output di GitHub Actions senza pubblicare i segreti.
- Per sospendere le scritture, togli `BETWALLET_SYNC_ENABLED` o impostalo su `false`.
- **Importante:** il controllo di sintassi GitHub Actions non sostituisce un collaudo con accesso autenticato a Dropbox e Supabase.
