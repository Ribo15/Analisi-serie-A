const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const base=['data.js','beta/data-meta-g9.js','beta/data-bands-v12.js','beta/data-predictions-g10.js',
  'beta/data-lineups-g10.js','beta/data-v12.js','beta/data-v13.js','beta/data-predictions-g13.js'];
const full=[...base,'beta/data-v14.js','beta/data-predictions-g14.js'];
const walletParts=['beta/wallet-excel-snapshot.js','beta/wallet-excel-g12-g13.js',
  'beta/wallet-excel-g13-lost.js','beta/wallet-excel-g13-final.js'];
const run=(ctx,file)=>vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx,{filename:file,timeout:10000});
function model(paths=full) {
 const ctx={window:{},console};
 for(const file of paths)run(ctx,file);
 return {D:ctx.window.SERIE_A_DATA,ctx};
}
function ledger(seed=null) {
 const s=new Map();
 if(seed!==null)s.set('serieADataLab.wallet.v3',JSON.stringify(seed));
 const localStorage={getItem:k=>s.has(k)?s.get(k):null,setItem:(k,v)=>s.set(k,String(v)),removeItem:k=>s.delete(k)};
 const ctx={window:{},location:{pathname:'/Analisi-serie-A/'},document:{querySelector:()=>null},localStorage,console};
 for(const file of walletParts)run(ctx,file);
 return {s,ctx,rows:JSON.parse(s.get('serieADataLab.wallet.v3'))};
}
const total=(rows,fn)=>rows.filter(fn).reduce((s,r)=>s+(Number(r.amount)||0),0);

