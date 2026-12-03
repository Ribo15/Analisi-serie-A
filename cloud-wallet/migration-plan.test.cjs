const test=require('node:test');
const assert=require('node:assert/strict');
const {plan,fingerprint,moneyCents}=require('./migration-plan.js');

const excel=[
 {id:26001311,source:'excel',round:13,type:'bet',amount:20,status:'won',payout:80.23,
  selections:[{home:'Inter',away:'Genoa',market:'1'},{home:'Como',away:'Juventus',market:'1'}]},
 {id:26001312,source:'excel',round:13,type:'bet',amount:5,status:'won',payout:63.2,
  selections:[{home:'Lecce',away:'Atalanta',market:'2'},{home:'Roma',away:'Monza',market:'1'}]}
];
const bet=(overrides={})=>({
 id:1700000000000,source:'slip',round:13,type:'bet',amount:5,status:'open',payout:0,
 selections:[{home:'Roma',away:'Monza',market:'1'},{home:'Lecce',away:'Atalanta',market:'2'}],
 ...overrides
});
test('Sola lettura: non modifica ne archivio Safari ne Excel',()=>{
 const local=[bet()];
 const before=JSON.stringify([local,excel]);
 const p=plan({localRows:local,excelRows:excel});
 assert.equal(JSON.stringify([local,excel]),before);
 assert.equal(p.ready.length,0);
 assert.equal(p.review.length,1);
});
test('Identiche selezioni con ordine diverso NON creano una seconda giocata',()=>{
 const p=plan({localRows:[bet()],excelRows:excel});
 assert.equal(p.review[0].exactSelectionMatch,true);
 assert.deepEqual(p.review[0].excelCandidates,['26001312']);
});
test('Stesso importo e giornata, ma selezioni differenti: verifica manuale',()=>{
 const other=bet({selections:[{home:'Torino',away:'Lazio',market:'2'}]});
 const p=plan({localRows:[other],excelRows:excel});
 assert.equal(p.review.length,1);
 assert.equal(p.review[0].exactSelectionMatch,false);
 assert.equal(p.ready.length,0);
});
test('Schedina privata di altra giornata: candidato separato, non modifica Excel',()=>{
 const local=bet({id:1712345678901,round:14,amount:3,description:'Nuova schedina',
  selections:[{home:'Bologna',away:'Roma',market:'2'}]});
 const p=plan({localRows:[local],excelRows:excel});
 assert.equal(p.ready.length,1);
 assert.equal(p.ready[0].source,'app');
 assert.equal(p.ready[0].source_key,'1712345678901');
 assert.equal(p.ready[0].status,'open');
});
test('Importazioni Excel vecchie non vengono trasferite come nuove giocate',()=>{
 const p=plan({localRows:[
   {...excel[0]}, // record già presente
   {id:26001301,source:'excel',round:13,type:'bet',amount:5,status:'lost',payout:0}
 ],excelRows:excel});
 assert.equal(p.alreadyInExcel.length,1);
 assert.equal(p.legacyImports.length,1);
 assert.equal(p.ready.length,0);
});
test('Una schedina cloud esistente non viene sovrascritta dal vecchio Safari',()=>{
 const row=bet({id:9001,round:14,amount:3});
 const p=plan({localRows:[row],excelRows:excel,
  remoteRows:[{source:'app',source_key:'9001',status:'won',payout:14,revision:7}]});
 assert.equal(p.remotePresent.length,1);
 assert.equal(p.ready.length,0);
});
test('Storici browser normale e privato sono distinti: importazione va controllata su ciascuno',()=>{
 const publicRows=[...excel,{id:26001301,source:'excel',round:13,type:'bet',amount:5,status:'lost',payout:0},
  bet({id:33}),bet({id:44,round:14,amount:3})];
 const privateRows=[...excel];
 const publicPlan=plan({localRows:publicRows,excelRows:excel});
 const privatePlan=plan({localRows:privateRows,excelRows:excel});
 assert.equal(publicPlan.review.length,1);
 assert.equal(publicPlan.legacyImports.length,1);
 assert.equal(publicPlan.ready.length,1);
 assert.equal(privatePlan.ready.length,0);
 assert.equal(privatePlan.alreadyInExcel.length,2);
});
test('Importi malformati e identificativi duplicati bloccati',()=>{
 const bad=bet({id:12,amount:5.234});
 const duplicate=bet({id:14,round:14,amount:3});
 const p=plan({localRows:[bad,duplicate,duplicate],excelRows:excel});
 assert.equal(p.invalid.length,2);
 assert.equal(p.ready.length,1);
 assert.throws(()=>moneyCents('ciao'));
});
test('Fingerprint ordina mercati senza perdere combinazioni di selezioni',()=>{
 const a=bet({round:13,amount:5});
 const b=bet({round:13,amount:5,
  selections:[{home:'Lecce',away:'Atalanta',market:'2'},{home:'Roma',away:'Monza',market:'1'}]});
 assert.equal(fingerprint(a),fingerprint(b));
 assert.notEqual(fingerprint(a),fingerprint(bet({round:14})));
});
