import assert from 'node:assert/strict';
import {independentSummary,partialScenario} from '../src/lib/content/adjustmentMechanisms.js';
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,`${x} != ${y}`);
const a=independentSummary(10,10,5,4);
near(a.student.se,2.024845673131659);near(a.welch.df,17.17253121452894);near(a.student.p,.008325124978541829);near(a.welch.p,.008641131730129425);
const b=independentSummary(5,40,10,2);
near(b.welch.se,4.483302354291979);near(b.welch.lo,-6.399081049244467);near(b.student.lo,2.5601932414811395);near(b.welch.p,.2511532138267768);
const c=independentSummary(40,5,10,2);
near(c.student.p,.19201179018940628);near(c.welch.p,.002258282029288118);
for(const n of [5,10,25,50])for(const s of [1,4,12]){const r=independentSummary(n,n,s,s);near(r.student.se,r.welch.se);near(r.student.df,r.welch.df);near(r.student.p,r.welch.p);}
for(let i=-90;i<=90;i++){const rho=i/100,r=partialScenario(rho);near(r.rxz,.7);near(r.ryz,.7);near(r.partial,rho);near(r.formula,rho);near(r.rxy,.49+.51*rho);near(r.rx.reduce((s,v,j)=>s+v*r.z[j],0),0);near(r.ry.reduce((s,v,j)=>s+v*r.z[j],0),0);}
near(partialScenario(.01/.51).rxy,.5);assert.throws(()=>partialScenario(1));assert.throws(()=>independentSummary(4,10,5,4));console.log('Welch and partial correlation mechanisms passed');
