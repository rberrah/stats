import assert from 'node:assert/strict';
import { effects,recovery,published } from '../src/lib/game/recovery.js';
const e=effects();
assert.equal(recovery.treated+recovery.control,1592);
assert.equal(recovery.nt+recovery.nc,6425);
assert.ok(Math.abs(e.p-482/2104)<1e-12);
assert.ok(Math.abs(e.q-1110/4321)<1e-12);
assert.ok(e.rr>.89&&e.rr<.90);
assert.ok(e.rd<-.027&&e.rd>-.029);
assert.ok(e.rrCI[0]<e.rr&&e.rrCI[1]<1);
assert.ok(e.chi2>3.84);
assert.ok(e.expected.every(n=>n>5));
assert.equal(e.nnt,36);
assert.equal(effects(1.645).rr,effects(2.576).rr);
assert.ok(effects(1.645).rrCI[0]>effects(2.576).rrCI[0]);
assert.ok(effects(1.645).rrCI[1]<effects(2.576).rrCI[1]);
assert.equal(published[0].estimate,.83);
assert.ok(published[3].lo<1&&published[3].hi>1);
console.log('RECOVERY numerical checks passed',e);
import {localizedExercisesForChapter} from '../src/lib/content/exercises.js';
const arr=-e.rd,arrCI=[-e.rdCI[1],-e.rdCI[0]],nntCI=[1/arrCI[1],1/arrCI[0]];
assert.ok(Math.abs(1/arr-35.9744220831)<1e-8);
assert.ok(Math.abs(nntCI[0]-20.0071592901)<1e-8);
assert.ok(Math.abs(nntCI[1]-178.1595131246)<1e-8);
assert.ok(nntCI[0]<1/arr&&nntCI[1]>1/arr&&nntCI[1]-1/arr>1/arr-nntCI[0]);
for(const lang of ['fr','en']){
 const ex=localizedExercisesForChapter('g-2-risque-relatif-odds-ratio',lang);
 assert.equal(ex.length,2);
 for(let i=0;i<2;i++){assert.ok(Math.abs(ex[i].answer-nntCI[i])<ex[i].answer*ex[i].tol);assert.ok(ex[i].q.includes('RECOVERY')||i===1);assert.ok(ex[i].indices.length&&ex[i].explain.length);}
}
console.log('RECOVERY NNT transformed bounds and FR/EN exercises passed');
