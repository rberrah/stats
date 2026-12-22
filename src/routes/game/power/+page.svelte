<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {language} from '$lib/preferences.js';
  import {sampleSize,achievedPower} from '$lib/game/power.js';
  import {onMount} from 'svelte';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=0)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const reference=sampleSize(.30,.23,.05,.90,.05);
  let control=$state(30),delta=$state(7),alpha=$state(.05),power=$state(.9),loss=$state(5),n=$state(836),step=$state(0),answer=$state(''),guess=$state(''),checked=$state(false),hint=$state(false),done=$state([]),ready=$state(false);
  let p1=$derived((control-delta)/100);
  let size=$derived(sampleSize(control/100,p1,alpha,power,loss/100));
  let actual=$derived(achievedPower(control/100,p1,n,alpha));
  let correct=$derived(step===0?answer==='power':step===1?String(guess).trim()!==''&&Number(guess)===reference.evaluable:step===2?answer==='inflate':answer==='safety');
  let recruitmentChoice=$state('');
  let transferChoice=$state(''), transferChecked=$state(false);
  const transferTarget=Math.ceil(reference.evaluable/.9);
  let recruited=$derived(recruitmentChoice==='add'?Math.ceil(reference.evaluable*1.05):recruitmentChoice==='inflate'?Math.ceil(reference.evaluable/.95):0);
  function move(i){step=i;answer='';guess='';checked=false;hint=false;}
  function verify(){checked=true;if(step===2&&['add','inflate'].includes(answer)){recruitmentChoice=answer;if(!correct){done=done.filter(v=>v!==2&&v!==3);transferChoice='';transferChecked=false;}}if(correct&&!done.includes(step))done=[...done,step];}
  function defaults(){control=30;delta=7;alpha=.05;power=.9;loss=5;n=836;}
  function reset(){defaults();done=[];recruitmentChoice='';transferChoice='';transferChecked=false;move(0);}
  const valid=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem('stats-power-v1')||'null');if(d){if(valid(d.control,20,60))control=d.control;if(valid(d.delta,2,15))delta=d.delta;if([.01,.05,.1].includes(d.alpha))alpha=d.alpha;if([.8,.9,.95].includes(d.power))power=d.power;if(valid(d.loss,0,25))loss=d.loss;if(valid(d.n,50,2500))n=d.n;if(valid(d.step,0,3))step=d.step;if(['add','inflate'].includes(d.recruitmentChoice))recruitmentChoice=d.recruitmentChoice;done=Array.isArray(d.done)?[...new Set(d.done.filter(v=>valid(v,0,3)))]:[];if(recruitmentChoice==='inflate'&&done.length===4&&['834','918','927'].includes(d.transferChoice)){transferChoice=d.transferChoice;transferChecked=d.transferChecked===true;}}}catch{}ready=true;});
  $effect(()=>{const snapshot={control,delta,alpha,power,loss,n,step,done,recruitmentChoice,transferChoice,transferChecked};if(ready)try{localStorage.setItem('stats-power-v1',JSON.stringify(snapshot))}catch{}});
  const chartX=v=>48+(v-50)/2450*370,chartY=v=>180-v*150;
  let curve=$derived(Array.from({length:50},(_,i)=>50+50*i).map((v,i)=>(i?'L':'M')+chartX(v)+' '+chartY(achievedPower(control/100,p1,v,alpha))).join(' '));
