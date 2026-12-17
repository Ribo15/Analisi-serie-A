# BetWallet – pulsante «Avvia aggiornamento formazioni»

Stato: codice pubblicato. **Per effettuare l'avvio diretto dall'app è necessario configurare una sola chiave server su Supabase.** Finché manca, il pulsante resta disponibile ma segnala correttamente «collegamento non ancora attivo» e non avvia nulla.

## Come funziona

1. Da BetWallet, dopo il login, apri **Aggiorna → Avvia aggiornamento formazioni**.
2. Una Supabase Edge Function `trigger-lineups` verifica il token di accesso del tuo account e permette l'operazione **solo al proprietario del portafoglio ufficiale**, con limite di una richiesta ogni 2 minuti.
3. Il server invia a GitHub una richiesta `workflow_dispatch` per `lineups-mobile-test.yml`, su `main`, usando una credenziale conservata **esclusivamente nel server Supabase**.
4. Il workflow estrae le formazioni di SOS Fanta, controlla gli abbinamenti della giornata successiva all’ultimo turno concluso, gli orari, i 22 titolari per ciascuna delle 10 partite e gli indisponibili. Esegue i test su schermi mobili e desktop. Pubblica **solo** `prototypes/lineups/lineups-latest.json` se tutte le verifiche riescono.
5. Il menu nell'app mostra il risultato dei controlli, poi usa **Aggiorna dati** per ricaricare il sito quando la pubblicazione GitHub Pages è completata.

**Nessuna password, token GitHub o chiave service_role compare nel sito pubblico**. Gli accessi non autenticati e di account diversi sono rifiutati. Lo stato economico, le schedine e i pronostici non vengono modificati da questo aggiornamento.

## Orari e ultima copia valida

Per importare i turni successivi usa i risultati, la classifica e i pronostici congelati di Excel. Il calendario stagionale fornisce gli abbinamenti. Gli orari e gli undici arrivano da SOS Fanta. Per inizializzare una nuova giornata esegui il controllo delle formazioni con il nuovo turno già caricato in index.html. Includi nel calendario gli orari iniziali del JSON validato, come in beta/data-v16.js.

Il browser sceglie la copia valida più recente tra GitHub Pages, il ramo main e la memoria del dispositivo. Se l'aggiornamento fallisce o la copia supera le 48 ore, mostra la data dell'ultima copia disponibile. Al primo accesso è necessaria una connessione per ottenere le formazioni.

## Una sola configurazione, da fare in privato

### 1. Genera un token GitHub limitato

Apri GitHub → icona profilo → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.

Imposta:

- **Resource owner:** `Ribo15`.
- **Repository access:** `Only select repositories` → `Ribo15/Analisi-serie-A`.
- **Repository permissions:** `Actions → Read and write` (Metadata Read è automatico). Non concedere permessi di amministrazione o accesso ad altri repository.
- **Expiration:** scegli una durata appropriata e ricordati di rinnovarlo alla scadenza.

Genera il token e copialo dalla schermata GitHub **senza incollarlo in chat e senza salvarlo nel repository**.

### 2. Conserva il token nelle Edge Functions Supabase

Apri [Dashboard del progetto BetWallet](https://supabase.com/dashboard/project/esconlbopmnwsorenrkd/functions), vai in **Edge Functions → Secrets** e crea una nuova voce:

- **Name:** `BETWALLET_GITHUB_ACTIONS_TOKEN`
- **Value:** il token GitHub appena generato

Salva. Il valore resta lato server: non inserirlo nel file `cloud-wallet/config.js`, in `index.html`, nei Secrets di GitHub Actions o in un messaggio di chat.

### 3. Prova e verifica

Apri [BetWallet](https://ribo15.github.io/Analisi-serie-A/) dal telefono, accedi all'account, seleziona **Aggiorna → Avvia aggiornamento formazioni** e conferma.

- Il menu dovrebbe mostrare **Richiesta inviata**. Questo significa avvio, non ancora pubblicazione completata.
- Dopo i controlli il menu segnala successo o fallimento.
- È possibile verificare su [GitHub Actions → Aggiorna formazioni sito](https://github.com/Ribo15/Analisi-serie-A/actions/workflows/lineups-mobile-test.yml).
- Solo dopo la pubblicazione GitHub Pages, usa **Aggiorna dati** per visualizzare le formazioni.

Se il workflow blocca i dati, il JSON precedente resta invariato; il sito può continuare a mostrare le formazioni Excel di riserva.

## Costi e permessi

La funzione utilizza il progetto Supabase e i runner GitHub Actions già presenti. L'avvio usa una piccola chiamata Edge Function e il workflow GitHub pubblico con runner standard. Rimangono applicabili i limiti gratuiti dei rispettivi servizi. Non richiede una carta di credito aggiuntiva.

Per interrompere il comando revoca il token GitHub oppure elimina il secret `BETWALLET_GITHUB_ACTIONS_TOKEN` in Supabase; il pulsante smette di avviare esecuzioni senza alterare dati preesistenti.
