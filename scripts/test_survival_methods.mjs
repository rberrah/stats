import assert from 'node:assert/strict';
import fs from 'node:fs';
import {logrankTrace,analysisWindow,piecewiseSurvival} from '../src/lib/game/survivalMethods.js';
import {logrank} from '../src/lib/game/survival.js';
const data=JSON.parse(fs.readFileSync(new URL('../src/lib/game/ncctg-aggregate.json',import.meta.url),'utf8'));
const [a,b]=data.groups.map(g=>g.counts);
const windows=['full','180','365','730'];
// Independent SciPy chi2.sf values, df=1, on each verified test statistic.
const scipyP={full:6.455515551136695e-5,'180':7.845364349492704e-5,'365':2.2340104346849215e-5,'730':8.386221361448148e-5};
for(const window of windows){
 const result=logrankTrace(a,b,window);
 const cutoff=window==='full'?Infinity:Number(window);
 const truncated=[a,b].map(g=>g.filter(r=>r[0]<=cutoff));
 // Restore the risk set at baseline by censoring the remaining participants at cutoff.
 for(let i=0;i<2;i++)if(window!=='full'){
  const total=[a,b][i].reduce((s,r)=>s+r[1]+r[2],0);
  const used=truncated[i].reduce((s,r)=>s+r[1]+r[2],0);
  const last=truncated[i].at(-1);
  if(last?.[0]===cutoff)truncated[i][truncated[i].length-1]=[last[0],last[1],last[2]+total-used];
  else truncated[i].push([cutoff,0,total-used]);
 }
 const ref=logrank(...truncated);
 assert.ok(Math.abs(result.chi2-ref.chi2)<1e-10);
 assert.ok(Math.abs(result.v-ref.v)<1e-10);
 assert.ok(Math.abs(result.oe-ref.oe)<1e-10);
 assert.ok(result.p>=0&&result.p<=1);
 assert.ok(Math.abs(result.p-scipyP[window])<1e-10);
 assert.ok(Math.abs(result.observed-result.expected-result.oe)<1e-10);
 for(const row of result.rows){
  assert.ok(row.day<=cutoff);assert.ok(row.e>=0&&row.e<=row.d1+row.d2);
  assert.ok(row.variance>=0);assert.ok(row.n1>=row.d1&&row.n2>=row.d2);
 }
}
assert.ok(Math.abs(logrankTrace(a,b,'full').chi2-15.964099471349034)<1e-10);
assert.notEqual(logrankTrace(a,b,'180').chi2,logrankTrace(a,b,'365').chi2);
for(const value of [null,180,'bad','731','constructor'])assert.equal(analysisWindow(value),'full');
for(const hr of [.5,1,1.8,3])for(let day=0;day<=730;day++){
 const p=piecewiseSurvival(day,hr,hr);
 assert.ok(Math.abs(p.s1-p.s0**hr)<1e-12);assert.equal(p.hr,hr);
}
assert.equal(logrankTrace([[1,0,1]],[[2,0,1]],'full').chi2,null);
assert.equal(logrankTrace([[1,0,1]],[[2,0,1]],'full').p,null);
assert.equal(analysisWindow('full'),'full');
assert.equal(piecewiseSurvival(179,2,.5).hr,2);
assert.equal(piecewiseSurvival(180,2,.5).hr,.5);
assert.ok(Math.abs(piecewiseSurvival(365,2,.5).H1-.905)<1e-12);
assert.throws(()=>piecewiseSurvival(-1,1,1));assert.throws(()=>piecewiseSurvival(1,0,1));
console.log('NCCTG log-rank risk-set and mechanistic PH checks passed');
