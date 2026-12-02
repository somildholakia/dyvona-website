import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const demos=JSON.parse(readFileSync(new URL('../src/demos.json',import.meta.url),'utf8'));
const required=['Corporate website','Real estate','Restaurant','Healthcare','CRM software','Education LMS','Ecommerce','Event & ticket booking'];
assert.deepEqual(demos.map(x=>x.sector).sort(),required.sort(),'Every requested demo sector must appear exactly once');
const hosts=new Set();
const paths=new Set();
for(const demo of demos){
  assert.ok(demo.name?.trim() && demo.description?.trim(),'Each demo needs a name and a description');
  const url=new URL(demo.url);
  assert.equal(url.protocol,'https:');
  assert.ok(!hosts.has(url.hostname),'Demo hosts must be distinct');
  hosts.add(url.hostname);
  assert.match(demo.image,/^\/projects\/[a-z-]+\.jpg$/);
  assert.ok(!paths.has(demo.image),'Demo screenshots must be distinct');
  paths.add(demo.image);
  const jpg=readFileSync(new URL('../public'+demo.image,import.meta.url));
  assert.ok(jpg[0]===0xff && jpg[1]===0xd8 && jpg.length>20000 && jpg.length<250000,'Expected an optimized local screenshot');
}
console.log(`Portfolio check passed: ${demos.length} sectors, distinct HTTPS demos and local screenshots.`);

const {pricing,priceLabel,currencyOptions,fx}=await import('../src/pricing.mjs');
assert.equal(pricing.length,3);
assert.deepEqual(pricing.map(s=>s.levels[0][1]),[9999,19999,39999]);
assert.equal(pricing.flatMap(s=>s.levels).length,9);
assert.equal(priceLabel(9999,'INR'),'₹9,999');
assert.equal(priceLabel(9999,'USD'),'$108');
assert.equal(priceLabel(9999,'not-currency'),'₹9,999');
assert.equal(fx.date,'2026-12-01');
assert.deepEqual(Object.keys(currencyOptions),Object.keys(fx.rates));
console.log('Pricing check passed: original INR starts, nine tiers and seven display currencies.');

const immersive=demos.filter(x=>x.featureOrder).sort((a,b)=>a.featureOrder-b.featureOrder);
assert.deepEqual(immersive.map(x=>x.name),['Meridian Health Studio','Haven & Key','Night/Shift','Fieldnote Academy']);
assert.deepEqual(immersive.map(x=>x.featureOrder),[1,2,3,4]);
console.log('Portfolio curation passed: the four randomly selected 3D projects are in draw order.');

assert.equal(immersive.filter(x=>x.inline3d===true).length,4);
console.log('Opening-screen 3D metadata passed.');
