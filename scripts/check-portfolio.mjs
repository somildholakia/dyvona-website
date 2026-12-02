import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const demos=JSON.parse(readFileSync(new URL('../src/demos.json',import.meta.url),'utf8'));
const required=['Corporate website','Real estate','Restaurant','Healthcare','CRM software','Education LMS','Ecommerce'];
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
