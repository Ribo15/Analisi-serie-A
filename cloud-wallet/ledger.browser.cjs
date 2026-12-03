const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const FAKE_CLIENT="(()=>{\n const origin={\n  source:'excel',user_id:'test-user-id',status:null,payout:0,\n  description:'Test',selections:[],metadata:{},entry_date:null,\n  created_at:'2026-12-03T00:00:00Z',revision:1\n };\n const rows=[\n  {...origin,id:'test-topup',source_key:'seriea-2026-r06-topup',match_round:6,entry_type:'topup',amount:100},\n  {...origin,id:'test-slip',source_key:'seriea-2026-r06-b1',match_round:6,entry_type:'bet',amount:30,status:'lost',selections:[{home:'Casa',away:'Fuori',market:'1'}]}\n ];\n const t=window.__bwTest={rows,session:null,insertCount:0,updateCount:0,callbacks:[]};\n const clone=x=>JSON.parse(JSON.stringify(x));\n const makeDb=()=>{\n  const read={\n   select(){return this},eq(){return this},order(){return this},\n   limit:async()=>({data:clone(t.rows),error:null})\n  };\n  return {\n   select(){return read},\n   insert(payload){return {select(){return {single:async()=>{\n     if(payload.source!=='app')return {data:null,error:{message:'Only app inserts'}};\n     const row={...payload,id:'app-'+(++t.insertCount),created_at:'2026-12-03T15:00:00Z',\n       updated_at:'2026-12-03T15:00:00Z',revision:1};\n     t.rows.push(row);\n     return {data:{id:row.id},error:null};\n   }}}}},\n   update(fields){\n    const query={filters:[],eq(k,v){this.filters.push([k,v]);return this},\n     select(){return this},maybeSingle:async()=>{\n      const row=t.rows.find(r=>query.filters.every(([k,v])=>r[k]===v));\n      if(!row)return {data:null,error:null};\n      if(row.source==='excel')return {data:null,error:{message:'Protected historical bet'}};\n      Object.assign(row,fields);row.revision+=1;t.updateCount++;\n      return {data:{id:row.id},error:null};\n     }};\n    return query;\n   }\n  };\n };\n window.BETWALLET_SUPABASE_FACTORY=Object.freeze({\n  createClient:()=>{\n   const auth={\n    onAuthStateChange:fn=>{t.callbacks.push(fn);return {data:{subscription:{unsubscribe(){}}}};},\n    getUser:async()=>({data:{user:t.session?.user||null},error:null}),\n    getSession:async()=>({data:{session:t.session},error:null}),\n    signInWithPassword:async ({email})=>{\n      t.session={user:{id:'test-user-id',email}};\n      t.callbacks.forEach(f=>f('SIGNED_IN',t.session));\n      return {data:{session:t.session},error:null};\n    },\n    signUp:async({email})=>({data:{user:{id:'test-user-id',email},session:null},error:null}),\n    signOut:async()=>{\n      t.session=null;\n      t.callbacks.forEach(f=>f('SIGNED_OUT',null));\n      return {error:null};\n    }\n   };\n   return {auth,from:table=>{if(table!=='wallet_entries')throw Error('wrong table');return makeDb();}};\n  }\n });\n})();";

