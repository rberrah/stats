import assert from 'node:assert/strict';
import fs from 'node:fs';
import {logrankTrace} from '../src/lib/game/survivalMethods.js';
import {coxEvent,coxAt,fitBinaryCox} from '../src/lib/game/coxTeaching.js';
const data=JSON.parse(fs.readFileSync(new URL('../src/lib/game/ncctg-aggregate.json',import.meta.url),'utf8'));
const frozen=JSON.parse(fs.readFileSync(new URL('../src/lib/game/ncctg-cox.json',import.meta.url),'utf8')).models[0];
const trace=logrankTrace(data.groups[0].counts,data.groups[1].counts,'full'),rows=trace.rows;
const fit=fitBinaryCox(rows),nullFit=coxAt(rows,0);
assert.ok(fit);
assert.ok(Math.abs(fit.beta-frozen.coefficients[0].beta)<1e-9);
assert.ok(Math.abs(fit.hr-frozen.coefficients[0].hr)<1e-8);
assert.ok(Math.abs(fit.se-frozen.coefficients[0].se)<1e-9);
assert.ok(Math.abs(fit.lo-frozen.coefficients[0].lo)<1e-8);
assert.ok(Math.abs(fit.hi-frozen.coefficients[0].hi)<1e-8);
assert.ok(Math.abs(fit.logLik-frozen.logLik)<1e-9);
assert.ok(Math.abs(nullFit.logLik-frozen.nullLogLik)<1e-9);
assert.ok(Math.abs(nullFit.score+trace.oe)<1e-10);
assert.ok(Math.abs(fit.score)<1e-9);
assert.ok(nullFit.information>trace.v);
assert.equal(rows.reduce((s,r)=>s+r.d1+r.d2,0),164);
const first=coxEvent(rows[0],Math.log(2));
assert.ok(Math.abs(first.p-102/278)<1e-15);
assert.ok(Math.abs(first.expected-102/278)<1e-15);
assert.ok(Math.abs(first.logLik+Math.log(278))<1e-12);
assert.ok(Math.abs(first.score+102/278)<1e-15);
for(let i=0;i<=350;i++){
 const beta=-1.5+i/100,at=coxAt(rows,beta),h=1e-4;
 const plus=coxAt(rows,beta+h),minus=coxAt(rows,beta-h);
 assert.ok(Math.abs((plus.logLik-minus.logLik)/(2*h)-at.score)<1e-6);
 assert.ok(Math.abs((minus.score-plus.score)/(2*h)-at.information)<1e-6);
 assert.ok(at.logLik<=fit.logLik+1e-9);
 assert.ok(at.information>0);
 for(const row of rows){
  const e=coxEvent(row,beta);
  assert.ok(e.p>=0&&e.p<=1);
  assert.ok(e.expected>=0&&e.expected<=row.d1+row.d2);
  assert.ok(e.information>=0);
 }
}
assert.equal(fitBinaryCox([]),null);
assert.equal(fitBinaryCox([{day:1,n1:2,n2:0,d1:1,d2:0}]),null);
assert.equal(fitBinaryCox([{day:1,n1:2,n2:2,d1:0,d2:2}]),null);
assert.throws(()=>coxEvent({day:1,n1:1,n2:1,d1:2,d2:0},0));
assert.throws(()=>coxAt(rows,NaN));
console.log('Binary Cox partial likelihood teaching checks passed');
