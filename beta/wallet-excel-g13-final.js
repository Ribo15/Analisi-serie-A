/* SCHEDINE Dropbox 02/12/2026: G13 con 5 giocate, 61 euro puntati, 143.43 euro vinti.
   Sostituisce solo il precedente import Excel G13. Conserva storico G1–G12,
   eventuali giocate personali indipendenti e un backup locale precedente. */
(() => {
 'use strict';
 const KEY='serieADataLab.wallet.v3';
 const VERSION='excel-g13-final-20261202';
 const ns=location.pathname.includes('/beta/')?'beta':'ufficiale';
 const marker='serieADataLab.wallet.reconcile.'+ns;
 const backup='serieADataLab.wallet.backup.'+ns+'.'+VERSION;
 const canonical=[{"id":26001311,"round":13,"date":null,"type":"bet","description":"Schedina Excel • giornata 13 • n. 1","amount":20,"status":"won","payout":80.23,"source":"excel","selections":[{"home":"Frosinone","away":"Parma","market":"Parma","odds":null},{"home":"Udinese","away":"Fiorentina","market":"Fiorentina","odds":null},{"home":"Torino","away":"Lazio","market":"Lazio","odds":null},{"home":"Sassuolo","away":"Napoli","market":"Napoli","odds":null},{"home":"Roma","away":"Monza","market":"Monza","odds":null},{"home":"Como","away":"Juventus","market":"Juventus","odds":null},{"home":"Inter","away":"Genoa","market":"Genoa","odds":null},{"home":"Venezia","away":"Bologna","market":"Bologna","odds":null},{"home":"Cagliari","away":"Milan","market":"Milan","odds":null},{"home":"Lecce","away":"Atalanta","market":"Atalanta","odds":null}]},{"id":26001312,"round":13,"date":null,"type":"bet","description":"Schedina Excel • giornata 13 • n. 2","amount":5,"status":"won","payout":63.2,"source":"excel","selections":[{"home":"Frosinone","away":"Parma","market":"1","odds":null},{"home":"Torino","away":"Lazio","market":"2","odds":null},{"home":"Roma","away":"Monza","market":"1","odds":null},{"home":"Inter","away":"Genoa","market":"1","odds":null},{"home":"Cagliari","away":"Milan","market":"x2","odds":null}]},{"id":26001313,"round":13,"date":null,"type":"bet","description":"Schedina Excel • giornata 13 • n. 3","amount":5,"status":"lost","payout":0,"source":"excel","selections":[{"home":"Udinese","away":"Fiorentina","market":"Go+Over2,5","odds":null},{"home":"Roma","away":"Monza","market":"1+Over2,5","odds":null},{"home":"Como","away":"Juventus","market":"x","odds":null},{"home":"Cagliari","away":"Milan","market":"2","odds":null},{"home":"Lecce","away":"Atalanta","market":"2","odds":null}]},{"id":26001314,"round":13,"date":null,"type":"bet","description":"Schedina Excel • giornata 13 • n. 4","amount":25,"status":"lost","payout":0,"source":"excel","selections":[{"home":"Torino","away":"Lazio","market":"2","odds":null},{"home":"Sassuolo","away":"Napoli","market":"gol+over 2,5","odds":null},{"home":"Inter","away":"Genoa","market":"1+over2,5","odds":null},{"home":"Cagliari","away":"Milan","market":"2","odds":null},{"home":"Lecce","away":"Atalanta","market":"gol+over 2,5","odds":null}]},{"id":26001315,"round":13,"date":null,"type":"bet","description":"Schedina Excel • giornata 13 • n. 5","amount":6,"status":"lost","payout":0,"source":"excel","selections":[{"home":"Frosinone","away":"Parma","market":"1x","odds":null},{"home":"Torino","away":"Lazio","market":"x2","odds":null},{"home":"Roma","away":"Monza","market":"1","odds":null},{"home":"Inter","away":"Genoa","market":"1","odds":null},{"home":"Cagliari","away":"Milan","market":"x2","odds":null}]}];
 const norm=v=>String(v||'').toLocaleLowerCase('it-IT').replace(/\s+/g,'').trim();
 const selectionKey=s=>[norm(s.home),norm(s.away),norm(s.market)].join('|');
 try {
   if(localStorage.getItem(marker)===VERSION)return;
   const raw=localStorage.getItem(KEY);
   if(raw===null)return;
   const old=JSON.parse(raw);
   if(!Array.isArray(old))return;
   const oldIds=new Set(old.map(x=>String(x.id)));
   if(oldIds.size!==old.length)throw Error('Portafoglio con ID duplicati');
   const used=new Set();
   const current=canonical.map(item=>{
     const picks=new Set(item.selections.map(selectionKey));
     const candidates=old.filter(b=>!used.has(String(b.id))&&b.type==='bet'&&Number(b.round)===13&&Number(b.amount)===item.amount
       &&b.source==='slip'&&Array.isArray(b.selections)&&b.selections.length>=2
       &&b.selections.filter(s=>picks.has(selectionKey(s))).length>=2);
     if(candidates.length!==1)return item;
     const existing=candidates[0];used.add(String(existing.id));
     return {...item,id:existing.id,date:existing.date||null,description:existing.description||item.description,
       source:'slip',selections:existing.selections,combinedOdds:existing.combinedOdds,
       potentialPayout:existing.potentialPayout,excelSynced:true};
   });
   const preserved=old.filter(b=>{
     if(used.has(String(b.id)))return false;
     if(Number(b.round)!==13)return true;
     if(b.type!=='bet')return true;
     // Il vecchio import Excel G13 (5 €) e' stato superato dai 5 record definitivi.
     if(b.source==='excel'||Number(b.id)===26001301)return false;
     // Gli altri movimenti inseriti manualmente nel browser non vanno cancellati.
     return true;
   });
   const merged=preserved.concat(current);
   const ids=new Set();
   for(const b of merged){
     if(ids.has(String(b.id)))throw Error('ID duplicato');
     ids.add(String(b.id));
     if(!Number.isFinite(Number(b.amount)))throw Error('Importo non valido');
   }
   if(localStorage.getItem(backup)===null)localStorage.setItem(backup,raw);
   localStorage.setItem(KEY,JSON.stringify(merged));
   localStorage.setItem(marker,VERSION);
   window.EXCEL_WALLET_SYNC_G14={version:VERSION,round:13,excelBets:5,staked:61,payout:143.43};
 }catch(err){console.warn('Aggiornamento schedine G13 bloccato:',err);}
})();
