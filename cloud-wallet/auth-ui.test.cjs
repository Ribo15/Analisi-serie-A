const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('cloud-wallet/auth-ui.js','utf8');
const cfg=fs.readFileSync('cloud-wallet/config.js','utf8');
const pkg=JSON.parse(fs.readFileSync('cloud-wallet/bundler/package.json','utf8'));

test('Account via Supabase configurato con chiave pubblicabile e URL HTTPS',()=>{
 assert.match(cfg,/https:\/\/esconlbopmnwsorenrkd\.supabase\.co/);
 assert.match(cfg,/sb_publishable_/);
 assert.doesNotMatch(cfg,/service_role|sb_secret_/);
 assert.match(cfg,/betwallet\.auth\.v1/);
 assert.match(cfg,/https:\/\/ribo15\.github\.io\/Analisi-serie-A\//);
 assert.equal(pkg.dependencies['@supabase/supabase-js'],'2.117.2');
 assert.equal(pkg.devDependencies['esbuild'],'0.25.12');
});

test('Il sito espone area Account leggibile e carica la libreria locale',()=>{
 for(const id of ['bw-auth','bw-auth-toggle','bw-auth-content','bw-auth-form','bw-auth-login',
  'bw-auth-signup','bw-auth-signout','bw-auth-feedback','bw-auth-profile']){
  assert(html.includes('id="'+id+'"'),id);
 }
 assert.match(html,/cloud-wallet\/vendor\/supabase\.2\.117\.2\.js\?v=20261203/);
 assert.match(html,/cloud-wallet\/auth-ui\.js\?v=20261203/);
 assert.match(html,/cloud-wallet\/auth-ui\.css\?v=20261203/);
 assert.match(html,/Il login non importa, elimina o modifica le schedine/);
});

test('Nessuna scrittura o importazione automatica delle schedine nella nuova login',()=>{
 const forbidden=['serieADataLab.wallet.v3','serieADataLab.wallet.v2','setItem(','localStorage.setItem',
 'wallet_entries','insert(','upsert(','delete(','removeItem('];
 for(const token of forbidden)assert(!js.includes(token),'Auto scrittura imprevista: '+token);
 assert.match(js,/auth\.signInWithPassword/);
 assert.match(js,/auth\.signUp/);
 assert.match(js,/auth\.signOut/);
 assert.match(js,/auth\.getUser/);
 assert.match(js,/flowType:'implicit'/);
});

test('Le versioni delle vecchie importazioni restano collegate',()=>{
 for(const file of ['data.js','beta/data-v14.js','beta/data-predictions-g14.js',
  'beta/wallet-excel-snapshot.js','beta/wallet-excel-g12-g13.js',
  'beta/wallet-excel-g13-lost.js','beta/wallet-excel-g13-final.js',
  'cloud-wallet/export-backup.js']){
  assert(html.includes('src="'+file+'?'),file);
 }
});
