import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {km,restrictedMeanSurvival} from '../src/lib/game/survival.js';
import {localizedExercisesForChapter} from '../src/lib/content/exercises.js';

const data=JSON.parse(readFileSync(new URL('../src/lib/game/ncctg-aggregate.json',import.meta.url),'utf8'));
// Independent rational arithmetic integration of the frozen event/censor counts,
// not data from a new clinical study. Absolute tolerance in days.
const refs=[
 [180,163.69763485062998,140.24552015250543],
 [365,280.9486310718076,205.25293934347243],
 [730,389.26244318585526,252.71154516507457]
];
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} vs ${b}`);
for(const [tau,...expected] of refs){
 const actual=data.groups.map(g=>restrictedMeanSurvival(km(g.counts),tau));
 actual.forEach((v,i)=>{near(v,expected[i]);assert.ok(v>=0&&v<=tau)});
 near(actual[0]-actual[1],expected[0]-expected[1]);
}
const toy=km([[2,1,0],[4,0,1]]);
near(restrictedMeanSurvival(toy,0),0);
near(restrictedMeanSurvival(toy,2),2);
near(restrictedMeanSurvival(toy,4),3);
near(restrictedMeanSurvival(km([[2,0,1],[4,0,1]]),4),4);
near(restrictedMeanSurvival(km([[2,2,0]]),2),2);
for(const tau of [-1,5,NaN,Infinity])assert.throws(()=>restrictedMeanSurvival(toy,tau),RangeError);
assert.throws(()=>restrictedMeanSurvival(km([]),1),RangeError);
const source=readFileSync(new URL('../src/lib/components/NCCTGInvestigation.svelte',import.meta.url),'utf8');
assert.match(source,/comparisonReady&&rmstReady&&reason\.trim\(\)/);
assert.match(source,/rmstChoice==='area'&&rmstChecked/);
assert.match(source,/rmstFirstConclusion=rmstFirstConclusion\|\|rmstConclusion/);
assert.match(source,/rmstValues=\$derived\(run\?curves\.map\(curve=>restrictedMeanSurvival\(curve,run\.day\)\)/);
console.log('NCCTG RMST: 9 reference estimates/contrasts, bounds, censor-only/event edge cases, fail-closed horizons and integration source contract passed.');

// Transfer: difference of the cumulative area contrasts isolates the later shared window.
const areaContrast=tau=>data.groups.map(g=>restrictedMeanSurvival(km(g.counts),tau)).reduce((a,b)=>a-b);
const interval=areaContrast(365)-areaContrast(180);
near(interval,52.243577030384196);
for(const lang of ['fr','en']){
 const exercises=localizedExercisesForChapter('g-8-survie-kaplan-meier',lang);
 assert.equal(exercises.length,2);
 assert.ok(Math.abs(exercises[0].answer-interval)<.02);
 assert.ok(Math.abs(exercises[1].answer-100*interval/185)<.02);
 assert.ok(exercises.every(e=>e.q&&e.explain&&e.indices.length===2));
}
console.log('NCCTG course transfer: both language exercise keys agree with the exact two-horizon integration.');
