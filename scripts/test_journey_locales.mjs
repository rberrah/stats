import assert from 'node:assert/strict';
import fs from 'node:fs';
import {sampleSize} from '../src/lib/game/power.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const topics=JSON.parse(read('src/lib/content/bilingual-basics.json'));
assert.equal(topics.length,11);assert.equal(new Set(topics.map(t=>t.id)).size,11);
for(const topic of topics){assert.equal(topic.fr.length,6);assert.equal(topic.en.length,6);for(let i=0;i<6;i++)assert.ok(topic.fr[i].trim()&&topic.en[i].trim());}
for(const route of ['game','game/survival','game/cox','game/roc','game/power']){const source=read('src/routes/'+route+'/+page.svelte');assert.ok(source.includes('id="interpret-results"'));assert.ok(source.includes('t('));assert.ok(!source.includes('z(puissance)'));}
assert.throws(()=>sampleSize(.3,.23,'toString',.9,.05));assert.throws(()=>sampleSize(.3,.23,.05,'constructor',.05));
console.log('Journey locale structure, interpretation anchors and input guards passed');

const censoring = topics.find(t=>t.id==='survival');
const km = 9/10, inventedDeath = km*(8/9);
assert.ok(Math.abs(km-inventedDeath-.1)<1e-12);
for(const lang of ['fr','en']){
 const feedback=censoring.wrong[lang];
 assert.ok(/90\s*%/.test(feedback)&&/80\s*%/.test(feedback));
 assert.ok(feedback.includes('(9/10) × (8/9)'));
 assert.ok(feedback.includes(lang==='fr'?'analyse de sensibilité':'sensitivity analysis'));
}

const interaction = topics.find(t=>t.id==='multiple');
assert.ok(4/1>1.96 && 4/3<1.96);
assert.equal(4-4,0);
assert.ok(Math.abs(Math.sqrt(1**2+3**2)-3.16)<.005);
for(const lang of ['fr','en']){
 const feedback=interaction.wrong[lang];
 assert.ok(feedback.includes('√10') && feedback.includes('A − B'));
 assert.ok(feedback.includes('interaction'));
}

const welch = topics.find(t=>t.id==='tests');
assert.equal(Math.sqrt(4/10+36/10),2);
assert.equal(3/2,1.5);
for(const lang of ['fr','en']){
 const feedback=welch.wrong[lang];
 assert.ok(feedback.includes('√(4/10 + 36/10) = 2'));
 assert.ok(feedback.includes(lang==='fr'?'t = 1,5':'t = 1.5'));
 assert.ok(feedback.includes('Welch') && feedback.includes('covariance'));
}

const equivalence = topics.find(t=>t.id==='uncertainty');
assert.ok(Math.abs(.8-.74-.06)<1e-10);
assert.ok(Math.abs(1-.74-.26)<1e-10);
assert.ok(equivalence.wrong.fr.includes('0,06'));
assert.ok(equivalence.wrong.en.includes('0.06'));
assert.ok(equivalence.wrong.fr.includes('IC90'));
assert.ok(equivalence.wrong.en.includes('90% CI'));
// A null-containing interval can establish equivalence if entirely inside margins.
const inMargins=(lo,hi)=>lo>.8&&hi<1.25;
assert.ok(.90<1&&1<1.10&&inMargins(.90,1.10));
assert.ok(!inMargins(.74,1.13));
assert.ok(equivalence.fr[3].includes("n’exclut pas l’équivalence"));
assert.ok(equivalence.en[3].includes('does not rule out equivalence'));
assert.ok(equivalence.fr[5].includes('IC90 %')&&equivalence.fr[5].includes('TOST à 5 %'));
assert.ok(equivalence.en[5].includes('90% CI')&&equivalence.en[5].includes('TOST at 5%'));


