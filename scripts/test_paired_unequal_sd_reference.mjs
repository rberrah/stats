import assert from 'node:assert/strict';
import {pairedSE, transfer} from './paired-unequal-sd-reference.mjs';
for(let i=-100;i<=100;i++){const rho=i/100;assert.ok(Math.abs(pairedSE(25,12,8,rho)-Math.sqrt((208-192*rho)/25))<1e-12);}
for(const args of [[1,12,8,0],[25,-1,8,0],[25,12,8,2],[25,12,8,NaN]]) assert.throws(()=>pairedSE(...args),RangeError);
for(const locale of ['fr','en']){assert.equal(transfer[locale].choices.length,2);assert.equal(transfer[locale].feedback.length,2);}
