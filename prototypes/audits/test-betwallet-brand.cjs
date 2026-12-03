const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const dimensions=(p)=>{
 const b=fs.readFileSync(p);
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a',p+' non è PNG');
 return [b.readUInt32BE(16),b.readUInt32BE(20)];
};
test('Brand e URL storico protetti',()=>{
 assert.equal(manifest.name,'BetWallet');
 assert.equal(manifest.short_name,'BetWallet');
 assert.equal(manifest.start_url,'./');
 assert.equal(manifest.scope,'./');
 assert.equal(manifest.display,'standalone');
 assert.equal(manifest.id,'/Analisi-serie-A/');
 assert.match(html,/<title>BetWallet · Analisi Serie A<\/title>/);
 assert.match(html,/apple-mobile-web-app-title" content="BetWallet"/);
 assert.match(html,/apple-mobile-web-app-capable" content="yes"/);
 assert.match(html,/rel="manifest" href="manifest.webmanifest\?v=20261203"/);
 assert.match(html,/BETWALLET/);
});
test('Icona iPhone ed entrambe le taglie web app sono PNG reali',()=>{
 assert.deepEqual(dimensions('assets/betwallet-180.png'),[180,180]);
 assert.deepEqual(dimensions('assets/betwallet-192.png'),[192,192]);
 assert.deepEqual(dimensions('assets/betwallet-512.png'),[512,512]);
 assert.match(html,/apple-touch-icon" sizes="180x180" href="assets\/betwallet-180.png/);
 const names=manifest.icons.map(x=>[x.src,x.sizes,x.type]);
 assert.deepEqual(names,[
  ['assets/betwallet-192.png','192x192','image/png'],
  ['assets/betwallet-512.png','512x512','image/png']
 ]);
});
test('Excel e script storici restano collegati senza modifiche',()=>{
 for(const src of ['data.js','beta/data-predictions-g13.js','beta/data-v14.js',
  'beta/data-predictions-g14.js','beta/wallet-excel-g13-final.js',
  'patch-v11.8.6.js','cloud-wallet/export-backup.js']){
  assert(html.includes('src="'+src+'?'),src+' non presente');
 }
});
