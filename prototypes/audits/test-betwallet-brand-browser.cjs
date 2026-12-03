const {chromium}=require('playwright');
const assert=require('node:assert/strict');

async function audit(browser,mobile){
 const ctx=await browser.newContext(mobile?
  {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}:
  {viewport:{width:1366,height:900},deviceScaleFactor:1});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.SERIE_A_DATA?.betaSnapshot?.predictionsFrozen===true);
 assert.equal(await page.title(),'BetWallet · Analisi Serie A');
 const ui=await page.evaluate(async()=>{
  const icons=[...document.querySelectorAll('link[rel="apple-touch-icon"],link[rel="icon"]')];
  const manifestHref=document.querySelector('link[rel="manifest"]')?.href;
  const manifest=await (await fetch(manifestHref)).json();
  const result=[];
  for(const i of icons){
   const image=new Image();
   image.src=i.href;
   await image.decode();
   result.push({rel:i.rel,width:image.naturalWidth,height:image.naturalHeight});
  }
  const wallet=JSON.parse(localStorage.getItem('serieADataLab.wallet.v3')||'[]');
  return {manifestName:manifest.name,shortName:manifest.short_name,icons:result,
   walletCount:wallet.filter(x=>x.type==='bet').length,
   predictions13:window.SERIE_A_DATA.predictions.filter(x=>+x.round===13).length,
   predictions14:window.SERIE_A_DATA.predictions.filter(x=>+x.round===14).length,
   lastRound:window.SERIE_A_DATA.lastRound,
   statusLabel:document.querySelector('.wallet-local-pill')?.textContent};
 });
 assert.equal(ui.manifestName,'BetWallet');
 assert.equal(ui.shortName,'BetWallet');
 assert.deepEqual(ui.icons.map(x=>[x.width,x.height]),[[192,192],[180,180]]);
 assert.equal(ui.walletCount,21);
 assert.equal(ui.predictions13,10);
 assert.equal(ui.predictions14,10);
 assert.equal(ui.lastRound,13);
 assert.equal(errors.length,0,'Errori JavaScript: '+errors.join('; '));
 console.log((mobile?'IPHONE':'DESKTOP')+' BETWALLET OK, icona e dati storici intatti');
 await ctx.close();
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox']});
 try{await audit(browser,true);await audit(browser,false);}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
