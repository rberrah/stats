import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('../src/lib/content/bilingual-basics.json',import.meta.url),'utf8'));
import {pairedPrecision} from '../src/lib/game/paired-precision.js';
const se=r=>pairedPrecision(r).paired;
assert.equal(se(.75).toFixed(2),'0.57');
assert.equal(se(0).toFixed(2),'1.13');
assert.equal(se(-.5).toFixed(2),'1.39');
const d=rows.find(x=>x.id==='design'), t=rows.find(x=>x.id==='pairing-transfer');
for(const [l,v] of [['fr',['0,57','1,13','1,39']],['en',['0.57','1.13','1.39']]]){
 assert.ok(d.wrong[l].includes(v[0]) && d.wrong[l].includes(v[1]));
 assert.equal(t[l].length,6);
 assert.ok(t[l][5].includes(v[2]) && t.wrong[l]);
}
console.log('Paired transfer PASS');

for(const [rho,v,cov] of [[-.5,48,-8],[0,32,0],[.75,8,12]]){
 const row=pairedPrecision(rho);assert.equal(row.variance,v);assert.equal(row.covariance,cov);
 assert.ok(Math.abs(row.ignoring-Math.sqrt(32/25))<1e-12);
 assert.ok(Math.abs(row.paired-Math.sqrt(v/25))<1e-12);
}
assert.equal(pairedPrecision(1).paired,0);
assert.equal(pairedPrecision(-1).paired,1.6);
assert.throws(()=>pairedPrecision(1.01),RangeError);assert.throws(()=>pairedPrecision(NaN),RangeError);
console.log('Paired precision visual arithmetic and bounds PASS');
