/* BetWallet: avvio sicuro di aggiornamento formazioni via funzione Supabase.
 * Il token GitHub non è mai presente nel browser.
 * Il pulsante Aggiorna dati rimane distinto dal comando che avvia il workflow.
 */
(()=>{
  'use strict';
  const init=()=>{
    const button=document.getElementById('bwTriggerLineups');
    const status=document.getElementById('bwLineupsStatus');
    if(!button||!status)return;
    const storageKey='betwallet.lastLineupsUpdate';
    let polling=false;
    const display=(message,kind='info')=>{
      status.textContent=message;
      status.dataset.state=kind;
      status.hidden=false;
    };
    const getClient=()=>window.BETWALLET_SUPABASE_CLIENT;
    async function invoke(body){
      const client=getClient();
      if(!client)throw new Error('Accesso cloud non disponibile. Ricarica BetWallet.');
      const {data:session,error:authError}=await client.auth.getUser();
      if(authError||!session?.user?.id)throw new Error('Accedi prima al tuo account BetWallet.');
      const {data,error}=await client.functions.invoke('trigger-lineups',{body});
      if(error){
        let detail=null;
        try{detail=await error.context?.json();}catch(_){}
        throw new Error(String(detail?.error||data?.error||error.message||'Errore di collegamento.'));
      }
      if(!data?.ok)throw new Error(String(data?.error||'Risposta non valida.'));
      return data;
    }
    function remember(id){
      try{localStorage.setItem(storageKey,JSON.stringify({id,at:Date.now()}));}catch(_){}
    }
    function forget(){
      try{localStorage.removeItem(storageKey);}catch(_){}
    }
    async function check(id){
      try{
        const result=await invoke({action:'status',request_id:id});
        if(result.phase==='completed'){
          display('✓ Controlli superati! Quando GitHub Pages ha pubblicato, premi «Aggiorna dati».','success');
          forget();
          return true;
        }
        if(result.phase==='failed'){
          display('Aggiornamento fermato dai controlli. Le vecchie formazioni sono al sicuro.','error');
          forget();
          return true;
        }
        display(result.phase==='running'?'⟳ GitHub sta verificando e pubblicando le formazioni…':'⟳ In attesa dell’avvio su GitHub…');
      }catch(e){
        display('Non riesco a verificare lo stato: '+String(e?.message||'errore'),'error');
        return true;
      }
      return false;
    }
    async function follow(id){
      if(polling)return;
      polling=true;
      for(let k=0;k<25;k++){
        if(await check(id))break;
        await new Promise(resolve=>setTimeout(resolve,12000));
      }
      polling=false;
    }
    button.addEventListener('click',async()=>{
      if(button.disabled)return;
      if(navigator.onLine===false){display('Serve Internet per richiedere nuove formazioni.','error');return;}
      if(!confirm('Avviare su GitHub il controllo delle probabili formazioni? Nessuna schedina o pronostico verrà modificato.'))return;
      button.disabled=true;
      display('Invio richiesta protetta a GitHub…');
      try{
        const result=await invoke({action:'run'});
        remember(result.request_id);
        display('✓ Richiesta inviata! GitHub controllerà 10 formazioni prima di pubblicarle.','success');
        void follow(result.request_id);
      }catch(e){
        display('Non avviato: '+String(e?.message||'errore'),'error');
      }finally{
        button.disabled=false;
      }
    });
    try{
      const cached=JSON.parse(localStorage.getItem(storageKey)||'null');
      if(cached?.id&&Date.now()-cached.at<30*60*1000)
        void follow(cached.id);
      else if(cached?.id)forget();
    }catch(_){}
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();