const transfer = topics.find(t=>t.id==='censoring-transfer');
assert.equal(18/20,.9);
assert.equal(14/20,.7);
assert.ok(Math.abs(18/20-14/20-.2)<1e-12);
for(const lang of ['fr','en']){
 assert.equal(transfer[lang].length,6);
 assert.ok(transfer[lang][5].includes('14/20') && transfer[lang][5].includes('18/20'));
 assert.ok(transfer.wrong[lang].includes(lang==='fr'?'20 points':'20 percentage points'));
 assert.ok(transfer[lang][5].includes(lang==='fr'?'pas un intervalle de confiance':'not a confidence interval'));
}

// Power mission: wrong inflation versus correct recovery at the published design inputs.
const planned=sampleSize(.30,.23,.05,.90,.05);
assert.equal(planned.evaluable,834);
assert.equal(Math.ceil(planned.evaluable*1.05),876);
assert.equal(planned.recruited,878);
assert.ok(Math.abs(876*.95-832.2)<1e-9 && Math.abs(878*.95-834.1)<1e-9);
const powerPage=read('src/routes/game/power/+page.svelte');
for(const phrase of ['832,2','834,1','832.2','834.1'])assert.ok(powerPage.includes(phrase));

// Recruitment decision must reach the interpretation, survive reload and clear on reset.
for(const marker of ["recruitmentChoice=answer","recruitmentChoice=d.recruitmentChoice","n,step,done,recruitmentChoice","done.filter(v=>v<step)","recruitmentChoice='';transferChoice='';transferChecked=false;move(0)","power-recruitment-summary","Cible non atteinte","Target missed"]) assert.ok(powerPage.includes(marker),marker);

// Transfer: both distractors miss the target; exact inflation and bilingual report.
assert.equal(Math.ceil(planned.evaluable/.9),927);
for(const [n,expected] of [[834,750.6],[918,826.2],[927,834.3]]) assert.ok(Math.abs(n*.9-expected)<1e-9);
for(const marker of ["recruitmentChoice='';transferChoice='';transferChecked=false;move(0)","transferChoice=d.transferChoice","transferChecked=d.transferChecked===true","power-transfer-report","750,6","750.6","826,2","826.2","834,3","834.3","Validate transfer before concluding.","Transfert à valider avant de conclure."]) assert.ok(powerPage.includes(marker),marker);

// Execute the actual mission transition function, including recovery after each failed revision.
const verifySource=powerPage.match(/  function verify\(\).*$/m)[0];
const transition=new Function('step','answer','correct','done','recruitmentChoice','transferChoice','transferChecked','let checked=false;'+verifySource+'verify();return {done,recruitmentChoice,transferChoice,transferChecked};');
for(let i=0;i<4;i++){
 const failed=transition(i,i===2?'add':'wrong',false,[0,1,2,3],'inflate','927',true);
 assert.deepEqual(failed.done,[0,1,2,3].slice(0,i));
 assert.equal(failed.transferChoice,'');
 assert.equal(failed.transferChecked,false);
 const recovered=transition(i,i===2?'inflate':'correct',true,failed.done,failed.recruitmentChoice,'',false);
 assert.deepEqual(recovered.done,[0,1,2,3].slice(0,i+1));
}

// Paired transfer: covariance changes uncertainty in either direction.
const pairedTransfer = topics.find(t=>t.id==='pairing-transfer');
const pairedSE = rho=>Math.sqrt((32-32*rho)/25);
for(const [rho,expected] of [[-.5,'1.39'],[0,'1.13'],[.5,'0.80'],[.75,'0.57']]) assert.equal(pairedSE(rho).toFixed(2),expected);
assert.ok(pairedSE(-.5)>pairedSE(0)&&pairedSE(.75)<pairedSE(0));
for(const lang of ['fr','en']){
 assert.equal(pairedTransfer[lang].length,6);
 for(const value of ['1.39','1.13','0.80','0.57']) assert.ok(pairedTransfer[lang][5].includes(lang==='fr'?value.replace('.',','):value));
 assert.ok(pairedTransfer.wrong[lang].includes(lang==='fr'?'sous-estime':'underestimates'));
}
