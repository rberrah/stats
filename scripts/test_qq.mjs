import assert from 'node:assert/strict';
import {qqData} from '../src/lib/content/qq.js';
for(const shape of ['normal','skew','tails','outlier'])for(const mu of [-3,0,3])for(const sigma of [.5,1,2.5]){
  const d=qqData(shape,mu,sigma), b=qqData(shape);
  assert.equal(d.points.length,25);assert.ok(d.sd>0);
  assert.ok(Math.abs(d.mean-mu-sigma*b.mean)<1e-10);
  assert.ok(Math.abs(d.sd-sigma*b.sd)<1e-10);
  d.points.forEach((p,i)=>{assert.ok(Number.isFinite(p.y));assert.equal(p.x,b.points[i].x);assert.ok(Math.abs(p.y-mu-sigma*b.points[i].y)<1e-10);if(i)assert.ok(p.y>=d.points[i-1].y);});
}
assert.ok(Math.abs(qqData('normal').points[0].x+2.05374891)<1e-8);
console.log('Q-Q numerical checks passed');
