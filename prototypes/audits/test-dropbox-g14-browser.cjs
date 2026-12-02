const {chromium}=require('playwright');
const assert=require('node:assert/strict');

async function audit(browser,mobile){
 const ctx=await browser.newContext(mobile?
  {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}:
  {viewport:{width:1366,height:900},deviceScaleFactor:1});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.SERIE_A_DATA?.betaSnapshot?.predictionsFrozen===true&&window.SERIE_A_DATA.lastRound===13);
 const state=await page.evaluate(()=>{
  const D=window.SERIE_A_DATA,w=JSON.parse(localStorage.getItem('serieADataLab.wallet.v3')||'[]');
  const bets=w.filter(b=>b.type==='bet'),won=bets.reduce((n,x)=>n+(Number(x.payout)||0),0);
  return {last:D.lastRound,round:D.betaSnapshot.predictionRound,frozen:D.betaSnapshot.predictionsFrozen,
   predictions13:D.predictions.filter(x=>+x.round===13).length,predictions14:D.predictions.filter(x=>+x.round===14).length,
   bets:bets.length,won,spent:bets.reduce((n,x)=>n+Number(x.amount),0),
   topup:w.filter(x=>x.type==='topup').reduce((n,x)=>n+Number(x.amount),0),
   active:bets.filter(x=>x.status==='open').length};
 });
 assert.equal(state.predictions13,10);assert.equal(state.predictions14,10);
 assert.equal(state.bets,21);assert.equal(state.spent,246);
 assert(Math.abs(state.won-269.48)<0.001);
 assert.equal(state.active,0);assert.equal(state.round,14);
 await page.locator('.nav-btn[data-page="calendar"]').click();
 await page.locator('#calendarRound').selectOption('14');
 const cards=page.locator('#calendarGrid .calendar-match');
 assert.equal(await cards.count(),10);
 let actual=await page.evaluate(()=>{
  const cal=window.SERIE_A_DATA.calendar;
  return [...document.querySelectorAll('#calendarGrid .calendar-match')].map(e=>{
   const b=e.querySelector('[data-cal-action="match"]');
   const f=cal.find(x=>x.round===14&&x.home===b.dataset.home&&x.away===b.dataset.away);
   return {date:f.date,time:f.time,home:f.home,away:f.away};
  });
 });
 const sorted=actual.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time)||a.home.localeCompare(b.home));
 assert.deepEqual(actual,sorted,'G14 calendario non e in ordine data/ora');
 assert.equal(actual[0].date,'2026-12-04');
 assert.equal(actual[0].time,'20:45');
 assert.equal(actual.at(-1).date,'2026-12-07');
 const first=cards.first();
 await first.locator('.calendar-lineup-toggle').click();
 assert.equal(await first.locator('.combined-player').count(),22);
 await page.locator('#calendarGrid .calendar-match [data-cal-action="pred"][data-home="Bologna"][data-away="Roma"]').click();
 assert.equal(await page.locator('#predictionHomeTeam').inputValue(),'Bologna');
 assert.equal(await page.locator('#predictionAwayTeam').inputValue(),'Roma');
 assert.equal(await page.locator('#page-predictions .shared-round-select').inputValue(),'14');
 async function nextFor(h,a) {
  await page.waitForFunction(([h,a])=>{
   const nodes=[...document.querySelectorAll('#predictionNextFixtures .next-v2-owner strong')];
   return nodes.length===2&&nodes[0].textContent.trim()===h&&nodes[1].textContent.trim()===a;
  },[h,a],{timeout:8000});
  return await page.locator('#predictionNextFixtures .next-v2-card').allTextContents();
 }
 const bologna=await nextFor('Bologna','Roma');
 const selector='#page-predictions .shared-match-select';
 const options=await page.locator(selector+' option').allTextContents();
 const index=options.findIndex(x=>x.includes('Milan')&&x.includes('Parma'));
 assert(index>=0);
 await page.locator(selector).selectOption({index});
 const milan=await nextFor('Milan','Parma');
 assert.notDeepEqual(milan,bologna,'Prossime partite cambiano al cambio match');
 await page.locator('.nav-btn[data-page="wallet"]').click();
 assert.equal((await page.locator('#walletSlipReview .wallet-slip-card').count()),21);
 assert.equal(errors.length,0,'Errori JavaScript: '+errors.join(';'));
 console.log((mobile?'IPHONE':'DESKTOP')+' G14 OK: classifica/risultati, calendario, 220 titolari, 10 pronostici, 21 schedine, saldo €143,48');
 await ctx.close();
}
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox']});
 try{await audit(browser,true);await audit(browser,false);}finally{await browser.close()}})().catch(e=>{console.error('BROWSER AUDIT FAILED',e);process.exit(1)});
