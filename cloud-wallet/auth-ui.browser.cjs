const {chromium}=require('playwright');
const assert=require('node:assert/strict');

const FAKE_CLIENT="(()=>{\n  window.__bwAuthTest={calls:[],user:null,config:null,listener:null};\n  window.BETWALLET_SUPABASE_FACTORY=Object.freeze({\n    createClient:(url,key,opts)=>{\n      const h=window.__bwAuthTest;\n      h.config={url,keyPrefix:key.slice(0,14),storageKey:opts.auth.storageKey};\n      return {auth:{\n        getUser:async()=>({data:{user:h.user},error:null}),\n        onAuthStateChange:fn=>{h.listener=fn;return {data:{subscription:{unsubscribe(){}}}};},\n        signUp:async ({email,password,options})=>{\n          h.calls.push({method:'signup',email,passwordLength:password.length,redirect:options.emailRedirectTo});\n          return {data:{user:{id:'test-user-id',email},session:null},error:null};\n        },\n        signInWithPassword:async ({email,password})=>{\n          h.calls.push({method:'login',email,passwordLength:password.length});\n          if(password==='bad-password')return {data:{},error:{code:'invalid_credentials'}};\n          h.user={id:'test-user-id',email};\n          h.listener?.('SIGNED_IN',{user:h.user});\n          return {data:{session:{user:h.user}},error:null};\n        },\n        signOut:async()=>{\n          h.calls.push({method:'logout'});\n          h.user=null;\n          h.listener?.('SIGNED_OUT',null);\n          return {error:null};\n        }\n      }};\n    }\n  });\n})();";

async function scenario(browser,mobile){
 const context=await browser.newContext(mobile?
  {viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}:
  {viewport:{width:1366,height:900},deviceScaleFactor:1});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/cloud-wallet/vendor/supabase.2.117.2.js*',r=>r.fulfill({
  status:200,contentType:'application/javascript',body:FAKE_CLIENT
 }));
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.__bwAuthTest&&document.querySelector('#bw-auth-state').textContent==='Non collegato');
 const before=await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3'));
 const wallet=JSON.parse(before);
 assert.equal(wallet.filter(x=>x.type==='bet').length,21);
 const pred=await page.evaluate(()=>window.SERIE_A_DATA.predictions.filter(x=>x.round===14).length);
 assert.equal(pred,10);

 await page.locator('#bw-auth-toggle').click();
 assert.equal(await page.locator('#bw-auth-content').isVisible(),true);
 await page.locator('#bw-auth-input-email').fill('tester@example.com');
 await page.locator('#bw-auth-input-password').fill('short');
 await page.locator('#bw-auth-signup').click();
 await page.waitForFunction(()=>document.querySelector('#bw-auth-feedback').textContent.includes('almeno 12 caratteri'));
 assert.equal((await page.evaluate(()=>window.__bwAuthTest.calls)).length,0);

 await page.locator('#bw-auth-input-password').fill('good-password-1234');
 await page.locator('#bw-auth-signup').click();
 await page.waitForFunction(()=>document.querySelector('#bw-auth-feedback').textContent.includes('Controlla la casella email'));
 const calls=await page.evaluate(()=>window.__bwAuthTest.calls);
 assert.equal(calls.length,1);
 assert.equal(calls[0].method,'signup');
 assert.equal(calls[0].redirect,'https://ribo15.github.io/Analisi-serie-A/');
 assert(!('password' in calls[0]));
 await page.locator('#bw-auth-input-password').fill('bad-password');
 await page.locator('#bw-auth-login').click();
 await page.waitForFunction(()=>document.querySelector('#bw-auth-feedback').textContent.includes('non corrette'));
 assert.equal(await page.locator('#bw-auth-profile').isVisible(),false);

 await page.locator('#bw-auth-input-password').fill('good-password-1234');
 await page.locator('#bw-auth-login').click();
 await page.waitForFunction(()=>document.querySelector('#bw-auth-state').textContent==='Account collegato');
 assert.equal(await page.locator('#bw-auth-profile').isVisible(),true);
 assert.equal(await page.locator('#bw-auth-email').textContent(),'tester@example.com');
 assert.equal(await page.locator('#bw-auth-form').isVisible(),false);
 const config=await page.evaluate(()=>window.__bwAuthTest.config);
 assert.equal(config.url,'https://esconlbopmnwsorenrkd.supabase.co');
 assert.equal(config.storageKey,'betwallet.auth.v1');

 await page.locator('#bw-auth-signout').click();
 await page.waitForFunction(()=>document.querySelector('#bw-auth-state').textContent==='Non collegato');
 assert.equal(await page.locator('#bw-auth-form').isVisible(),true);
 const after=await page.evaluate(()=>localStorage.getItem('serieADataLab.wallet.v3'));
 assert.equal(after,before,'Account ha alterato le schedine locali');
 assert.equal(errors.length,0,'Errori JavaScript: '+errors.join('; '));
 console.log((mobile?'IPHONE':'DESKTOP')+' LOGIN MOCK OK; importi, fasce e 21 schedine intatti');
 await context.close();
}

async function realVendorSmoke(browser){
 const ctx=await browser.newContext({viewport:{width:390,height:844}});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://esconlbopmnwsorenrkd.supabase.co/**',r=>r.abort());
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>Boolean(window.BETWALLET_SUPABASE_FACTORY?.createClient));
 assert.equal(await page.locator('#bw-auth-state').textContent(),'Non collegato');
 const lib=await page.evaluate(()=>typeof window.BETWALLET_SUPABASE_FACTORY.createClient);
 assert.equal(lib,'function');
 assert.equal(errors.length,0,errors.join('; '));
 console.log('SUPABASE SDK VENDOR OK: libreria autentica caricata, nessun invio dati');
 await ctx.close();
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--no-sandbox']});
 try{
   await realVendorSmoke(browser);
   await scenario(browser,true);
   await scenario(browser,false);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