</script>
<svelte:head><title>Stats Game · {t('Puissance et effectif','Power and sample size')}</title></svelte:head>
<p><a href={base+'/game/?lang='+$language}>{t('Retour aux parcours','Back to journeys')}</a></p>
<h1>{t('Dimensionner un essai clinique','Plan the size of a clinical trial')}</h1>
<p>{t('Mission : construire un calcul d’effectif avant de connaître les résultats. Étude de Phelps et al. sur le myo-inositol chez les grands prématurés. Le critère principal associe décès ou rétinopathie du prématuré de type 1.','Mission: calculate sample size before knowing the results. Phelps et al. studied myo-inositol in extremely preterm infants. The primary endpoint combines death or type 1 retinopathy of prematurity.')}</p>
<p><a href="https://pubmed.ncbi.nlm.nih.gov/30357297/">Phelps et al., JAMA 2018;320:1649–1658</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6233812/">{t('Méthodes publiées','Published methods')}</a></p>
<section class="card"><h2>{t('Données de conception publiées','Published design inputs')}</h2>
<p>{t('Risque contrôle 30 %, réduction absolue cible de 7 points, alpha bilatéral 5 %, puissance 90 %. Les auteurs calculent 836 évaluables par groupe par Mantel-Haenszel et prévoient 1 760 inclusions avec pertes de suivi (3–5 %) et analyse intermédiaire.','Control risk 30%, target absolute reduction 7 percentage points, two-sided alpha 5%, power 90%. The authors calculated 836 evaluable per group using Mantel–Haenszel and planned 1,760 enrollments with 3–5% follow-up loss and an interim analysis.')}</p>
<p>{t('Notre modèle simplifié : groupes indépendants équilibrés, test fixe à deux proportions, approximation normale sans correction de continuité, sans stratification ni arrêt séquentiel. Les hypothèses ne sont pas des données individuelles.','Our simplified model: balanced independent groups, fixed two-proportion test, normal approximation without continuity correction, no stratification or sequential stopping. The assumptions are not individual patient data.')}</p></section>
<section class="card">
<div class="actions"><strong>{t('Missions validées','Completed missions')} : {done.length}/4</strong><progress max="4" value={done.length} aria-label={t('Progression','Progress')}></progress><button class="btn btn-outline" onclick={reset}>{t('Recommencer','Reset')}</button></div>
<div class="actions">{#each [t('Protocole','Design'),t('Calculer','Calculate'),t('Majorer','Inflate'),t('Interpréter','Interpret')] as name,i}<button class="btn btn-outline" aria-current={step===i?'step':undefined} onclick={()=>move(i)}>{i+1}. {name}</button>{/each}</div>
{#if step===0}
<h2>{t('Définir la puissance','Define power')}</h2><fieldset><legend>{t('Que signifie une puissance de 90 % ?','What does 90% power mean?')}</legend>
<label><input type="radio" name="mission" value="power" bind:group={answer} onchange={()=>checked=false}/> {t('Probabilité de rejeter H₀ si l’effet cible et les hypothèses sont vrais.','Probability of rejecting H₀ if the target effect and assumptions are true.')}</label>
<label><input type="radio" name="mission" value="true" bind:group={answer} onchange={()=>checked=false}/> {t('Probabilité que le traitement fonctionne.','Probability that the treatment works.')}</label></fieldset>
{:else if step===1}
<h2>{t('Calculer l’effectif par groupe','Calculate group size')}</h2><p>{t('Avec les hypothèses du protocole (30 % vs 23 %, alpha 5 %, puissance 90 %), calculez le nombre évaluable par groupe avec la formule simplifiée affichée dans l’explorateur. Arrondissez au supérieur.','Using protocol assumptions (30% vs 23%, alpha 5%, power 90%), calculate the evaluable count per group with the simplified formula in the explorer. Round up.')}</p>
<label>{t('Effectif évaluable par groupe','Evaluable group size')} <input inputmode="numeric" bind:value={guess} oninput={()=>checked=false}/></label>
{:else if step===2}
<h2>{t('Anticiper les pertes de suivi','Allow for follow-up loss')}</h2><fieldset><legend>{t('Comment majorer un effectif évaluable pour 5 % de pertes ?','How should an evaluable count be inflated for 5% loss?')}</legend>
<label><input type="radio" name="mission" value="add" bind:group={answer} onchange={()=>checked=false}/> {t('Multiplier par 1,05.','Multiply by 1.05.')}</label>
<label><input type="radio" name="mission" value="inflate" bind:group={answer} onchange={()=>checked=false}/> {t('Diviser par 0,95, puis arrondir au supérieur.','Divide by 0.95, then round up.')}</label></fieldset>
{:else}
<h2>{t('Interpréter un arrêt prématuré','Interpret early termination')}</h2>
{#if recruited}<p data-testid="power-recruitment-summary">{t('Votre plan simplifié :','Your simplified plan:')} {fmt(recruited*2)} {t('inclusions au total ;','total enrollments;')} {fmt(recruited*.95,1)} {t('évaluables attendus par groupe.','expected evaluable per group.')} {recruited*.95>=reference.evaluable?t('Cible atteinte en espérance.','Target met in expectation.'):t('Cible non atteinte : révisez la mission 3.','Target missed: revisit mission 3.')}</p>{:else}<p>{t('Validez un choix de recrutement en mission 3 pour comparer votre plan.','Check a recruitment choice in mission 3 to compare your plan.')}</p>{/if}<p>{t('L’essai a randomisé 638 enfants ; il a été arrêté après observation d’une mortalité supérieure dans le groupe myo-inositol. Le signal de sécurité ne doit pas être ignoré sous prétexte que l’effectif d’efficacité prévu n’a pas été atteint.','The trial randomized 638 infants and stopped after higher mortality was observed in the myo-inositol arm. The safety signal must not be dismissed because the planned efficacy sample size was not reached.')}</p>
<fieldset><legend>{t('Quelle conclusion est justifiée ?','Which conclusion is justified?')}</legend>
<label><input type="radio" name="mission" value="safety" bind:group={answer} onchange={()=>checked=false}/> {t('Interpréter les estimations, IC, règles d’arrêt et signal de sécurité ; ne pas assimiler arrêt précoce à équivalence.','Interpret estimates, CIs, stopping rules and the safety signal; early stopping is not equivalence.')}</label>
<label><input type="radio" name="mission" value="ignore" bind:group={answer} onchange={()=>checked=false}/> {t('Ignorer tous les résultats car l’effectif prévu est incomplet.','Ignore every result because planned enrollment is incomplete.')}</label></fieldset>
{/if}
<div class="actions"><button class="btn btn-outline" onclick={()=>hint=!hint}>{t('Indice facultatif','Optional hint')}</button><button class="btn btn-primary" onclick={verify}>{t('Vérifier','Check')}</button></div>
{#if hint}<p>{[t('La puissance est conditionnelle à une alternative.','Power is conditional on an alternative.'),t('Utiliser la formule puis le plafond, pas l’effectif publié du test stratifié.','Use the formula and round up, not the published stratified-test count.'),t('Si 95 % restent évaluables, n inclus × 0,95 doit atteindre n évaluable.','If 95% remain evaluable, enrolled n × 0.95 must reach evaluable n.'),t('Consulter le résultat publié et distinguer sécurité et efficacité.','Consult the published result and distinguish safety from efficacy.')][step]}</p>{/if}
{#if checked}<div role="status" class="feedback" data-testid="power-feedback"><strong>{correct?t('Exact.','Correct.'):t('À revoir.','Review your answer.')}</strong>
{#if step===0}<p>{t('Une puissance de 90 % signifie qu’en répétant des essais sous l’effet cible et les hypothèses du plan, environ 90 % rejetteraient H₀. Ce n’est pas une probabilité que le traitement fonctionne : le calcul conditionne sur un effet supposé.','90% power means that about 90% of repeated trials under the target effect and design assumptions would reject H₀. It is not the probability that treatment works: the calculation conditions on an assumed effect.')}</p>
{:else if step===1}<p>{reference.evaluable} {t('par groupe (approximation).','per group (approximation).')} {t('La formule fixe donne cet effectif évaluable après arrondi supérieur. Les 836 du protocole publié correspondent à un autre test ; ne pas substituer le total des deux groupes au nombre par groupe.','The fixed-design formula gives this evaluable count after rounding up. The published protocol’s 836 uses a different test; do not substitute the two-group total for the count per group.')}</p>
{:else if step===2}<p>{t('Pour 834 évaluables, multiplier par 1,05 puis arrondir donne 876 inclus par groupe, soit 832,2 évaluables attendus. Diviser par 0,95 puis arrondir donne 878 inclus, soit 834,1 évaluables attendus. Multiplier par 1,05 laisse 0,95 × 1,05 = 0,9975 de la cible avant arrondi ; ce n’est pas la majoration exacte. Cela ne corrige pas un biais de pertes informatives.','For 834 evaluable participants, multiplying by 1.05 and rounding up gives 876 enrolled per group, or 832.2 expected evaluable. Dividing by 0.95 and rounding up gives 878 enrolled, or 834.1 expected evaluable. Multiplying by 1.05 leaves 0.95 × 1.05 = 0.9975 of the target before rounding; it is not the exact inflation. This does not correct informative loss bias.')}</p>
{:else}<p>{t('Un arrêt anticipé peut réduire la précision de l’estimation d’efficacité et modifier son interprétation. Il n’annule pas les événements observés, notamment le signal de sécurité. Examiner les IC et les règles d’arrêt ; ni équivalence ni absence d’effet ne découlent du seul effectif incomplet.','Early stopping can reduce precision and affect interpretation of efficacy estimates. It does not erase observed events, including the safety signal. Examine CIs and stopping rules; incomplete enrollment alone establishes neither equivalence nor absence of effect.')}</p>{/if}
</div>{/if}
{#if done.length===4 && recruitmentChoice==='inflate'}
<section data-testid="power-final-summary" aria-label={t('Synthèse du protocole','Protocol summary')}>
<h3>{t('Synthèse du protocole','Protocol summary')}</h3>
<p>{t('Plan fixe simplifié : 834 évaluables par groupe, 878 inclus par groupe avec 5 % de pertes. La puissance de 90 % est conditionnelle à l’effet cible ; le signal de sécurité observé reste pertinent malgré l’arrêt anticipé.','Simplified fixed design: 834 evaluable per group, 878 enrolled per group with 5% loss. The 90% power is conditional on the target effect; the observed safety signal remains relevant despite early stopping.')}</p>
<fieldset><legend>{t('Transfert : si les pertes prévues passent à 10 %, combien inclure par groupe ?','Transfer: if expected loss rises to 10%, how many should be enrolled per group?')}</legend>
{#each [834,918,927] as option}<label><input type="radio" name="power-transfer" value={String(option)} bind:group={transferChoice} onchange={()=>transferChecked=false}/> {fmt(option)}</label>{/each}
<button class="btn btn-primary" disabled={!transferChoice} onclick={()=>transferChecked=true}>{t('Vérifier le transfert','Check transfer')}</button>
{#if transferChecked}<div role="status" data-testid="power-transfer-feedback">
{#if Number(transferChoice)===transferTarget}<p>{t('Exact : 927 par groupe, 834,3 évaluables attendus et 1 854 inclus au total. Diviser par 0,90 puis arrondir au supérieur.','Correct: 927 per group, 834.3 expected evaluable and 1,854 total. Divide by 0.90 and round up.')}</p>
{:else if transferChoice==='834'}<p>{t('834 inclus donnent seulement 750,6 évaluables attendus : vous avez ignoré les pertes. Divisez la cible par 0,90.','834 enrolled yield only 750.6 expected evaluable: you ignored loss. Divide the target by 0.90.')}</p>
{:else}<p>{t('918 inclus donnent 826,2 évaluables attendus : ajouter 10 % ne compense pas une perte de 10 % des inclus. Divisez par 0,90.','918 enrolled yield 826.2 expected evaluable: adding 10% does not compensate for loss of 10% of enrolled participants. Divide by 0.90.')}</p>{/if}
<p>{t('Cette majoration ne corrige pas un biais de pertes informatives.','This inflation does not correct informative loss bias.')}</p></div>{/if}</fieldset>
<p data-testid="power-transfer-report">{transferChecked&&Number(transferChoice)===transferTarget?t('Transfert validé : 1 854 inclus au total, sous les hypothèses du plan fixe.','Transfer validated: 1,854 total enrolled, under fixed-design assumptions.'):t('Transfert à valider avant de conclure.','Validate transfer before concluding.')}</p>
</section>
{/if}
</section>
<section class="card" id="interpret-results">
<h2>{t('Explorateur de puissance et d’effectif','Power and sample size explorer')}</h2>
<p>{t('Modifiez les hypothèses de planification, pas les résultats observés. La différence cible est absolue, en points de pourcentage.','Change planning assumptions, not observed outcomes. The target difference is absolute, in percentage points.')}</p>
<div class="controls">
<label>{t('Risque contrôle','Control risk')}: {fmt(control)} % <input aria-label={t('Risque contrôle','Control risk')} type="range" min="20" max="60" bind:value={control}/></label>
<label>{t('Réduction cible','Target reduction')}: {delta} {t('points','points')} <input aria-label={t('Réduction cible','Target reduction')} type="range" min="2" max="15" bind:value={delta}/></label>
<label>{t('Alpha bilatéral','Two-sided alpha')} <select aria-label={t('Alpha bilatéral','Two-sided alpha')} bind:value={alpha}><option value={.01}>1%</option><option value={.05}>5%</option><option value={.1}>10%</option></select></label>
<label>{t('Puissance cible','Target power')} <select aria-label={t('Puissance cible','Target power')} bind:value={power}><option value={.8}>80%</option><option value={.9}>90%</option><option value={.95}>95%</option></select></label>
<label>{t('Pertes prévues','Expected loss')}: {fmt(loss)} % <input aria-label={t('Pertes prévues','Expected loss')} type="range" min="0" max="25" bind:value={loss}/></label>
</div>
<button class="btn btn-outline" onclick={defaults}>{t('Hypothèses du cas publié','Published case assumptions')}</button>
<div class="metrics"><p>{t('Risque intervention cible','Target intervention risk')} <strong>{fmt(p1*100)} %</strong></p><p>{t('Évaluables / groupe','Evaluable / group')} <strong>{fmt(size.evaluable)}</strong></p><p>{t('À recruter au total','Total to enroll')} <strong>{fmt(size.total)}</strong></p></div>
<p><strong>{t('Formule utilisée','Formula used')}</strong> : n = [z(1−α/2) √(2p̄(1−p̄)) + z(1−β) √(p₀(1−p₀)+p₁(1−p₁))]² / (p₀−p₁)².</p><p>p̄ = (p₀+p₁)/2. {t('Arrondir n, puis diviser par la fraction évaluable et arrondir de nouveau par groupe.','Round n up, divide by the evaluable fraction, then round up again per group.')}</p>
<h3>{t('Puissance selon l’effectif évaluable','Power versus evaluable sample size')}</h3>
<label>{t('Évaluables / groupe','Evaluable / group')}: {n} <input aria-label={t('Évaluables par groupe','Evaluable per group')} type="range" min="50" max="2500" bind:value={n}/></label>
<svg viewBox="0 0 442 226" role="img" aria-label={t('Courbe de puissance en fonction de l’effectif','Power curve versus sample size')}>
{#each [0,.5,.8,.9,1] as v}<line x1="48" x2="418" y1={chartY(v)} y2={chartY(v)} stroke="var(--border-subtle)"/><text x="42" y={chartY(v)+4} text-anchor="end">{Math.round(v*100)}%</text>{/each}
{#each [50,500,1000,1500,2000,2500] as v}<text x={chartX(v)} y="199" text-anchor="middle">{v}</text>{/each}
<path d={curve} fill="none" stroke="var(--accent-pk)" stroke-width="2.5"/><line x1="48" x2="418" y1={chartY(power)} y2={chartY(power)} stroke="var(--text-secondary)" stroke-dasharray="4 4"/><circle cx={chartX(n)} cy={chartY(actual)} r="5" fill="var(--accent-pd)" stroke="var(--text-primary)"/><text x="232" y="221" text-anchor="middle">{t('Évaluables / groupe','Evaluable / group')}</text></svg>
<p>{t('Puissance approximative sous ces hypothèses','Approximate power under these assumptions')}: <strong>{fmt(actual*100,1)} %</strong>.</p>
<p>{t('Au cas de référence, 834 évaluables par groupe, 1 756 inclusions avec 5 % de pertes. Le plan publié prévoit 1 760, en tenant compte d’un test différent et d’une analyse intermédiaire. Ne pas recalculer une « puissance observée » à partir de l’effet mesuré : examiner plutôt l’IC.','For the reference case, 834 evaluable per group, 1,756 enrollments with 5% loss. The published plan targets 1,760, accounting for a different test and interim analysis. Do not compute “observed power” from the measured effect: examine the CI instead.')}</p>
<p>{t('Limites : approximation asymptotique, hypothèses de risques fixes, indépendance et absence de plan séquentiel. Pas de calcul pour essais en grappes, non-infériorité ou mesures répétées.','Limits: asymptotic approximation, fixed-risk assumptions, independence and no sequential plan. Not for cluster trials, noninferiority or repeated measures.')}</p>
<p><a href={base+'/learn/?lang='+$language+'#power'}>{t('Revoir le cours de puissance','Review the power lesson')}</a> · <a href={base+'/practice/?lang='+$language+'#power'}>{t('Exercice associé','Related practice')}</a></p>
<a href="https://doi.org/10.1136/bmj.k3750">DELTA² · {t('Recommandations méthodologiques','Methodological guidance')}</a>
</section>
<style>
.card{max-width:950px;margin:1.2rem 0;scroll-margin:1rem}.actions{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0}.actions button[aria-current]{border:2px solid var(--accent-pk)}progress{accent-color:var(--accent-pk)}label{display:block;margin:.7rem 0}fieldset{border:1px solid var(--border-strong);padding:.8rem;border-radius:var(--radius)}input,select{font:inherit;max-width:100%;accent-color:var(--accent-pk)}input:not([type=radio],[type=range]),select{background:var(--bg-primary);color:var(--text-primary);padding:.5rem;border:1px solid var(--border-strong)}input[type=radio]{width:20px;height:20px;vertical-align:middle}.controls,.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:.75rem}.metrics p,.feedback{background:var(--bg-secondary);padding:.8rem;border-radius:var(--radius)}.metrics strong{display:block;font-size:1.5rem}svg{display:block;width:100%;height:auto;max-width:650px;font-size:12px}svg text{fill:var(--text-primary)}
</style>
