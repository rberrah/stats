import assert from 'node:assert/strict';
import {hospitalTable,pilotFisher,recoveryCounts} from '../src/lib/content/binaryLessons.js';
import {effects,benefitThreshold} from '../src/lib/game/recovery.js';
import {contingency} from '../src/lib/tools/contingency.js';
const h=hospitalTable([20,30,40]);
assert.ok(Math.abs(h.chi2-7.843137254901961)<1e-12);
assert.ok(Math.abs(h.p-.019809995856158443)<1e-12);
assert.equal(hospitalTable([30,30,30]).chi2,0);
assert.equal(hospitalTable([0,0,0]),null);
assert.equal(hospitalTable([200,200,200]),null);
for(let a=1;a<=6;a++)for(const alternative of ['two','greater','less']){
 const f=pilotFisher(a,alternative);
 assert.ok(Math.abs(f.tables.reduce((s,t)=>s+t.probability,0)-1)<1e-12);
 for(const t of f.tables){assert.equal(t.cells[0]+t.cells[1],6);assert.equal(t.cells[0]+t.cells[2],7);assert.ok(t.cells.every(x=>x>=0));}
 if(alternative==='two')assert.ok(Math.abs(f.p-contingency(f.tables.find(t=>t.observed).cells).fisherP)<1e-12);
}
assert.ok(Math.abs(pilotFisher(5,'two').p-8/33)<1e-12);
assert.ok(Math.abs(pilotFisher(5,'greater').p-4/33)<1e-12);
const base=contingency([60,140,36,164]),large=contingency([300,700,180,820]);
assert.equal(base.rd,large.rd);assert.ok(large.pearsonP<base.pearsonP);
assert.ok(Math.abs(contingency(recoveryCounts).pearsonP-.015434480517966339)<2e-8);
console.log('Binary lesson teaching scenarios passed');

const effect95=effects();
const b=benefitThreshold(effect95,3);
assert.ok(Math.abs(b.benefit-2.7797527857144733)<1e-10);
assert.ok(b.lo<b.thresholdPP&&b.hi>b.thresholdPP);
assert.equal(b.decision,'uncertain');
assert.equal(benefitThreshold({rd:-.04,rdCI:[-.05,-.03 ]},0.5).decision,'supports');
assert.equal(benefitThreshold({rd:-.02,rdCI:[-.03,-.01 ]},6).decision,'below');

assert.equal(benefitThreshold(effect95,0.5).decision,'supports');
assert.equal(benefitThreshold(effect95,6).decision,'below');
