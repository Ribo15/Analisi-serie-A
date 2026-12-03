/* BetWallet cloud ledger • Supabase e RLS.
 * Quando un account è connesso, il cloud è fonte unica per visualizzazione e nuove giocate.
 * NON modifica o elimina serieADataLab.wallet.v3 e NON ricarica l'Excel dal browser.
 */
(()=>{
  'use strict';
  function init(){
  const client=window.BETWALLET_SUPABASE_CLIENT;
  const state={mode:'local',userId:null,rows:[],pending:null,writing:false,sequence:0};
  const pill=document.querySelector('#page-wallet .wallet-local-pill');
  const note=document.querySelector('#page-wallet .wallet-local-note');
  const cashForm=document.getElementById('walletForm');
  const clear=document.getElementById('walletClear');
  const version='cloud-ledger-20261203-delete1';

  const notify=()=>{
    window.dispatchEvent(new Event('ribo:wallet-changed'));
    window.dispatchEvent(new CustomEvent('betwallet:ledger-changed',{detail:{mode:state.mode,version}}));
  };
  function present(){
    const active=state.mode!=='local';
    document.body.classList.toggle('betwallet-cloud-active',active);
    document.body.classList.toggle('betwallet-cloud-loading',active&&state.mode!=='ready');
    if(pill){
      pill.textContent=state.mode==='ready'?'Supabase · archivio online'
        :state.mode==='loading'?'Supabase · caricamento'
        :state.mode==='error'?'Supabase non raggiungibile · sola lettura'
        :'Salvataggio locale';
    }
    if(note)note.textContent=active
      ? 'Quando connesso, ogni nuova giocata viene salvata in Supabase. L’Excel resta invariato.'
      : 'I dati restano su questo browser.';
    if(clear){
      clear.disabled=active;
      clear.title=active?'L’archivio online non può essere azzerato dal browser.':'Azzera';
    }
    if(cashForm){
      const disabled=active&&state.mode!=='ready';
      cashForm.querySelectorAll('input,select,button').forEach(el=>{el.disabled=disabled;});
    }
    const play=document.getElementById('playSlip');
    if(play)play.disabled=active&&state.mode!=='ready';
    const backupHelp=document.getElementById('walletBackupHelp');
    if(backupHelp&&active)backupHelp.textContent='Esporta soltanto la vecchia copia locale del browser, non l’archivio Supabase.';
    const backupButton=document.getElementById('walletBackupExport');
    if(backupButton&&active)backupButton.textContent='Esporta backup locale';
  }

  function stableId(e){
    if(e.source==='excel'){
      const round=Number(e.match_round)||0;
      const slot=e.entry_type==='topup'?0:Number(String(e.source_key).match(/-b(\d+)$/)?.[1]||0);
      return 26000000+round*100+slot;
    }
    const old=Number(e.metadata?.legacy_id);
    if(Number.isSafeInteger(old)&&old>0)return old;
    const fallback=Number(new Date(e.created_at));
    return Number.isSafeInteger(fallback)&&fallback>0?fallback:0;
  }
  function mapEntry(e){
    return {
      id:stableId(e),_cloudId:e.id,source_key:e.source_key,_revision:Number(e.revision),
      source:e.source==='excel'?'excel':'slip',excelSynced:e.source==='excel',
      round:e.match_round??null,date:e.entry_date??null,type:e.entry_type,
      description:e.description||'',amount:Number(e.amount),status:e.status,
      payout:Number(e.payout)||0,
      selections:Array.isArray(e.selections)?e.selections:[],
      combinedOdds:e.metadata?.combinedOdds??null,
      potentialPayout:e.metadata?.potentialPayout??null
    };
  }
  async function refresh(){
    if(!state.userId)return false;
    if(state.pending)return state.pending;
    const userId=state.userId,seq=state.sequence;
    const pending=(async()=>{
      try{
        const {data,error}=await client.from('wallet_entries')
          .select('id,source,source_key,match_round,entry_type,amount,status,payout,description,selections,metadata,entry_date,created_at,revision')
          .eq('user_id',userId)
          .order('match_round',{ascending:true})
          .order('source_key',{ascending:true}).limit(1000);
        if(error)throw error;
        if(!Array.isArray(data))throw new Error('Nessuna risposta dal database');
        if(seq!==state.sequence||userId!==state.userId)return false;
        state.rows=data.map(mapEntry);
        state.mode='ready';
        present();notify();return true;
      }catch(err){
        if(seq===state.sequence){
          state.mode='error';
          present();notify();
          console.error('BetWallet: errore caricamento portafoglio Supabase',err?.message||err);
        }
        return false;
      }
    })();
    state.pending=pending;
    try{return await pending}finally{if(state.pending===pending)state.pending=null;}
  }
  function attachUser(user){
    const id=user?.id||null;
    if(!id){
      state.sequence++;
      state.userId=null;state.mode='local';state.rows=[];
      state.pending=null;present();notify();return;
    }
    if(id===state.userId&&(state.mode==='ready'||state.mode==='loading'))return;
    state.sequence++;
    state.userId=id;state.mode='loading';state.rows=[];
    state.pending=null;present();notify();
    void refresh();
  }
  const validMoney=(amount,allowZero=false)=>{
    const n=Number(amount);
    if(!Number.isFinite(n)||(allowZero?n<0:n<=0)||Math.abs(n*100-Math.round(n*100))>0.00001)
      throw new Error('Importo non valido o con più di due decimali');
    return Math.round(n*100)/100;
  };
  function forCreate(row){
    const type=row.type;
    if(!['bet','topup','withdrawal'].includes(type))throw new Error('Tipo movimento sconosciuto');
    const status=type==='bet'?row.status:null;
    if(type==='bet'&&!['open','won','lost'].includes(status))
      throw new Error('Esito della schedina non valido');
    const amount=validMoney(row.amount);
    const payout=type==='bet'&&status==='won'?validMoney(row.payout||0,true):0;
    const round=row.round==null||row.round===''?null:Number(row.round);
    if(round!==null&&(!Number.isInteger(round)||round<1||round>38))
      throw new Error('Giornata non valida');
    const date=typeof row.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(row.date)?row.date:null;
    const meta={legacy_id:String(row.id||''),combinedOdds:row.combinedOdds??null,
      potentialPayout:row.potentialPayout??null,created_from:'betwallet-web'};
    return {user_id:state.userId,source:'app',
      source_key:row.source_key&&/^app-[a-zA-Z0-9-]+$/.test(row.source_key)
        ?row.source_key:'app-'+crypto.randomUUID(),
      match_round:round,entry_type:type,amount,status,payout,
      description:String(row.description||'').slice(0,1000),
      selections:type==='bet'&&Array.isArray(row.selections)?row.selections:[],
      entry_date:date,metadata:meta};
  }
  const fail=msg=>{throw new Error(msg)};
  async function createBet(row){
    if(state.mode!=='ready')return fail('Archivio online non disponibile. Riprova dopo il caricamento.');
    if(state.writing)return fail('Salvataggio già in corso.');
    state.writing=true;
    try{
      const payload=forCreate(row);
      const {data,error}=await client.from('wallet_entries').insert(payload).select('id').single();
      if(error)throw error;
      if(!data?.id)throw new Error('Il database non ha confermato il salvataggio');
      const loaded=await refresh();
      if(!loaded)throw new Error('Giocata salvata online, ma impossibile ricaricare il saldo. Non ripetere l’inserimento: aggiorna la pagina.');
      return true;
    }finally{state.writing=false;}
  }
  async function updateBet(existing,changes){
    if(state.mode!=='ready')return fail('Archivio online non disponibile.');
    if(state.writing)return fail('Salvataggio già in corso.');
    if(existing.source==='excel')return fail('Lo storico Excel ufficiale è in sola lettura.');
    if(existing.type!=='bet'||!['open','won','lost'].includes(changes.status))return fail('Esito non valido.');
    const payout=changes.status==='won'?validMoney(changes.payout||0,true):0;
    state.writing=true;
    try{
      const {data,error}=await client.from('wallet_entries')
        .update({status:changes.status,payout})
        .eq('id',existing._cloudId)
        .eq('revision',existing._revision)
        .select('id').maybeSingle();
      if(error)throw error;
      if(!data?.id)throw new Error('Il movimento è stato già modificato altrove. Ricarica la pagina.');
      const loaded=await refresh();
      if(!loaded)throw new Error('Esito salvato online, ma impossibile aggiornare la vista. Ricarica la pagina.');
      return true;
    }finally{state.writing=false;}
  }
  async function deleteBet(existing){
    if(state.mode!=='ready')return fail('Archivio online non disponibile.');
    if(state.writing)return fail('Un altro salvataggio è già in corso.');
    if(!existing||existing.source!=='slip'||existing.type!=='bet'||!existing._cloudId)
      return fail('Solo le schedine create da BetWallet possono essere eliminate.');
    const current=state.rows.find(x=>x._cloudId===existing._cloudId);
    if(!current||current.source!=='slip'||current.type!=='bet'||current._revision!==existing._revision)
      return fail('La schedina è cambiata. Aggiorna la pagina prima di riprovare.');
    state.writing=true;
    try{
      const {data,error}=await client.from('wallet_entries')
        .delete()
        .eq('id',current._cloudId)
        .eq('user_id',state.userId)
        .eq('source','app')
        .eq('entry_type','bet')
        .eq('revision',current._revision)
        .select('id').maybeSingle();
      if(error)throw error;
      if(!data?.id)throw new Error('Schedina già modificata o eliminata su un altro dispositivo. Aggiorna la pagina.');
      const loaded=await refresh();
      if(!loaded)throw new Error('Schedina eliminata online, ma saldo non aggiornato. Ricarica la pagina prima di altre operazioni.');
      return true;
    }finally{state.writing=false;}
  }
  async function persistRows(proposed){
    if(state.mode!=='ready')throw new Error('Archivio online non disponibile. Le schedine locali non saranno modificate.');
    if(!Array.isArray(proposed))throw new Error('Formato schedine non valido');
    const old=state.rows;
    const oldMap=new Map(old.map(x=>[String(x.id),x]));
    const newMap=new Map(proposed.map(x=>[String(x.id),x]));
    if(newMap.size!==proposed.length)throw new Error('Identificativi duplicati');
    if(old.some(x=>!newMap.has(String(x.id))))
      throw new Error('Non è consentito eliminare movimenti dall’archivio online.');
    const added=proposed.filter(x=>!oldMap.has(String(x.id)));
    const modified=proposed.filter(x=>{
      const prev=oldMap.get(String(x.id));
      return prev&&(prev.status!==x.status||Number(prev.payout)!==Number(x.payout));
    });
    if(added.length===1&&modified.length===0)return createBet(added[0]);
    if(added.length===0&&modified.length===1){
      const row=modified[0];return updateBet(oldMap.get(String(row.id)),row);
    }
    if(added.length===0&&modified.length===0)return true;
    throw new Error('Operazione multipla non supportata: nessuna modifica applicata.');
  }
  const api=Object.freeze({
    get mode(){return state.mode;},
    get active(){return state.mode!=='local';},
    rows(){return state.rows.map(x=>({...x,selections:x.selections.map(s=>({...s}))}));},
    refresh,createBet,deleteBet,persistRows
  });
  window.BETWALLET_CLOUD_LEDGER=api;
  if(!client){
    console.warn('BetWallet: client Supabase non inizializzato');
    present();return;
  }
  client.auth.onAuthStateChange((_event,session)=>{
    queueMicrotask(()=>attachUser(session?.user));
  });
  client.auth.getSession().then(({data})=>attachUser(data?.session?.user))
    .catch(()=>{state.mode='error';present();notify();});
  window.addEventListener('focus',()=>{if(state.userId&&state.mode!=='loading')void refresh();});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&state.userId&&state.mode!=='loading')void refresh();
  });
  setInterval(()=>{if(!document.hidden&&state.mode==='ready')void refresh();},60000);
  present();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
