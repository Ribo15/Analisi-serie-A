const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');

async function run(browser,mobile) {
 const context=await browser.newContext(mobile?
  {viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true}:
  {viewport:{width:1366,height:900},acceptDownloads:true});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.RIBO_WALLET_BACKUP&&document.getElementById('walletBackupExport'));
 const baseline=await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3'));
 const markerBefore=await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('serieADataLab.wallet.')).sort());
 const button=page.locator('#walletBackupExport');
 assert.equal(await button.count(),1);
 const promised=page.waitForEvent('download');
 await button.click();
 const download=await promised;
 assert.match(download.suggestedFilename(),/^backup-pronostici-schedine-\d{4}-\d{2}-\d{2}\.json$/);
 const path=await download.path();
 const snap=JSON.parse(await fs.readFile(path,'utf8'));
 assert.equal(snap.format,'ribo-wallet-backup');
 assert(Array.isArray(snap.data['serieADataLab.wallet.v3']));
 assert.equal(snap.entries,snap.data['serieADataLab.wallet.v3'].length);
 assert.equal(JSON.stringify(snap.data['serieADataLab.wallet.v3']),baseline);
 const after=await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3'));
 const markerAfter=await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('serieADataLab.wallet.')).sort());
 assert.equal(after,baseline,'il pulsante non deve riscrivere il portafoglio');
 assert.deepEqual(markerAfter,markerBefore,'non deve cambiare marker di import');
 assert.equal(errors.length,0,errors.join('; '));
 console.log((mobile?'IPHONE':'DESKTOP')+' BACKUP OK: '+snap.entries+' righe, nessuna scrittura browser');
 await context.close();
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox']});
 try{await run(browser,true);await run(browser,false);}
 finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
