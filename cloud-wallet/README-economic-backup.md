# BetWallet – backup gratuito dei dati economici

Stato: predisposto il 3 dicembre 2026. **Il backup giornaliero NON diventa operativo finché non vengono configurati i 2 segreti GitHub.** Il sito dispone anche di un'esportazione CSV manuale dei movimenti Supabase.

## Cosa si salva

Per ogni movimento, senza informazioni su partite o pronostici:
- identificativo univoco, fonte (Excel/app), chiave stabile e revisione;
- data, giornata, tipo (ricarica, puntata, ritiro);
- importo puntato, stato, vincita, descrizione;
- riepilogo di ricariche, giocate, vincite, ritiri e saldo.

Lo script **non esegue scritture, modifiche o cancellazioni** nel database.

## Modalità gratuita

[GitHub Actions](https://github.com/Ribo15/Analisi-serie-A/actions/workflows/backup-economic.yml) avvia un job giornaliero alle **02:15 UTC** (03:15 CET, 04:15 CEST). Il file economico JSON viene cifrato mediante AES-256-CBC con derivazione PBKDF2 (200.000 iterazioni) e soltanto il file **.enc** viene caricato come artifact GitHub. La conservazione è configurata per **30 giorni**.

Su repository pubblici, GitHub Actions con runner standard è gratuito entro i limiti applicabili al servizio e all'archiviazione artifacts (GitHub Free: 500 MB per gli artifacts). Il job non usa runner a pagamento.

**Attenzione:** il repository è pubblico. I backup, anche se cifrati, possono essere accessibili a chi dispone delle autorizzazioni per scaricare gli artifacts. La password deve essere lunga, unica e mai pubblicata. Mantieni anche una copia CSV personale offline.

## Attivazione (solo 2 GitHub Actions secrets)

Apri [Settings → Secrets and variables → Actions](https://github.com/Ribo15/Analisi-serie-A/settings/secrets/actions), sezione **Repository secrets**:

1. `SUPABASE_SERVICE_ROLE_KEY`: recuperala da [Supabase → Project Settings → API Keys](https://supabase.com/dashboard/project/esconlbopmnwsorenrkd/settings/api-keys). Deve essere la chiave privilegiata `service_role`/secret (NON la publishable `sb_publishable_` che è pubblicata nel sito). Questa chiave concede pieni privilegi: **non inviarla in chat, non inserirla nella pagina web o nei file pubblici**.
2. `BETWALLET_BACKUP_PASSWORD`: crea una password casuale di almeno **20 caratteri**, diversa da tutte le altre, e salvala in un password manager personale. Se la perdi, **non potrai decifrare le copie storiche**.

Poi apri [Actions → Backup giornaliero BetWallet (cifrato)](https://github.com/Ribo15/Analisi-serie-A/actions/workflows/backup-economic.yml), premi **Run workflow** e verifica che la nuova esecuzione sia verde e che produca un artifact `betwallet-financial-<run id>`.

La schedulazione automatica verrà eseguita una volta al giorno. GitHub può ritardare/saltare un'esecuzione programmata: verifica occasionalmente l'ultima esecuzione.

## Recupero dei valori

Dall'esecuzione GitHub Actions seleziona l'artifact e scarica il file `betwallet-financial.enc` sul tuo computer. Per decifrare, usa OpenSSL (già disponibile su molte piattaforme o installabile):

```bash
export BETWALLET_BACKUP_PASSWORD='la-tua-password-del-backup'
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -in betwallet-financial.enc -out betwallet-financial.json -pass env:BETWALLET_BACKUP_PASSWORD
```

Per sicurezza, non inserire la password nella cronologia del terminale: usa un sistema sicuro di gestione delle credenziali.

Il file JSON contiene tutte le registrazioni economiche utili a ricostruire il portafoglio. **Non è previsto il ripristino automatico con un clic**: prima di un ripristino, bisogna verificare i dati e l'integrità della copia per evitare sovrascritture accidentali.

## Backup immediato in CSV

Dal sito [BetWallet](https://ribo15.github.io/Analisi-serie-A/), dopo il login:

**Andamento scommesse → Esporta valori cloud (CSV)**.

Il CSV viene creato sul dispositivo e contiene il riepilogo, i singoli importi e gli identificativi economici, ma non le selezioni delle schedine. Conserva una copia su un supporto distinto da Supabase. L'esportazione manuale funziona senza configurare nessuna credenziale GitHub.

## Controlli

- Il job si interrompe se il database risponde con un errore, è vuoto, presenta identificativi duplicati o mancano i 26 movimenti storici Excel.
- Il backup giornaliero è esterno al database, ma conservato nello stesso account GitHub del sito; per resilienza massima è utile conservare periodicamente un CSV anche offline.
- **Non è un backup integrale di PostgreSQL**: non salva password, account, politiche RLS, tabelle di pronostici o dettagli delle partite.
- Il vecchio workflow Excel → Supabase è stato rimosso: non serve più nella strategia BetWallet cloud.

Riferimenti: [GitHub Actions billing](https://docs.github.com/en/actions/concepts/billing-and-usage) e [artifact retention](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository).