test('G13: 10 risultati nuovi e classifica dopo 13 giornate',()=>{
 const {D}=model();
 assert.equal(D.lastRound,13);
 assert.equal(Object.keys(D.meta).length,20);
 assert(Object.values(D.meta).every(v=>v.played===13));
 assert.equal(D.meta.Lazio.points,35);
 assert.equal(D.games.filter(g=>Number(g.round)===13).length,20);
 assert.equal(D.calendar.filter(x=>+x.round===13&&x.status==='FINISHED').length,10);
 const como=D.games.find(g=>g.team==='Como'&&g.opponent==='Juventus'&&g.round===13);
 assert.equal(como.gf,3);
 assert.equal(como.ga,0);
 const bologna=D.games.find(g=>g.team==='Bologna'&&g.opponent==='Venezia'&&g.round===13);
 assert.equal(bologna.gf,0);
 assert.equal(bologna.ga,0);
});
test('G14: calendario ordinabile, date e orari reali, 220 titolari in 10 match',()=>{
 const {D}=model();
 const matches=D.calendar.filter(x=>+x.round===14);
 const lineups=D.lineups.filter(x=>+x.round===14);
 assert.equal(matches.length,10);
 assert.equal(lineups.length,10);
 assert.equal(lineups.reduce((n,r)=>n+r.homeXI.length+r.awayXI.length,0),220);
 for(const m of matches){
  const l=lineups.find(x=>x.home===m.home&&x.away===m.away);
  assert(l,m.home+'-'+m.away);
  assert.equal(l.date,m.date);assert.equal(l.time,m.time);
  assert.equal(l.homeXI.length,11);assert.equal(l.awayXI.length,11);
  assert(l.homeXI.every(x=>x.prob>=0&&x.prob<=1));
  assert(l.awayXI.every(x=>x.prob>=0&&x.prob<=1));
 }
 const first=matches.find(x=>x.home==='Bologna'&&x.away==='Roma');
 assert.equal(first.date,'2026-12-04');assert.equal(first.time,'20:45');
 const last=matches.find(x=>x.home==='Fiorentina'&&x.away==='Cagliari');
 assert.equal(last.date,'2026-12-07');assert.equal(last.time,'20:45');
});
test('G14: esattamente 10 pronostici, fasce e campioni congelati',()=>{
 const {D}=model(),p=D.predictions.filter(x=>+x.round===14);
 assert.equal(p.length,10);
 assert.equal(new Set(p.map(x=>x.home+'|'+x.away)).size,10);
 assert.equal(D.betaSnapshot.predictionRound,14);
 assert.equal(D.betaSnapshot.predictionsFrozen,true);
 for(const x of p){
  assert(D.calendar.some(y=>y.round===14&&y.home===x.home&&y.away===x.away));
  for(const key of ['band','poissonBand','doubleChanceBand','doubleChancePoissonBand','bttsBand','uo25Band','scoreHomeYNBand','scoreAwayYNBand']){
   assert(x[key],key+' missing');
   assert(Number.isInteger(x[key+'Sample'])&&x[key+'Sample']>=0,key+' N missing');
   assert(x[key+'Rate']===null||(x[key+'Rate']>=0&&x[key+'Rate']<=1),key+' rate missing');
  }
  assert.equal(Object.keys(x).length,58);
 }
 const milan=p.find(x=>x.home==='Milan'&&x.away==='Parma');
 assert.equal(milan.oneXtwo,'1');
 assert.equal(milan.oneXtwoConf,0.82);
 assert.equal(milan.band,'A');
 const bologna=p.find(x=>x.home==='Bologna'&&x.away==='Roma');
 assert.equal(bologna.oneXtwo,'2');
 assert.equal(bologna.oneXtwoConf,0.61);
 assert.equal(bologna.band,'NoBet');
});
test('G13 e storico: tutti i pronostici già congelati rimangono identici',()=>{
 const before=model(base).D.predictions;
 const after=model(full).D.predictions;
 assert.deepEqual(JSON.parse(JSON.stringify(after.filter(x=>+x.round!==14))),JSON.parse(JSON.stringify(before)));
 assert.equal(after.filter(x=>x.round===13).length,10);
 assert.equal(after.filter(x=>x.round===12).length,10);
});
test('G13: 5 schedine, 2 vinte e 3 perse, €61 giocati e €143,43 vinti',()=>{
 const {rows,s}=ledger();
 const b=rows.filter(x=>x.type==='bet'&&x.round===13);
 assert.equal(b.length,5);
 assert.equal(b.filter(x=>x.status==='won').length,2);
 assert.equal(b.filter(x=>x.status==='lost').length,3);
 assert.equal(b.reduce((n,x)=>n+x.amount,0),61);
 assert(Math.abs(b.reduce((n,x)=>n+x.payout,0)-143.43)<0.001);
 assert.deepEqual(b.slice().sort((x,y)=>x.id-y.id).map(x=>x.amount),[20,5,5,25,6]);
 assert.equal(b.filter(x=>x.selections.length===5).length,5);
 assert(s.has('serieADataLab.wallet.backup.ufficiale.excel-g13-final-20261202'));
});
test('Portafoglio Excel: 21 schedine, €143,48 saldo e 0 giocate attive',()=>{
 const {rows}=ledger();
 const played=rows.filter(x=>x.type==='bet');
 assert.equal(played.length,21);
 const topups=total(rows,x=>x.type==='topup');
 const spent=total(rows,x=>x.type==='bet');
 const won=played.reduce((n,x)=>n+Number(x.payout||0),0);
 const withdrawn=total(rows,x=>x.type==='withdrawal');
 assert.equal(topups,120);
 assert.equal(spent,246);
 assert(Math.abs(won-269.48)<0.001);
 assert(Math.abs(topups-spent+won-withdrawn-143.48)<0.001);
 assert.equal(played.filter(x=>x.status==='open').length,0);
});
test('G13: 5 euro che era persa non rimane duplicata',()=>{
 const {rows}=ledger();
 assert.equal(rows.some(x=>x.id===26001301),false);
 assert.equal(rows.filter(x=>x.round===13&&x.type==='bet'&&x.amount===5).length,2);
});
test('Ricaricare non duplica e non cambia i dati salvati',()=>{
 const {rows,ctx,s}=ledger();
 const saved=s.get('serieADataLab.wallet.v3');
 run(ctx,'beta/wallet-excel-g13-final.js');
 assert.equal(s.get('serieADataLab.wallet.v3'),saved);
 assert.equal(rows.length,JSON.parse(saved).length);
});
test('Preserva giocata personale indipendente da Excel',()=>{
 const privateBet={id:981234,round:14,type:'bet',date:'2026-12-02',description:'Giocata inserita dal sito',
  source:'slip',amount:3,status:'open',payout:0,
  selections:[{home:'Bologna',away:'Roma',market:'2',odds:2}]};
 const {rows}=ledger([privateBet]);
 const preserved=rows.find(x=>x.id===privateBet.id);
 assert(preserved);
 assert.equal(preserved.status,'open');
 assert.equal(preserved.amount,3);
 assert.equal(rows.filter(x=>x.round===13&&x.type==='bet').length,5);
});
