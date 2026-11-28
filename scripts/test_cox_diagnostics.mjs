import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=n=>JSON.parse(fs.readFileSync(new URL('../src/lib/game/'+n,import.meta.url),'utf8'));
const d=read('ncctg-cox-diagnostics.json'),c=read('ncctg-cox.json');
assert.equal(d.sourceBlob,c.sourceBlob);assert.equal(d.models.length,c.models.length);
for(const [i,m] of d.models.entries()){assert.deepEqual(m.columns,c.models[i].columns);assert.equal(m.global.df,m.columns.length);assert.equal(m.individual.length,m.columns.length);for(const q of [m.global,...m.individual]){assert.ok(q.chi2>=0&&q.p>=0&&q.p<=1);}assert.equal(Boolean(m.quadratic),m.columns.includes(1));if(m.quadratic){assert.ok(Math.abs(m.quadratic.lr-2*(m.quadratic.ll-c.models[i].logLik))<1e-8);}}
assert.ok(Math.abs(d.models[3].global.p-.06958711710636928)<1e-12);assert.ok(Math.abs(d.models[3].quadratic.p-.6334232766685135)<1e-12);
console.log('Frozen Cox diagnostics consistency checks passed');
