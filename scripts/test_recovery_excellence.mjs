import assert from 'node:assert/strict';
import {contingency} from '../src/lib/tools/contingency.js';
import {rCode,csvReport} from '../src/lib/tools/contingency-report.js';
import {effects} from '../src/lib/game/recovery.js';
// Independent SciPy 1.17.0 reference values, generated on 2026-11-29.
const result=contingency([482,1622,1110,3211]);
assert.ok(Math.abs(result.pearsonP-.015434480517966339)<2e-8);
assert.ok(Math.abs(result.fisherP-.016309027272509338)<1e-12);
assert.ok(Math.abs(result.rr-.8917899839002501)<1e-12);
assert.ok(Math.abs(result.rd-(-.027797527857144733))<1e-12);
for(const [z,includes,expected] of [[1.644853626951,false,[.8245862935185582,.9644707675060445]],[1.959963984540054,false,[.8123020329290411,.979056241576932]],[2.575829303549,true,[.7888189986820286,1.0082026126571375]]]){
 const r=effects(z);assert.equal(r.rrCI[0]<=1&&r.rrCI[1]>=1,includes);assert.equal(r.rr,result.rr);
 assert.ok(r.rrCI.every((x,i)=>Math.abs(x-expected[i])<1e-10));
}
for(const cells of [[482,1622,1110,3211],[1,9,8,2],[0,10,5,5],[5,5,0,10]])for(const method of ['pearson','fisher']){
 const r=contingency(cells),code=rCode(cells,method,r.zero),csv=csvReport(cells,r,method);
 assert.ok(code.includes(cells.join(', ')));
 assert.ok(code.includes(method==='pearson'?'correct=FALSE':'alternative="two.sided"'));
 assert.ok(code.includes('all(m > 0)'));
 assert.ok(csv.includes('p_'+method));
 assert.ok(csv.trim().split('\n').every(x=>x.split(',').length===4));
 assert.ok(csv.includes('RD,'+r.rd));
 assert.ok(r.rr===null?csv.includes('RR,,,'):csv.includes('RR,'+r.rr));
}
assert.throws(()=>rCode([1,2,3,4],'unsupported',false));
assert.throws(()=>rCode([0,2,3,4],'pearson',false));
assert.throws(()=>rCode([0,0,3,4],'pearson',true));
console.log('RECOVERY references, confidence-level contrast and aggregate exports passed');
