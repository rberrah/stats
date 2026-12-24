import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/lib/components/WisconsinInvestigation.svelte',import.meta.url),'utf8');
for(const fragment of ['décrit le classement sur 569 cas','describes ranking in 569 cases','decisionProjection(p,.01,run.cost).ppv','cohorte indépendante','independent cohort']) assert.ok(s.includes(fragment),fragment);

for(const fragment of ["transferChecked&&transfer==='ranking'","transferChecked=d.transferChecked===true","judgment,checked,frozen,transfer,transferChecked","name=\"wi-transfer\"","Conditional ranking is unchanged","Transfer: unchanged AUC","transfer='';transferChecked=false"]) assert.ok(s.includes(fragment),fragment);
const ppv=(se,sp,p)=>se*p/(se*p+(1-sp)*(1-p));
assert.ok(Math.abs(ppv(.9,.9,.01)-1/12)<1e-12);
assert.ok(ppv(.9,.9,.01)<ppv(.9,.9,.1));

for(const fragment of ["if(!firstTransfer)firstTransfer=transfer","transferChecked,firstTransfer}","firstTransfer=['ranking','equal','auc'].includes(d.firstTransfer)","Premier choix de transfert","First transfer choice","transferChecked=false;firstTransfer=''"]) assert.ok(s.includes(fragment),fragment);
let first=''; for(const choice of ['equal','auc','ranking']) if(!first) first=choice; assert.equal(first,'equal');

for(const fragment of ["les faux positifs pèsent davantage","false positives carry more weight","la ROC compare les distributions conditionnelles","ROC compares conditional distributions","pct(projected.ppv)+' → '+pct(decisionProjection(p,.01,run.cost).ppv)"]) assert.ok(s.includes(fragment),fragment);
assert.ok(Math.abs(ppv(.9,.9,.1)-.5)<1e-12);
