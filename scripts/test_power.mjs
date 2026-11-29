import assert from 'node:assert/strict';
import {sampleSize,achievedPower} from '../src/lib/game/power.js';
// Independent SciPy norm.isf/ppf/cdf calculation, fixed input reference.
const cases=[[0.3,0.23,0.05,0.9,0.05,834,1756],[0.3,0.23,0.05,0.8,0.05,623,1312],[0.3,0.25,0.05,0.9,0.05,1674,3526],[0.3,0.2,0.05,0.9,0.05,392,826]];
for(const [a,b,c,d,e,n,N] of cases){const r=sampleSize(a,b,c,d,e);assert.equal(r.evaluable,n);assert.equal(r.total,N);assert.ok(Math.abs(achievedPower(a,b,n,c)-d)<.002);}
assert.ok(Math.abs(achievedPower(.3,.23,319)-.5173097305863452)<2e-7);
assert.ok(Math.abs(achievedPower(.3,.23,836)-.9009328680184108)<2e-7);
assert.ok(Math.abs(achievedPower(.3,.23,880)-.9148738886113822)<2e-7);
for(const alpha of [.01,.05,.1])for(const p of [.2,.3,.5,.7])for(const delta of [.03,.05,.1]){
 const q=p-delta,a=sampleSize(p,q,alpha,.8,0),b=sampleSize(p,q,alpha,.9,0),c=sampleSize(p,q,alpha,.95,.1);
 assert.ok(a.evaluable<=b.evaluable&&b.evaluable<=c.evaluable);assert.ok(c.recruited>=c.evaluable);assert.ok(Math.abs(achievedPower(p,p,500,alpha)-alpha)<2e-7);assert.ok(achievedPower(p,q,800,alpha)>=achievedPower(p,q,400,alpha));assert.equal(sampleSize(q,p,alpha,.9,0).evaluable,b.evaluable);
}
assert.throws(()=>sampleSize(.3,.3));assert.throws(()=>sampleSize(0,.3));assert.throws(()=>sampleSize(.3,.23,.03));assert.throws(()=>sampleSize(.3,.23,.05,.9,1));assert.throws(()=>achievedPower(.3,.23,0));
console.log('Power/sample size reference and monotonicity checks passed');
