import assert from 'node:assert/strict';
import fs from 'node:fs';
import {horizonSummary,survivalContrast,reviewProgress,reviewHorizon,validKMAnswer,validatedSurvivalSteps,reachableSurvivalStep,censoringSensitivity,normalizeSensitivityReviews,sensitivityReviewRows,sensitivityComparisonReady} from '../src/lib/game/survivalReview.js';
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

const correctAnswers=['censored','99.432','km','association'];
assert.equal(validKMAnswer('99,432',.99432),true);
assert.equal(validKMAnswer(' 99.432 ',.99432),true);
for(const value of ['','0x0','1e2','Infinity','-0.1',99.432,null])assert.equal(validKMAnswer(value,0),false);
assert.deepEqual(validatedSurvivalSteps([0,1,2,3,3,9],correctAnswers,'exclude',.99432),[0,1,2,3]);
assert.deepEqual(validatedSurvivalSteps([0,1,2,3],correctAnswers,'impute',.99432),[1,2,3]);
assert.deepEqual(validatedSurvivalSteps([0,1,2,3],correctAnswers,'exclude',.5),[0,2,3]);
assert.deepEqual(validatedSurvivalSteps(null,correctAnswers,'exclude',.99432),[]);
for(let mask=0;mask<16;mask++){
 const done=[0,1,2,3].filter(i=>mask&(1<<i));
 const first=[0,1,2].find(i=>!done.includes(i))??3;
 for(let step=0;step<4;step++){
  assert.equal(reachableSurvivalStep(done,step,false),Math.min(step,first));
  assert.equal(reachableSurvivalStep(done,step,true),step);
 }
}
assert.equal(reachableSurvivalStep([],9,true),0);
console.log('Guided survival restoration, invalidation and free navigation passed');

assert.equal(validKMAnswer('100.1',1),false);
assert.equal(validKMAnswer('100,0',1),true);
assert.equal(validKMAnswer('−0.01',0),false);


// Real aggregate data: positive empirical contrast at 180/365, unidentified sign at 730.
const expectedBounds=[[180,23.1951871657754,29.38948306595365,'positive'],[365,6.327985739750447,35.76203208556149,'positive'],[730,-6.907308377896615,33.26648841354724,'uncertain']];
for(const [day,lo,hi,expected] of expectedBounds){
 const r=censoringSensitivity(data.groups,day);
 assert.ok(Math.abs(100*r.contrast[0]-lo)<1e-10);assert.ok(Math.abs(100*r.contrast[1]-hi)<1e-10);
 assert.equal(r.expected,expected);
 assert.deepEqual(r.km,get(day).map(x=>x.s));
}
const entries=[{day:365,choice:'positive'},{day:730,choice:'positive'}];
assert.equal(sensitivityComparisonReady(data.groups,entries),false);
const corrected=[...entries,{day:730,choice:'uncertain'}];
assert.equal(sensitivityComparisonReady(data.groups,corrected),true);
assert.equal(sensitivityComparisonReady(data.groups,[{day:180,choice:'positive'},{day:365,choice:'positive'}]),false);
assert.equal(sensitivityComparisonReady(data.groups,[...corrected,{day:365,choice:'causal'}]),false);
assert.deepEqual(normalizeSensitivityReviews([null,{day:999,choice:'positive'},{day:'365',choice:'positive'},{day:180,choice:'wrong'},...corrected]),[{day:365,choice:'positive'},{day:730,choice:'uncertain'}]);
assert.deepEqual(sensitivityReviewRows(data.groups,corrected).map(x=>[x.day,x.correct]),[[365,true],[730,true]]);
assert.deepEqual(sensitivityReviewRows(data.groups,entries).map(x=>[x.day,x.correct]),[[365,true],[730,false]]);
assert.equal(sensitivityComparisonReady(data.groups,JSON.parse(JSON.stringify(corrected))),true);
assert.equal(sensitivityComparisonReady(data.groups,[]),false);
console.log('NCCTG sensitivity comparison: independent bounds, both scenarios, latest-choice invalidation and restoration passed');
