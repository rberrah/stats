import assert from 'node:assert/strict';
import fs from 'node:fs';
import {km,atDay,logrank} from '../src/lib/game/survival.js';
const d=JSON.parse(fs.readFileSync(new URL('../src/lib/game/ncctg-aggregate.json',import.meta.url),'utf8'));
const [a,b]=d.groups.map(g=>km(g.counts));
assert.equal(d.total,228);assert.equal(d.excluded,1);assert.equal(a.total,176);assert.equal(b.total,51);assert.equal(a.median,353);assert.equal(b.median,183);
assert.ok(Math.abs(atDay(a,365).s-.4710353061280746)<1e-12);assert.ok(Math.abs(atDay(b,365).s-.21021776018099544)<1e-12);
assert.ok(Math.abs(logrank(...d.groups.map(g=>g.counts)).chi2-15.964099471349034)<1e-10);
assert.equal(d.groups[0].counts.reduce((s,r)=>s+r[1],0),119);assert.equal(d.groups[1].counts.reduce((s,r)=>s+r[1],0),45);
for(const c of [a,b]) for(const p of c.points){assert.ok(p.risk>0&&p.remaining>=0);assert.ok(p.s<=p.before&&p.s>=0);assert.ok(p.lo<=p.s+1e-12&&p.hi>=p.s-1e-12);if(!p.d)assert.equal(p.s,p.before);}
const toy=km([[1,1,1],[2,1,0],[3,0,1]]);assert.equal(toy.points[0].s,.75);assert.equal(toy.points[1].s,.375);assert.equal(toy.points[2].s,.375);assert.equal(toy.median,2);assert.equal(logrank([[1,1,0]],[[1,1,0]]).chi2,null);
console.log('NCCTG aggregate KM and log-rank numerical checks passed');
