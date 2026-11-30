import assert from 'node:assert/strict';
import fs from 'node:fs';
import {horizonSummary,survivalContrast,reviewProgress,reviewHorizon} from '../src/lib/game/survivalReview.js';
const data=JSON.parse(fs.readFileSync(new URL('../src/lib/game/ncctg-aggregate.json',import.meta.url),'utf8'));
const get=day=>data.groups.map(g=>horizonSummary(g.counts,day));
const fixtures=[
 [0,[176,51],[176,51],[0,0],[0,0],[1,1]],
 [5,[176,51],[175,51],[1,0],[0,0],[.9943181818181818,1]],
 [180,[134,26],[134,25],[38,24],[4,2],[.7835555875017992,.5164079520697166]],
 [365,[56,9],[56,9],[82,38],[38,4],[.4710353061280746,.21021776018099544]],
 [730,[12,1],[12,1],[114,44],[50,6],[.1409875350428199,.03633393385844366]]
];
for(const [day,risk,remaining,deaths,censored,s] of fixtures){
 const a=get(day);
 for(let i=0;i<2;i++){
  assert.equal(a[i].risk,risk[i]);assert.equal(a[i].remaining,remaining[i]);assert.equal(a[i].deaths,deaths[i]);assert.equal(a[i].censored,censored[i]);assert.ok(Math.abs(a[i].s-s[i])<1e-12);
 }
}
for(let day=0;day<=730;day++)for(const g of get(day)){
 assert.equal(g.n,g.deaths+g.censored+g.remaining);assert.ok(g.risk>=g.remaining&&g.lo<=g.s&&g.s<=g.hi);assert.ok(g.s<=g.crude+1e-12);
}
assert.ok(Math.abs(survivalContrast(get(365)).differencePP-26.081754594707916)<1e-10);
const answers={estimand:'km',precision:'sparse',conclusion:'association'};
assert.equal(reviewProgress(answers,365,true),3);assert.equal(reviewProgress(answers,180,false),2);
assert.equal(reviewProgress({...answers,precision:'descriptive'},180,false),3);
assert.equal(survivalContrast(get(180)).smallRiskSet,false);assert.equal(survivalContrast(get(730)).smallRiskSet,true);
for(const value of [null,'','-1','731','4.5','NaN','1e2',{},365])assert.equal(reviewHorizon(value),null);
assert.equal(reviewHorizon('365'),365);assert.equal(reviewHorizon('0'),0);assert.equal(reviewHorizon('730'),730);
assert.throws(()=>horizonSummary(data.groups[0].counts,1023));
console.log('NCCTG horizon support and linked interpretation checks passed');
