# BetWallet — portafoglio Supabase e login

Aggiornato il 3 dicembre 2026.

## Stato operativo

- Account BetWallet via Supabase Auth (email e password), separato dall'account amministrativo Supabase.
- Archivio in `public.wallet_entries` con RLS attiva per ogni utente.
- Importazione una tantum dei dati ufficiali del foglio `SCHEDINE` di
  `/Prono/PronosticiRibo15.xlsx`, revisione Dropbox
  `01661a859a1b9de000000033d9dffd1` (2 dicembre 2026).
- 26 movimenti: 21 schedine, 5 ricariche; totale giocato €246,00,
  vincite €269,48, ricariche €120,00, saldo €143,48.
- In stato **connesso** la pagina Wallet e la schermata Le mie schedine
  leggono lo storico da Supabase; nuove giocate e modifiche di esito delle
  giocate **create sull'app** vengono salvate in Supabase.
- Le giocate Excel sono protette da modifiche e cancellazioni attraverso RLS.
- Per sicurezza è disabilitato l'azzeramento e l'eliminazione dal browser in
  modalità cloud. Non esiste sincronizzazione automatica inversa verso Excel.
- Quando non si accede, il vecchio funzionamento locale resta disponibile.
  Le eventuali nuove giocate locali NON vengono importate in automatico al login.

## Sicurezza e caveat

- Solo `sb_publishable_...` è pubblicato nel client; niente chiavi secret/service_role.
- La sessione Auth usa la chiave separata `betwallet.auth.v1`.
- Il vecchio `serieADataLab.wallet.v3` non viene cancellato o sovrascritto
  dalle operazioni cloud. **Esporta backup locale** comprende solo quello,
  non i record memorizzati su Supabase.
- Lo stato remoto viene riletto al login, tornando nell'app e periodicamente
  durante l'utilizzo. In caso di errore di rete i salvataggi cloud vengono
  bloccati, non reindirizzati silenziosamente al browser.
- La password e le sessioni non sono inserite in GitHub.
- La data di puntata non era registrata nelle righe delle schedine storiche;
  non si deduce dalla data della partita.
- L'Excel aggiornato in futuro NON aggiorna automaticamente Supabase:
  occorre una successiva sincronizzazione controllata dei record ufficiali.

## Configurazione Auth

[Configurazione URL Supabase](https://supabase.com/dashboard/project/esconlbopmnwsorenrkd/auth/url-configuration)

Site URL e Redirect URLs:
`https://ribo15.github.io/Analisi-serie-A/`

Accesso da BetWallet → Andamento scommesse → Il mio account BetWallet.

## Test

Audit ramo `feature/betwallet-cloud-ledger-20261203`, con test statici e
browser simulati iPhone e desktop: lettura, nuova giocata, modifica esito,
Puntate → Gioca, divieto di modifica Excel e nessuna sovrascrittura localStorage.
I test con backend simulato non sostituiscono la verifica manuale del login
e della lettura della tabella con una sessione reale.

Documentazione Supabase:
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/getting-started/api-keys
