/* BetWallet • esportazione economica del portafoglio Supabase.
 * Esporta solo importi e movimenti, senza pronostici, selezioni o credenziali.
 * Il file viene creato sul dispositivo e non è inviato a servizi aggiuntivi.
 */
(()=>{
  'use strict';
  function init(){
    const host=document.querySelector('#page-wallet .wallet-page-head');
    if(!host||document.getElementById('walletCloudFinancialExport'))return;
    const container=document.createElement('div');
    container.className='wallet-cloud-export-tools';
    container.innerHTML='<button id="walletCloudFinancialExport" type="button" class="primary-action">Esporta valori cloud (CSV)</button>'
      +'<small>Salva sul dispositivo il riepilogo economico e i singoli movimenti Supabase, senza dettagli delle partite.</small>';
    host.append(container);
    const button=container.querySelector('button');
    const fields=['id','source','source_key','entry_date','created_at','match_round','entry_type','amount','status','payout','description','revision'];
    const safeCell=value=>{
      if(value===null||value===undefined)return '';
      let str=String(value);
      // Prevent opening a CSV as a spreadsheet from interpreting text as formulas.
      if(/^[\s]*[=+\-@]/.test(str))str="'"+str;
      return '"'+str.replace(/"/g,'""')+'"';
    };
    const download=(text,file)=>{
      const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/csv;charset=utf-8'}));
      const link=document.createElement('a');
      link.href=url;link.download=file;document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    };
    button.addEventListener('click',async()=>{
      if(button.disabled)return;
      const ledger=window.BETWALLET_CLOUD_LEDGER;
      const client=window.BETWALLET_SUPABASE_CLIENT;
      if(!client||!ledger?.active||ledger.mode!=='ready'){
        alert('Per esportare il cloud, accedi all’account BetWallet e attendi il caricamento.');
        return;
      }
      button.disabled=true;
      button.textContent='Esportazione in corso…';
      try{
        const {data:auth,error:authError}=await client.auth.getUser();
        if(authError||!auth?.user?.id)throw new Error('Accesso non disponibile.');
        const userId=auth.user.id;
        const rows=[];
        const page=500;
        for(let start=0;start<100000;start+=page){
          const {data,error}=await client.from('wallet_entries')
            .select(fields.join(','))
            .eq('user_id',userId)
            .order('created_at',{ascending:true})
            .order('id',{ascending:true})
            .range(start,start+page-1);
          if(error)throw error;
          if(!Array.isArray(data))throw new Error('Risposta cloud non valida');
          rows.push(...data);
          if(data.length<page)break;
          if(start+page>=100000)throw new Error('Limite esportazione superato');
        }
        if(!rows.length)throw new Error('Nessun movimento disponibile');
        const sum=type=>rows.filter(r=>r.entry_type===type).reduce((a,r)=>a+Number(r.amount||0),0);
        const stake=sum('bet'),topup=sum('topup'),withdrawn=sum('withdrawal');
        const won=rows.filter(r=>r.entry_type==='bet').reduce((a,r)=>a+Number(r.payout||0),0);
        const cent=v=>Math.round((v+Number.EPSILON)*100)/100;
        const summary=[
          ['BETWALLET - BACKUP VALORI ECONOMICI',''],
          ['Data esportazione',new Date().toISOString()],
          ['Movimenti',rows.length],
          ['Ricariche EUR',cent(topup)],
          ['Giocato EUR',cent(stake)],
          ['Vinto EUR',cent(won)],
          ['Prelievi EUR',cent(withdrawn)],
          ['Saldo EUR',cent(topup-stake+won-withdrawn)],
          [],
          ['ID','Fonte','Chiave','Data movimento','Creato il','Giornata','Tipo','Importo EUR','Esito','Vincita EUR','Descrizione','Revisione']
        ];
        const lines=summary.map(r=>r.map(safeCell).join(';'));
        for(const row of rows)lines.push(fields.map(key=>safeCell(row[key])).join(';'));
        download(lines.join('\r\n')+'\r\n','BetWallet-valori-'+new Date().toISOString().slice(0,10)+'.csv');
      }catch(err){
        alert('Esportazione non riuscita: '+(err?.message||'Controlla la connessione.'));
      }finally{
        button.disabled=false;
        button.textContent='Esporta valori cloud (CSV)';
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();