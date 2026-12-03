const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const get=p=>fs.readFileSync(p,'utf8');
const index=get('index.html'), app=get('app.js'),patch=get('patch-v11.8.6.js');
const cloud=get('cloud-wallet/ledger.js'), auth=get('cloud-wallet/auth-ui.js');
test('Cloud ledger si inizializza dopo login e legge i movimenti con Supabase',()=>{
 assert(index.indexOf('src="cloud-wallet/auth-ui.js?')<index.indexOf('src="cloud-wallet/ledger.js?'));
 assert.match(cloud,/const client=window.BETWALLET_SUPABASE_CLIENT/);
 assert.match(cloud,/client\.auth\.onAuthStateChange/);
 assert.match(cloud,/client\.from\('wallet_entries'\)/);
 assert.match(cloud,/userId/);
 assert.match(auth,/window\.BETWALLET_SUPABASE_CLIENT = client/);
 assert.match(cloud,/function mapEntry/);
 assert.match(cloud,/function refresh/);
});
test('Nessuna importazione diretta o riscrittura dello storico Safari dal cloud',()=>{
 assert.doesNotMatch(cloud,/localStorage\.setItem|localStorage\.removeItem/);
 assert.doesNotMatch(cloud,/service_role|sb_secret_/);
 assert.match(cloud,/source:'app'/);
 assert.match(cloud,/Lo storico Excel ufficiale è in sola lettura/);
 assert.match(cloud,/\.eq\('revision',existing\._revision\)/);
 assert.match(cloud,/\.eq\('user_id',userId\)/);
 assert.match(cloud,/onAuthStateChange/);
});
test('L app legge la sorgente cloud quando autenticata e impedisce azzeramenti e cancellazioni',()=>{
 assert.match(app,/if\(cloud\?\.active\)return cloud\.rows\(\)/);
 assert.match(app,/cloud\.persistRows\(rows\)/);
 assert.match(app,/betwallet:ledger-changed/);
 assert.match(app,/L’archivio cloud non può essere azzerato/);
 assert.match(app,/l’eliminazione dei movimenti non è disponibile/);
 assert.match(index,/src="cloud-wallet\/ledger\.js\?v=/);
 assert.match(index,/cloud-wallet\/ledger\.css\?v=/);
});
test('Puntate usa salvataggio confermato prima di svuotare la schedina',()=>{
 assert.match(patch,/function walletRows\(\).*cloud\.rows\(\)/);
 const start=patch.indexOf('function playSlipOfficial(){');
 const end=patch.indexOf('function refreshUi(){',start);
 assert(start>=0&&end>start);
 const source=patch.slice(start,end);
 assert.match(source,/cloud\.createBet\(entry\)\.then\(afterSuccess\)/);
 assert.match(source,/return alert\('L’archivio Supabase non è ancora disponibile/);
 assert.match(source,/save\(WALLET_KEY,rows\)/);
 assert.match(source,/save\(SLIP_KEY,\[\]\)/);
});
