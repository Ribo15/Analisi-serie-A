# Portafoglio unico — fase 1 (prototipo non collegato)

**Stato:** branch sperimentale; nessuna sincronizzazione cloud attiva e nessuna modifica al file Excel.

## Scopo

Oggi il sito salva `serieADataLab.wallet.v3` nel `localStorage` di Safari; navigazione normale e privata non condividono i dati. Il nuovo progetto avrà un archivio privato e persistente, accessibile con lo stesso account da iPhone e computer.

## Pezzi realizzati

- `schema.sql`: schema di database Supabase con ID stabili, chiavi uniche per utente + origine + record, e Row Level Security per tenere separati gli account.
- `migration-plan.js`: confronto **in sola lettura** tra dati locali, storico Excel e record cloud. Le corrispondenze dubbie (stessa quota/importo/giornata o anche identiche selezioni) sono **segnalate per revisione**, non fuse automaticamente.
- `export-backup.js`: pulsante **Esporta backup schedine**. Scarica un JSON esclusivamente sul dispositivo. Comprende portafoglio, idee e selezioni in preparazione. Nessuna chiamata a server, nessuna modifica ai dati.
- Test con Node e browser su iPhone/desktop simulati.

## Regole già fissate

1. **Non modificare l'Excel** nella fase 1; nemmeno le formule, le fasce o i pannelli.
2. **Mai pubblicare informazioni personali nelle pagine o nel repository GitHub.**
3. **Mai mettere credenziali amministrative nel JavaScript pubblico.** Il browser userà una chiave pubblicabile, autenticazione e RLS, previa configurazione del progetto privato.
4. **Mai sovrascrivere il cloud con dati locali vecchi senza controllare la revisione**; i conflitti vanno presentati all'utente.
5. Le giocate Excel concluse sono la fonte autorevole per gli importi storici; le puntate create nell'app vanno archiviate con identificativi propri e poi riconciliate quando arrivano nel file Excel.
6. L'account e l'infrastruttura Supabase devono essere creati/collegati dal proprietario, che deve approvare **l'importazione dei dati**. Fino a quel momento il sito continua a operare nel solo browser.

## Attività successive (non implementate)

- Creare e configurare un progetto Supabase privato; attivare OTP/magic link, RLS e test isolamento utenti.
- Collegare l'autenticazione e le API con flusso di **anteprima → backup → approvazione → importazione**.
- Verificare su Safari normale e privato due backup diversi, dopo l'accesso allo **stesso account**, senza sincronizzazione implicita.
- Definire la gestione dei conflitti e il funzionamento offline.
- Solo in una fase successiva aggiungere l'eventuale sincronizzazione con Dropbox/Excel.

**Nota:** una PWA installata non unifica automaticamente il `localStorage` con Safari. Serve l'archivio centralizzato e l'accesso con account; il backup manuale è soltanto il primo passo.
