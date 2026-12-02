import assert from 'node:assert/strict';
import {healingA,healingB,pressureBefore,pressureAfter,doubledRanks,rankSum,signedRank} from '../src/lib/content/rankMechanisms.js';
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} != ${y}`);
const a=rankSum(healingA,healingB);near(a.ua,4);near(a.ra,25);near(a.p,24/924);near(a.total,924);
const b=rankSum([...healingA.slice(0,5),11],healingB);near(b.ua,3.5);near(b.p,16/924);assert.ok(b.ties);
const c=rankSum(healingA.map(v=>v+6),healingB);near(c.ua,19.5);near(c.p,.854978354978355);
const d=pressureAfter.map((v,i)=>v-pressureBefore[i]);const w=signedRank(d);near(w.wp,1);near(w.wm,27);near(w.p,.03125);near(w.n,7);
const wt=signedRank(d.map((v,i)=>i===3?16:v));near(wt.wp,6.5);near(wt.p,.234375);assert.ok(wt.ties);
const wz=signedRank(d.map((v,i)=>i===3?0:v));near(wz.n,6);near(wz.p,.03125);
assert.equal(signedRank(Array(8).fill(0)).p,null);
assert.deepEqual(doubledRanks([5,1,1,3]),[8,3,3,6]);
for(let shift=-3;shift<=8;shift++)for(let last=4;last<=18;last++){const aa=healingA.map((v,i)=>(i===5?last:v)+shift),r=rankSum(aa,healingB),rev=rankSum(healingB,aa);near(r.ua+r.ub,36);near(r.ra+r.rb,78);near(r.ua,rev.ub);near(r.p,rev.p);near(r.total,924);near(r.ua,aa.reduce((s,x)=>s+healingB.reduce((q,y)=>q+(x>y?1:x===y?.5:0),0),0));}
for(let d4=-16;d4<=16;d4++)for(let d7=-16;d7<=16;d7++){const ds=d.map((v,i)=>i===3?d4:i===6?d7:v),r=signedRank(ds),rev=signedRank(ds.map(v=>-v));near(r.wp+r.wm,r.n*(r.n+1)/2);near(r.wp,rev.wm);near(r.p,rev.p);near(r.total,2**r.n);}
console.log('Exact rank mechanisms passed');