async function run(browser,mobile){
 const context=await browser.newContext(mobile?{
  viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1
 }:{viewport:{width:1366,height:900},deviceScaleFactor:1});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',d=>d.accept());
 await page.route('**/cloud-wallet/vendor/supabase.2.117.2.js*',r=>r.fulfill({status:200,contentType:'application/javascript',body:FAKE_CLIENT}));
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.BETWALLET_CLOUD_LEDGER?.mode==='local'&&window.__bwTest);
 const before=await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3'));

 await page.locator('#bw-auth-toggle').click();
 await page.locator('#bw-auth-input-email').fill('tester@example.com');
 await page.locator('#bw-auth-input-password').fill('long-test-password');
 await page.locator('#bw-auth-login').click();
 await page.waitForFunction(()=>window.BETWALLET_CLOUD_LEDGER?.mode==='ready');
 await page.waitForFunction(()=>document.querySelector('#walletBalance').textContent.includes('70,00'));
 // UI deve usare dati online e ignorare il seed locale.
 const got=await page.evaluate(()=>({
  mode:window.BETWALLET_CLOUD_LEDGER.mode,
  rows:window.BETWALLET_CLOUD_LEDGER.rows().length,
  account:document.querySelector('#bw-auth-state').textContent,
  deleteButtonsHidden: [...document.querySelectorAll('.delete-move')].every(x=>getComputedStyle(x).display==='none'),
  clearDisabled:document.getElementById('walletClear').disabled
 }));
 assert.equal(got.mode,'ready');
 assert.equal(got.rows,2);
 assert.equal(got.account,'Account collegato');
 assert(got.clearDisabled);
 assert(got.deleteButtonsHidden);

 // Nuovo movimento tramite il vero modulo del wallet.
 await page.locator('#walletType').selectOption('bet');
 await page.locator('#walletAmount').fill('5');
 await page.locator('#walletStatus').selectOption('open');
 await page.locator('#walletDescription').fill('Prova browser');
 await page.locator('#walletForm button[type="submit"]').click();
 await page.waitForFunction(()=>window.__bwTest.insertCount===1&&document.querySelector('#walletBalance').textContent.includes('65,00'));
 assert.equal((await page.evaluate(()=>window.BETWALLET_CLOUD_LEDGER.rows())).length,3);
 assert.equal(await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3')),before,'Scrittura app erroneamente locale');

 // Cambia esito di UNA schedina nuova; lo storico Excel non può essere riscritto.
 await page.evaluate(async()=>{
  const api=window.BETWALLET_CLOUD_LEDGER;
  const rows=api.rows();const entry=rows.find(x=>x.source==='slip');
  entry.status='won';entry.payout=15;
  await api.persistRows(rows);
 });
 await page.waitForFunction(()=>window.__bwTest.updateCount===1&&document.querySelector('#walletBalance').textContent.includes('80,00'));
 const blocked=await page.evaluate(async()=>{
  const api=window.BETWALLET_CLOUD_LEDGER,rows=api.rows();
  const excel=rows.find(x=>x.source==='excel'&&x.type==='bet');
  excel.status='won';excel.payout=999;
  try{await api.persistRows(rows);return false}catch{return true;}
 });
 assert.equal(blocked,true,'Storico Excel modificabile');

 // Il percorso Puntate → Gioca deve salvare SOLO su Supabase,
 // poi rimuovere dalla schedina temporanea le selezioni già registrate.
 await page.evaluate(()=>{
  localStorage.setItem('serieADataLab.ideas.v1',JSON.stringify([{
   id:'test-pick-1',home:'Bologna',away:'Roma',market:'1',odds:2,
   status:'evaluate',confidence:'medium',createdAt:Date.now()
  }]));
  localStorage.setItem('serieADataLab.slip.v1',JSON.stringify(['test-pick-1']));
  document.querySelector('.nav-btn[data-page="ideas"]').click();
 });
 await page.waitForFunction(()=>document.querySelector('#playSlip')?.dataset.officialPlay==='1');
 await page.locator('#slipStake').fill('5');
 await page.locator('#slipPotentialInput').fill('10');
 await page.locator('#playSlip').click();
 await page.waitForFunction(()=>window.__bwTest.insertCount===2&&
   window.BETWALLET_CLOUD_LEDGER.rows().length===4&&
   document.querySelector('#walletBalance').textContent.includes('75,00'));
 assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('serieADataLab.slip.v1'))),[]);
 assert.equal(await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3')),before);

 // Nessuna cancellazione in cloud, nemmeno tramite API interna.
 const deleteBlocked=await page.evaluate(async()=>{
  const api=window.BETWALLET_CLOUD_LEDGER;
  const rows=api.rows().slice(1);
  try{await api.persistRows(rows);return false}catch{return true}
 });
 assert(deleteBlocked);
 assert.equal(await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3')),before);
 assert.equal(errors.length,0,'Errori JavaScript: '+errors.join('; '));
 console.log((mobile?'IPHONE':'DESKTOP')+' CLOUD OK: download 2, upload new bet, update status, Excel protected, Safari unchanged');
 await context.close();
}
async function vendorSmoke(browser){
 const ctx=await browser.newContext({viewport:{width:390,height:844}});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://esconlbopmnwsorenrkd.supabase.co/**',r=>r.abort());
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!window.BETWALLET_CLOUD_LEDGER);
 assert.equal(await page.evaluate(()=>typeof window.BETWALLET_SUPABASE_CLIENT?.from),'function');
 assert(!errors.length,errors.join('; '));
 console.log('SDK CLOUD OK: Supabase reale caricato senza inviare dati');
 await ctx.close();
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox']});
 try{
  await vendorSmoke(browser);
  await run(browser,true);
  await run(browser,false);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
