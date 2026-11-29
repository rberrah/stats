import assert from 'node:assert/strict';
import fs from 'node:fs';
import {roc,atThreshold,predictive} from '../src/lib/game/roc.js';
const d=JSON.parse(fs.readFileSync(new URL('../src/lib/game/wisconsin-roc.json',import.meta.url),'utf8'));
const r=roc(d.bins),p=atThreshold(r,15);
assert.equal(r.P,212);assert.equal(r.N,357);assert.ok(Math.abs(r.auc-.9375165160403784)<1e-12);
assert.deepEqual([p.tp,p.fp,p.tn,p.fn],[161,13,344,51]);
let prev=r.points[0];for(const point of r.points){assert.equal(point.tp+point.fn,212);assert.equal(point.fp+point.tn,357);assert.ok(point.se>=prev.se&&point.fpr>=prev.fpr);const q=predictive(point,.1);assert.ok(Math.abs(q.tp+q.fp+q.tn+q.fn-1)<1e-12);prev=point;}
assert.ok(predictive(p,.1).ppv<predictive(p,.5).ppv);assert.ok(predictive(p,.1).npv>predictive(p,.5).npv);
assert.equal(predictive(r.points[0],.1).ppv,null);assert.equal(predictive(r.points.at(-1),.1).npv,null);
assert.throws(()=>roc([[1,0,2]]));assert.throws(()=>predictive(p,0));assert.throws(()=>roc([[1,1,1],[1,1,1]]));
assert.equal(roc([[1,1,1]]).auc,.5);
console.log('Wisconsin ROC matches independent sklearn reference');
