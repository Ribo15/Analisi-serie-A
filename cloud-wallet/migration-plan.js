/* Piano di migrazione in SOLA LETTURA: non modifica localStorage, Excel o rete.
   Un record dubbio NON viene importato in automatico. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.RIBO_WALLET_MIGRATION = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function moneyCents(value) {
    const n=Number(typeof value==='string'?value.trim().replace(',','.'):value);
    if(!Number.isFinite(n)||n<=0||Math.abs(n*100-Math.round(n*100))>0.00001)
      throw new Error('Importo non valido o con oltre due decimali');
    return Math.round(n*100);
  }
  function clean(v) {
    return String(v ?? '').trim().toLocaleLowerCase('it-IT')
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'');
  }
  function pickKey(s) {
    if(!s||!clean(s.home)||!clean(s.away)||!clean(s.market)) return null;
    return [clean(s.home),clean(s.away),clean(s.market)].join('|');
  }
  function fingerprint(row) {
    if(!row||row.type!=='bet'||!Array.isArray(row.selections)||!row.selections.length)
      return null;
    const keys=row.selections.map(pickKey);
    if(keys.some(x=>x===null)||!Number.isInteger(Number(row.round))||Number(row.round)<1)
      return null;
    let cents;
    try{cents=moneyCents(row.amount)}catch{return null;}
    return [Number(row.round),cents,keys.sort().join(';')].join(':');
  }
  function safeId(row) {
    const v=row && row.id;
    if(v===null||v===undefined)return null;
    const s=String(v);
    return /^[a-zA-Z0-9._:-]{1,120}$/.test(s)?s:null;
  }
  function keyOf(source,row) {
    const id=safeId(row);
    return id?source+':'+id:null;
  }
  function plan({localRows=[],excelRows=[],remoteRows=[]}={}) {
    if(![localRows,excelRows,remoteRows].every(Array.isArray))
      throw new TypeError('localRows, excelRows e remoteRows devono essere array');
    const excelIds=new Set(), excelByFinger=new Map(), excelByRoundAmount=new Map();
    for(const row of excelRows){
      const id=safeId(row);
      if(!id)throw new Error('Riga Excel senza ID stabile');
      if(excelIds.has(id))throw new Error('ID Excel duplicato: '+id);
      excelIds.add(id);
      const fp=fingerprint(row);
      if(fp){
        excelByFinger.set(fp,(excelByFinger.get(fp)||[]).concat(id));
      }
      if(row.type==='bet'&&Number.isInteger(Number(row.round))){
        const k=Number(row.round)+':'+moneyCents(row.amount);
        excelByRoundAmount.set(k,(excelByRoundAmount.get(k)||[]).concat(id));
      }
    }
    const remoteKeys=new Map();
    for(const row of remoteRows) {
      const k=(row.source||'')+':'+(row.source_key||'');
      if(remoteKeys.has(k))throw new Error('ID cloud duplicato '+k);
      remoteKeys.set(k,row);
    }
    const preview={ready:[],alreadyInExcel:[],legacyImports:[],remotePresent:[],review:[],invalid:[],
      summary:{local:localRows.length,excel:excelRows.length,remote:remoteRows.length,ready:0,review:0}};
    const visited=new Set();
    for(const row of localRows){
      const id=safeId(row);
      if(!id || !['bet','topup','withdrawal'].includes(row?.type)) {
        preview.invalid.push({id:id||null,reason:'ID o tipo non valido'});continue;
      }
      if(visited.has(id)){
        preview.invalid.push({id,reason:'ID locale duplicato: verificare backup prima di importare'});continue;
      }
      visited.add(id);
      let cents;
      try{cents=moneyCents(row.amount)}catch{
        preview.invalid.push({id,reason:'Importo non valido'});continue;
      }
      if(row.type==='bet'&&!['open','won','lost'].includes(row.status)){
        preview.invalid.push({id,reason:'Stato schedina non valido'});continue;
      }
      if(excelIds.has(id) && row.source==='excel'){
        preview.alreadyInExcel.push({id,reason:'Gia presente nel file Excel'});continue;
      }
      if(row.source==='excel'){
        preview.legacyImports.push({id,reason:'Vecchia importazione Excel; non importare di nuovo',round:row.round});
        continue;
      }
      const sourceKey=keyOf('app',row);
      const known=remoteKeys.get(sourceKey);
      if(known){
        // Una riga cloud preesistente potrebbe avere uno stato piu recente:
        // non sovrascrivere a partire dalla vecchia copia Safari.
        preview.remotePresent.push({id,sourceKey,reason:'Gia in archivio cloud; verifica revisioni'});
        continue;
      }
      const fp=fingerprint(row);
      const exact=fp?(excelByFinger.get(fp)||[]):[];
      const sameRoundAmount=row.type==='bet'&&Number.isInteger(Number(row.round))
        ?(excelByRoundAmount.get(Number(row.round)+':'+cents)||[]):[];
      if(exact.length || sameRoundAmount.length){
        preview.review.push({
          id,round:row.round,amount:row.amount,
          reason:exact.length?'Possibile doppione: selezioni identiche':'Importo e giornata coincidono: abbinamento non certo',
          excelCandidates:exact.length?exact:sameRoundAmount,
          exactSelectionMatch:exact.length>0
        });
        continue;
      }
      preview.ready.push({
        source:'app',source_key:sourceKey.slice(4),legacyId:id,
        match_round:row.round||null,entry_type:row.type,amount:cents/100,
        status:row.type==='bet'?row.status:null,
        payout:row.type==='bet'&&row.status==='won'?Number(row.payout)||0:0,
        description:String(row.description||''),selections:Array.isArray(row.selections)?row.selections:[],
        entry_date:typeof row.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(row.date)?row.date:null
      });
    }
    preview.summary.ready=preview.ready.length;
    preview.summary.review=preview.review.length+preview.invalid.length+preview.legacyImports.length;
    return preview;
  }
  return {moneyCents,pickKey,fingerprint,plan};
});
