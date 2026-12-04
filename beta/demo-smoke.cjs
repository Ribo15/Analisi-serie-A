/* Browser smoke test for the public BetWallet demo.
 * Never accesses the production Supabase account. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,
    args:['--no-sandbox']});
  try {
    for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
      const ctx=await browser.newContext({viewport,locale:'it-IT',timezoneId:'Europe/Rome'});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(String(e.message)));
      await page.goto('http://127.0.0.1:8765/beta/',{waitUntil:'domcontentloaded',timeout:30000});
      await page.locator('#bwDemoBanner').waitFor({state:'visible',timeout:20000});
      await page.locator('#walletBalance').waitFor({state:'visible',timeout:20000});
      await page.waitForFunction(()=>document.querySelector('#walletBody')?.textContent.includes('Roma'),null,{timeout:20000});
      const result=await page.evaluate(()=>{
        const text=sel=>document.querySelector(sel)?.textContent?.trim()||'';
        return {
          demo:window.BETWALLET_DEMO,
          cloud:window.BETWALLET_CLOUD_LEDGER,
          client:window.BETWALLET_SUPABASE_CLIENT,
          scriptCloud:document.querySelectorAll('script[src*="cloud-wallet/"]').length,
          balance:text('#walletBalance'),
          active:text('.official-open'),
          next:text('.official-next-card'),
          countdown:text('[data-official-countdown]'),
          localRows:JSON.parse(localStorage.getItem('serieADataLab.wallet.v3')||'[]'),
          auth:document.getElementById('bw-auth'),
          buttons:document.querySelectorAll('#walletForm,#walletClear,.delete-move').length,
          banner:text('#bwDemoBanner')
        };
      });
      assert.equal(result.demo?.readOnly,true);
      assert.equal(result.cloud,undefined);
      assert.equal(result.client,undefined);
      assert.equal(result.scriptCloud,0);
      assert.equal(result.auth,null);
      assert.match(result.banner,/VERSIONE DEMO.*SOLA LETTURA/);
      assert.match(result.balance,/90,00/);
      assert.match(result.next,/Bologna/);
      assert.match(result.next,/Roma/);
      assert.match(result.next,/40,00/);
      assert.match(result.countdown,/^\d\d:\d\d:\d\d$/);
      assert.equal(result.localRows.length,2);
      assert.equal(result.localRows.find(x=>x.type==='bet')?.amount,10);
      assert.equal(result.localRows.find(x=>x.type==='bet')?.potentialPayout,40);
      assert.equal(result.localRows.find(x=>x.type==='bet')?.status,'open');
      assert(!errors.length,'JS errors: '+errors.join('; '));
      await page.locator('.nav-btn[data-page="predictions"]').click();
      assert(await page.locator('#page-predictions').evaluate(el=>el.classList.contains('active')));
      await page.locator('.nav-btn[data-page="wallet"]').click();
      assert(await page.locator('#page-wallet').evaluate(el=>el.classList.contains('active')));
      console.log('BetWallet demo smoke OK',viewport,'countdown',result.countdown,'balance',result.balance);
      await ctx.close();
    }
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
