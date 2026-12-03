/* Backup delle giocate in SOLA LETTURA: nessun server, nessuna sincronizzazione
   o modifica delle schedine. Per migrare il browser prima serve una copia. */
(function(root,factory){
  const api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.RIBO_WALLET_BACKUP=api;
  if(typeof document!=='undefined'){
    const init=()=>api.attach(document,root.localStorage,root);
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
    else init();
  }
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const KEYS=['serieADataLab.wallet.v3','serieADataLab.ideas.v1','serieADataLab.slip.v1'];

  function snapshot(storage,source,at){
    if(!storage||typeof storage.getItem!=='function')throw new Error('Memoria locale non accessibile');
    const data={};
    for(const key of KEYS) {
      const raw=storage.getItem(key);
      if(raw===null){data[key]=null;continue;}
      const parsed=JSON.parse(raw);
      if(!Array.isArray(parsed))throw new Error('Dati non validi nella chiave '+key);
      data[key]=parsed;
    }
    if(!Array.isArray(data[KEYS[0]]))throw new Error('Portafoglio non presente: nessun file creato');
    return {format:'ribo-wallet-backup',version:1,created_at:at||new Date().toISOString(),
      source:String(source||''),entries:data[KEYS[0]].length,data};
  }
  function attach(doc,storage,root) {
    const host=doc.querySelector('#page-wallet .wallet-page-head');
    if(!host||doc.getElementById('walletBackupExport'))return false;
    const node=doc.createElement('div');
    node.className='wallet-backup-tools';
    node.innerHTML='<button id="walletBackupExport" class="primary-action" type="button">Esporta backup schedine</button>'
      +'<small id="walletBackupHelp">Il file resta sul tuo dispositivo; non viene inviato online. Conservalo in un luogo privato.</small>';
    host.append(node);
    const button=node.querySelector('button');
    button.addEventListener('click',()=>{
      try{
        const data=snapshot(storage,root.location?.origin+root.location?.pathname);
        const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'});
        const url=root.URL.createObjectURL(blob);
        const a=doc.createElement('a');
        a.href=url;
        a.download='backup-pronostici-schedine-'+new Date().toISOString().slice(0,10)+'.json';
        doc.body.append(a);
        a.click();
        a.remove();
        // Safari può impiegare più tempo per acquisire un file Blob.
        root.setTimeout(()=>root.URL.revokeObjectURL(url),60000);
      }catch(err){
        root.alert('Backup non creato: '+(err?.message||err));
      }
    });
    return true;
  }
  return {KEYS,snapshot,attach};
});
