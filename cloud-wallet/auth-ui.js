/* BetWallet • accesso Supabase, fase 1.
 * Questa sezione NON legge, modifica, esporta né trasferisce i dati delle
 * schedine salvate in serieADataLab.wallet.v3.
 * L'account Supabase non è lo stesso account della dashboard Supabase. */
(() => {
  'use strict';
  const init=()=>{
    const root=document.getElementById('bw-auth');
    if(!root)return;
    const cfg=window.BETWALLET_CLOUD_CONFIG;
    const factory=window.BETWALLET_SUPABASE_FACTORY;
    const $=id=>document.getElementById(id);
    const toggle=$('bw-auth-toggle');
    const panel=$('bw-auth-content');
    const state=$('bw-auth-state');
    const form=$('bw-auth-form');
    const profile=$('bw-auth-profile');
    const email=$('bw-auth-email');
    const login=$('bw-auth-login');
    const signup=$('bw-auth-signup');
    const signout=$('bw-auth-signout');
    const inputEmail=$('bw-auth-input-email');
    const password=$('bw-auth-input-password');
    const feedback=$('bw-auth-feedback');
    let busy=false;
    const message=(text,tone='info')=>{
      feedback.textContent=text;
      feedback.dataset.tone=tone;
    };
    const setBusy=value=>{
      busy=value;
      login.disabled=value;
      signup.disabled=value;
      signout.disabled=value;
    };
    const showUser=user=>{
      const signed=Boolean(user?.id);
      form.hidden=signed;
      profile.hidden=!signed;
      state.textContent=signed?'Account collegato':'Non collegato';
      state.classList.toggle('is-signed',signed);
      if(signed){
        email.textContent=String(user.email||'Account collegato');
        password.value='';
      }else{
        email.textContent='';
      }
    };
    toggle.addEventListener('click',()=>{
      const opening=panel.hidden;
      panel.hidden=!opening;
      toggle.setAttribute('aria-expanded',String(opening));
    });
    const errorText=e=>{
      const code=String(e?.code||'');
      const detail=String(e?.message||'').toLowerCase();
      if(code==='email_address_not_authorized'||detail.includes('not authorized'))
        return 'L’indirizzo non è abilitato alle email gratuite di Supabase. Per le prove usa l’email del proprietario del progetto.';
      if(code==='email_not_confirmed'||detail.includes('email not confirmed'))
        return 'Conferma prima l’indirizzo email attraverso il link ricevuto, poi riprova.';
      if(code==='invalid_credentials'||detail.includes('invalid login'))
        return 'Email o password non corrette.';
      if(code==='over_email_send_rate_limit'||detail.includes('rate limit'))
        return 'Limite di email raggiunto. Supabase Free consente poche email di prova all’ora.';
      if(detail.includes('password should')||detail.includes('password is too'))
        return 'Scegli una password più sicura, di almeno 12 caratteri.';
      return 'Non è stato possibile completare l’accesso. Controlla la connessione e riprova.';
    };
    if(!cfg||!factory?.createClient||!/^https:\/\/[^/]+\.supabase\.co$/.test(cfg.url)||!String(cfg.publishableKey||'').startsWith('sb_publishable_')){
      showUser(null);
      message('Collegamento momentaneamente non disponibile. Le schedine locali rimangono accessibili.','error');
      state.textContent='Cloud non disponibile';
      form.hidden=true;
      return;
    }
    const client=factory.createClient(cfg.url,cfg.publishableKey,{
      auth:{
        storageKey:cfg.authStorageKey||'betwallet.auth.v1',
        autoRefreshToken:true,
        persistSession:true,
        detectSessionInUrl:true,
        flowType:'implicit'
      }
    });
    const reset=document.createElement('button');reset.type='button';reset.className='bw-auth-button secondary';reset.textContent='Password dimenticata?';signup.after(reset);
    const change=document.createElement('button');change.type='button';change.className='bw-auth-button secondary';change.textContent='Cambia password';signout.before(change);
    const recovery=document.createElement('form');recovery.hidden=true;recovery.innerHTML='<label>Nuova password <input type="password" autocomplete="new-password" minlength="12" required></label><label>Conferma password <input type="password" autocomplete="new-password" minlength="12" required></label><button type="submit" class="bw-auth-button">Salva nuova password</button>';profile.after(recovery);
    function openRecovery(){panel.hidden=false;toggle.setAttribute('aria-expanded','true');recovery.hidden=false;}
    reset.addEventListener('click',async()=>{if(!inputEmail.checkValidity()){inputEmail.reportValidity();return;}reset.disabled=true;try{const {error}=await client.auth.resetPasswordForEmail(inputEmail.value.trim(),{redirectTo:cfg.redirectUrl});if(error)throw error;message('Se l’account esiste, controlla la tua email.','success');}catch(e){message(errorText(e),'error');}finally{reset.disabled=false;}});
    change.addEventListener('click',openRecovery);
    recovery.addEventListener('submit',async e=>{e.preventDefault();const [a,b]=recovery.querySelectorAll('input');if(a.value!==b.value){message('Le password non coincidono.','error');return;}const submit=recovery.querySelector('button');submit.disabled=true;try{const {error}=await client.auth.updateUser({password:a.value});if(error)throw error;recovery.reset();recovery.hidden=true;message('Password aggiornata.','success');}catch(e){message(errorText(e),'error');}finally{submit.disabled=false;}});
    async function runAuth(kind){
      if(busy)return;
      const addr=inputEmail.value.trim();
      const pwd=password.value;
      if(!inputEmail.checkValidity()){
        inputEmail.reportValidity();
        return;
      }
      if(kind==='signup'&&pwd.length<12){
        message('Per creare l’account scegli una password di almeno 12 caratteri.','error');
        return;
      }
      if(!pwd){
        password.focus();
        message('Inserisci la password.','error');
        return;
      }
      setBusy(true);
      message(kind==='signup'?'Creazione account in corso…':'Accesso in corso…');
      try {
        const res=kind==='signup'
          ?await client.auth.signUp({email:addr,password:pwd,options:{emailRedirectTo:cfg.redirectUrl}})
          :await client.auth.signInWithPassword({email:addr,password:pwd});
        if(res.error)throw res.error;
        if(res.data?.session?.user){
          showUser(res.data.session.user);
          message('Account collegato. Il portafoglio ufficiale è disponibile nel cloud.','success');
        }else if(kind==='signup'){
          password.value='';
          message('Account richiesto. Controlla la casella email (anche Spam), conferma il link e poi accedi con la password.','success');
        }else{
          message('Accesso non concluso. Verifica l’email e riprova.','error');
        }
      }catch(err){
        message(errorText(err),'error');
      }finally{
        setBusy(false);
      }
    }
    form.addEventListener('submit',e=>{e.preventDefault();runAuth('login')});
    signup.addEventListener('click',()=>runAuth('signup'));
    signout.addEventListener('click',async()=>{
      if(busy)return;
      setBusy(true);
      try{
        const {error}=await client.auth.signOut({scope:'local'});
        if(error)throw error;
        showUser(null);
        message('Disconnesso dall’account online. Le schedine locali non sono state modificate.','success');
      }catch(e){message(errorText(e),'error')}
      finally{setBusy(false)}
    });
    window.BETWALLET_SUPABASE_CLIENT = client;
    client.auth.onAuthStateChange((_event,session)=>{
      showUser(session?.user||null);
      if(_event==='PASSWORD_RECOVERY')openRecovery();
      if(_event==='SIGNED_OUT'){recovery.reset();recovery.hidden=true;}
      // Il modulo ledger recupera i dati protetti da Supabase dopo l'accesso.
    });
    client.auth.getUser().then(({data,error})=>{
      if(!error&&data?.user){
        showUser(data.user);
        message('Account collegato. Sto verificando i dati del portafoglio online.');
      }else{
        showUser(null);
      }
    }).catch(()=>showUser(null));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
