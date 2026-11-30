import assert from 'node:assert/strict';
import fs from 'node:fs';
import {roc,atThreshold} from '../src/lib/game/roc.js';
import {decisionProjection,chooseThreshold,decisionObjective,wilson95} from '../src/lib/game/diagnosticDecision.js';
const data=JSON.parse(fs.readFileSync(new URL('../src/lib/game/wisconsin-roc.json',import.meta.url),'utf8'));
const r=roc(data.bins);
const fixtures=[['sensitivity',.1,10,13.61,191,75],['specificity',.1,10,14.99,162,14],['loss',.1,10,14.19,180,46],['loss',.01,10,17.01,117,1],['loss',.25,10,13.11,199,105],['loss',.1,1,17.01,117,1],['loss',.1,50,12.34,206,166]];
for(const [goal,p,c,threshold,tp,fp] of fixtures){
 const v=chooseThreshold(r.points,goal,p,c);
 assert.equal(v.point.threshold,threshold);assert.equal(v.point.tp,tp);assert.equal(v.point.fp,fp);assert.ok(v.ties.includes(v.index));
}
for(const p of [.01,.05,.1,.25,.5,.99])for(const c of [1,2,5,10,25,50,100]){
 for(const goal of ['sensitivity','specificity','loss']){
  const b=chooseThreshold(r.points,goal,p,c);
  for(const x of r.points){
   const q=decisionProjection(x,p,c);
   assert.ok(Math.abs(q.tp+q.fn-1000*p)<1e-9);
   assert.ok(Math.abs(q.tn+q.fp-1000*(1-p))<1e-9);
   assert.ok(Math.abs(q.loss-q.fp-c*q.fn)<1e-9);
   if(goal==='loss')assert.ok(b.projection.loss<=q.loss+1e-9);
   if(goal==='sensitivity'&&x.se>=.9)assert.ok(b.point.sp>=x.sp-1e-12);
   if(goal==='specificity'&&x.sp>=.95)assert.ok(b.point.se>=x.se-1e-12);
  }
  if(goal==='sensitivity')assert.ok(b.point.se>=.9);
  if(goal==='specificity')assert.ok(b.point.sp>=.95);
 }
}
for(const x of r.points){const a=wilson95(x.tp,r.P),b=wilson95(x.tn,r.N);assert.ok(a[0]>=0&&a[0]<=x.se+1e-12&&a[1]>=x.se-1e-12&&a[1]<=1);assert.ok(b[0]>=0&&b[0]<=x.sp+1e-12&&b[1]>=x.sp-1e-12&&b[1]<=1);}
assert.equal(decisionProjection(r.points[0],.1,10).ppv,null);assert.equal(decisionProjection(r.points.at(-1),.1,10).npv,null);
assert.equal(decisionObjective('bad'),'sensitivity');
assert.throws(()=>wilson95(3,2));assert.throws(()=>decisionProjection(r.points[0],.1,0));
console.log('Wisconsin threshold decision and scenario checks passed');

const thresholds=r.points.filter(p=>p.threshold!==null).map(p=>p.threshold);
for(const locale of ['en-US','fr-FR']){
 const exact=thresholds.map(v=>v.toLocaleString(locale,{minimumFractionDigits:3,maximumFractionDigits:3}));
 const rounded=thresholds.map(v=>v.toLocaleString(locale,{minimumFractionDigits:2,maximumFractionDigits:2}));
 assert.equal(new Set(exact).size,thresholds.length);
 assert.equal(new Set(rounded).size,451);
}
assert.equal(thresholds.length,456);
assert.equal(atThreshold(r,15).tp,161);
assert.equal(atThreshold(r,15).fp,13);
console.log('Exact cutoff labels and fixed reference matrix passed');
