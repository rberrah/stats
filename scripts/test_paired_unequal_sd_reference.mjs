import assert from 'node:assert/strict';
import {pairedSE, transfer} from './paired-unequal-sd-reference.mjs';
for(let i=-100;i<=100;i++){const rho=i/100;assert.ok(Math.abs(pairedSE(25,12,8,rho)-Math.sqrt((208-192*rho)/25))<1e-12);}
for(const args of [[1,12,8,0],[25,-1,8,0],[25,12,8,2],[25,12,8,NaN]]) assert.throws(()=>pairedSE(...args),RangeError);
for(const locale of ['fr','en']){assert.equal(transfer[locale].choices.length,2);assert.equal(transfer[locale].feedback.length,2);}

import {pairedMoments} from '../src/lib/game/paired-precision.js';
for(let i=-100;i<=100;i++){const rho=i/100;assert.ok(Math.abs(pairedMoments(25,12,8,rho).paired-pairedSE(25,12,8,rho))<1e-12);}
assert.equal(pairedMoments(25,12,8,1).paired,0.8);
assert.equal(pairedMoments(25,4,4,1).paired,0);

// Regression for the published relative-error illustration (hypothetical 25 pairs).
for (const [rho, expected] of [[-0.5,-18.3503419072274],[0,0],[0.75,100]]) {
 const {paired,ignoring}=pairedMoments(25,4,4,rho);
 assert.ok(paired>0);
 assert.ok(Math.abs(100*(ignoring/paired-1)-expected)<1e-10);
}
