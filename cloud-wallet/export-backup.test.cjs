const test=require('node:test');
const assert=require('node:assert/strict');
const {snapshot}=require('./export-backup.js');
const fake=data=>({getItem:key=>Object.prototype.hasOwnProperty.call(data,key)?data[key]:null});

test('Il backup restituisce esattamente i record esistenti senza modificare il browser',()=>{
 const rows=[{id:1,round:13,type:'bet',amount:5,status:'lost',payout:0},
  {id:2,round:14,type:'bet',amount:4,status:'open',payout:0}];
 const input={
  'serieADataLab.wallet.v3':JSON.stringify(rows),
  'serieADataLab.ideas.v1':'[]',
  'serieADataLab.slip.v1':'[]'
 };
 const before=JSON.stringify(input);
 const out=snapshot(fake(input),'https://ribo15.github.io/Analisi-serie-A/','2026-12-03T11:00:00Z');
 assert.equal(out.entries,2);
 assert.equal(out.data['serieADataLab.wallet.v3'][1].status,'open');
 assert.equal(out.source,'https://ribo15.github.io/Analisi-serie-A/');
 assert.equal(JSON.stringify(input),before);
});
test('Un browser privato e normale generano backup differenti: nessuna fusione implicita',()=>{
 const normal=fake({'serieADataLab.wallet.v3':JSON.stringify([{id:88,type:'bet',amount:5}])});
 const privateMode=fake({'serieADataLab.wallet.v3':'[]'});
 const a=snapshot(normal,'normal','2026-12-03T11:00:00Z');
 const b=snapshot(privateMode,'private','2026-12-03T11:00:00Z');
 assert.equal(a.entries,1);
 assert.equal(b.entries,0);
});
test('Portafoglio assente o JSON corrotto: il download viene bloccato',()=>{
 assert.throws(()=>snapshot(fake({})),/Portafoglio non presente/);
 assert.throws(()=>snapshot(fake({'serieADataLab.wallet.v3':'{bad'})),SyntaxError);
 assert.throws(()=>snapshot(fake({'serieADataLab.wallet.v3':'{}'})),/Dati non validi/);
});
