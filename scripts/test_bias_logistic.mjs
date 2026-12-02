import assert from 'node:assert/strict';
import {oddsTransform,contrast,confoundingScenario,logisticScenario} from '../src/lib/content/biasLogistic.js';
const near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<tol,`${x} != ${y}`);
const a=confoundingScenario(.75,.125);near(a.crude1,.02);near(a.crude0,.005);near(a.crude.rr,4);near(a.standard,.0125);near(a.adjusted.rr,1);
for(let i=2;i<=38;i++)for(let j=2;j<=38;j++){const r=confoundingScenario(i/40,j/40);near(r.adjusted.rr,1);near(r.adjusted.rd,0);near(r.standard,(r.crude0+r.crude1)/2);near(r.crude.rr*confoundingScenario(j/40,i/40).crude.rr,1);}
near(oddsTransform(.4,Math.log(2.25)),.6);near(contrast(.4,.6).rr,1.5);
for(const low of [.01,.05,.2,.6,.9])for(const high of [.01,.05,.2,.6,.9])for(const b of [-2,-.59,0,.59,2]){const r=logisticScenario(low,high,b);near(r.low.or,Math.exp(b));near(r.high.or,Math.exp(b));near(r.p1,(r.low1+r.high1)/2);assert.ok(Math.abs(Math.log(r.marginal.or))<=Math.abs(b)+1e-10);if(low===high||b===0)near(r.marginal.or,Math.exp(b));}
console.log('Bias and logistic mechanisms passed');
