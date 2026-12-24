import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/lib/components/RecoveryInvestigation.svelte',import.meta.url),'utf8');
assert.equal(16/100,.16);
assert.equal(16/(100-20),.20);
assert.equal((16+20)/100,.36);
assert.ok(Math.abs((.20-.16)*100-4)<1e-9);
assert.ok(Math.abs((.36-.20)*100-16)<1e-9);
for(const phrase of ['Retry with 80','Réessayez avec 80','Censoring does not mean death','Une censure ne signifie pas un décès','censorRevealed=false','disabled={!censorChoice}']) assert.ok(source.includes(phrase),phrase);
console.log('RECOVERY censoring transfer: numeric and source checks passed');

for(const phrase of ["const snapshot={informativeChoice,informativeChecked,censorChoice,censorRevealed,stage","['crude','km','death'].includes(d.censorChoice)","Boolean(censorChoice&&d.censorRevealed===true)","judgment,censorChoice,censorRevealed,informativeChoice,informativeChecked])","Simulated transfer (independent of RECOVERY)","Transfert simulé (indépendant de RECOVERY)","16%, denominator error","36%, censoring counted as death","Kaplan–Meier 20%, independent censoring assumed","censorRevealed=false;informativeChoice='';informativeChecked=false;invalidate()"]) assert.ok(source.includes(phrase),phrase);

assert.ok(source.includes("&&censorRevealed&&censorChoice==='km'"));
assert.ok(source.indexOf('data-testid="rec-censoring-decision"')>source.indexOf('id="rec-panel-2"'));
assert.ok(source.indexOf('data-testid="rec-censoring-decision"')<source.indexOf('data-testid="rec-freeze"'));
for(const phrase of ['correctly resolved censoring transfer','transfert sur la censure correctement résolu','observed risk set','ensemble à risque observé']) assert.ok(source.includes(phrase),phrase);

for(const phrase of ["informativeChecked&&informativeChoice==='bounds'","rec-informative-transfer","not a confidence interval","ne sont pas un intervalle de confiance","lower bound","borne basse","informativeChoice,informativeChecked","compatible risk 16–36%"]) assert.ok(source.includes(phrase),phrase);
