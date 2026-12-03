# BetWallet — accesso all'archivio Supabase (fase 1)

**Stato:** login email/password preparato e testato; **nessuna** sincronizzazione delle schedine attiva.

## Impostazione necessaria nella dashboard Supabase

Aprire:

https://supabase.com/dashboard/project/esconlbopmnwsorenrkd/auth/url-configuration

In **Authentication → URL Configuration**:

- **Site URL:** `https://ribo15.github.io/Analisi-serie-A/`
- **Redirect URLs:** aggiungere esattamente `https://ribo15.github.io/Analisi-serie-A/`

Queste impostazioni sono necessarie per riportare sul sito BetWallet dopo la conferma email. Non creare redirect con caratteri jolly in produzione.

## Primo accesso

1. Aprire BetWallet → **Andamento scommesse → Il mio account BetWallet**.
2. Cliccare **Crea account** con la mail del proprietario del progetto Supabase e una password lunga almeno 12 caratteri.
3. Aprire l'email di conferma; confermare il link; tornare sull'app e selezionare **Accedi**.
4. Safari normale, Safari privato, PWA e computer conservano sessioni distinte, ma la stessa email/password darà accesso allo stesso account Supabase.

**Attenzione:** l'account per entrare nella dashboard di Supabase non crea automaticamente un account applicativo in `auth.users`. Il primo accesso richiede registrazione separata in BetWallet.

## Restrizioni attuali

- Il servizio SMTP integrato nei progetti Supabase gratuiti del 2026 può inviare email soltanto agli indirizzi dei membri del team, con circa **2 email/ora**. Prima di aprire la registrazione a terzi serve un servizio SMTP dedicato.
- La registrazione e la password non vengono conservate nel codice GitHub.
- GitHub contiene **soltanto** la chiave API pubblicabile `sb_publishable_...`, mai chiavi secret/service_role.
- La libreria `@supabase/supabase-js` è installata con versione bloccata 2.117.2, generata da `cloud-wallet/bundler/` e servita localmente, senza CDN.
- Le sessioni vengono conservate dal client in `betwallet.auth.v1`, separata da `serieADataLab.wallet.v3`.
- **Accesso riuscito non significa sincronizzazione avvenuta:** nessuna schedina locale viene copiata, cancellata o aggiornata nell'archivio Supabase.

## Prossimo passaggio

Prima dell'importazione: esportare backup Safari normale e privato, confrontarli con l'Excel e individuare duplicati tramite `cloud-wallet/migration-plan.js` (ramo di prova dedicato). Soltanto dopo scegliere in modo esplicito quali giocate importare.

Riferimenti:

- https://supabase.com/docs/guides/auth/redirect-urls
- https://supabase.com/docs/guides/auth/auth-smtp
- https://supabase.com/docs/guides/auth/auth-email-password
