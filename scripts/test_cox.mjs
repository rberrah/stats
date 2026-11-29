import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../src/lib/game/ncctg-cox.json',import.meta.url),'utf8'));
// Independent statsmodels PHReg Breslow reference on 227 source observations, 164 deaths.
const refs=[[[1.99210938,1.41062029,2.81330120]],[[1.87843910,1.31494980,2.68339786],[1.12590559,.93572342,1.35474155]],[[1.99143797,1.41071970,2.81120705],[.59251603,.42676923,.82263485]],[[1.90607932,1.34163044,2.70800233],[1.12554428,.93649913,1.35275079],[.59221809,.42649504,.82233608]]];
const ll=[-737.8436842690159,-737.0428808400004,-732.7008163280384,-731.8945062062564];
const close=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol, a+' != '+b);
assert.equal(d.sourceBlob,'344a7483996f7b8c6e8bfa007b8283b3225ef65b');
assert.equal(d.models.length,4);
for(const [i,m] of d.models.entries()){
 assert.equal(m.n,227);assert.equal(m.events,164);assert.equal(m.coefficients.length,refs[i].length);close(m.logLik,ll[i]);close(m.AIC,-2*m.logLik+2*m.columns.length);
 for(const [j,c] of m.coefficients.entries()){close(c.hr,refs[i][j][0]);close(c.lo,refs[i][j][1]);close(c.hi,refs[i][j][2]);close(c.hr,Math.exp(c.beta));}
}
console.log('Frozen Cox results agree with independent PHReg reference');
