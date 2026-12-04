<script>
  // @ts-nocheck
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  import data from '$lib/game/ncctg-aggregate.json';
  import { km,atDay } from '$lib/game/survival.js';
  import { onMount } from 'svelte';
  import {page} from '$app/stores';
  import NCCTGInvestigation from '$lib/components/NCCTGInvestigation.svelte';
  import LogrankWorkshop from '$lib/components/visualizations/LogrankWorkshop.svelte';
  import {canVisitStep} from '$lib/game/journeyProgress.js';
  import {analysisWindow,logrankTrace} from '$lib/game/survivalMethods.js';
  import {horizonSummary,survivalContrast,reviewProgress,reviewHorizon,validKMAnswer,validatedSurvivalSteps,reachableSurvivalStep} from '$lib/game/survivalReview.js';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=1)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const curves=data.groups.map(g=>km(g.counts));
  const key='stats-survival-v1';
  let referenceOpen=$state(false);
  $effect(()=>{if($page.url.hash==='#interpret-results'||$page.url.hash==='#survival-review')referenceOpen=true;});
  let cutoff=$state('full');
  let selectedTest=$derived(logrankTrace(data.groups[0].counts,data.groups[1].counts,cutoff));
  let step=$state(0),group=$state(0),idx=$state(0),day=$state(365),censor=$state(true),answer=$state(''),guess=$state(''),checked=$state(false),done=$state([]),ready=$state(false),hint=$state(false);
  let point=$derived(curves[group].points[idx]);
  let estimates=$derived(curves.map(c=>atDay(c,day)));
  let horizon=$derived(data.groups.map(g=>horizonSummary(g.counts,day)));
  let contrast=$derived(survivalContrast(horizon));
  let review=$state({estimand:'',precision:'',conclusion:''}),draft=$state(''),draftDay=$state(null);
  let progress=$derived(reviewProgress(review,day,contrast.smallRiskSet));
  let draftWindow=$state('full'),qc=$state(''),free=$state(false),responses=$state(['','','','']);
  function resetReview(){changeWindow('full');if(day!==365){day=365;changeDay();}review={estimand:'',precision:'',conclusion:''};draft='';draftDay=null;draftWindow='full';}
  function changeDay(){review.precision='';review.conclusion='';done=done.filter(i=>i<2);if(step>=2)checked=false;clampStep();}
  function changeWindow(v){cutoff=analysisWindow(v);review.conclusion='';done=done.filter(i=>i<3);if(step===3)checked=false;clampStep();}
  function edited(){checked=false;done=done.filter(i=>i<step);}
  function clampStep(){const target=reachableSurvivalStep(done,step,free);if(target!==step)move(target);}
  function setFree(v){free=v;clampStep();}
  function downloadReview(){
    if(progress!==3||!draft.trim()||draftDay!==day||draftWindow!==cutoff)return;
    const rows=horizon.map((v,i)=>'ECOG '+(i===0?'0–1':'2–3')+' : N='+v.n+'; '+t('à risque avant','at risk before')+'='+v.risk+'; '+t('décès cumulés','cumulative deaths')+'='+v.deaths+'; '+t('censures cumulées','cumulative censorings')+'='+v.censored+'; S('+day+')='+fmt(v.s*100,2)+'%; 95% CI ['+fmt(v.lo*100,2)+'; '+fmt(v.hi*100,2)+']%');
    const report=['NCCTG — '+t('analyse pédagogique secondaire','secondary teaching analysis'),'PMID 8120560 | '+data.source.blob,'Log-rank '+(cutoff==='full'?t('suivi complet','full follow-up'):cutoff+' '+t('jours','days'))+': χ²(1)='+fmt(selectedTest.chi2,3)+'; p='+fmt(selectedTest.p,5),...rows,t('Différence descriptive KM sur suivi complet (points)','Descriptive KM difference using full follow-up (pp)')+': '+fmt(contrast.differencePP,2),t('IC ponctuels séparés, pas un IC de la différence. Association non ajustée, censure indépendante supposée. Horizon exploratoire ; log-rank global non causal.','Separate pointwise CIs, not a CI for the difference. Unadjusted association, independent censoring assumed. Exploratory horizon; global log-rank is not causal.'),contrast.smallRiskSet?t('Moins de 10 sujets à risque dans au moins un groupe : prudence.','Fewer than 10 at risk in at least one group: caution.'):t('Effectifs affichés ; aucune garantie de précision.','Risk sets shown; no guarantee of precision.'),t('Conclusion personnelle','Learner conclusion')+': '+draft].join('\n');
    const url=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='NCCTG-KM-'+$language+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  let correct=$derived(step===0?answer==='censored'&&qc==='exclude':step===1?validKMAnswer(guess,point.s):step===2?answer==='km':answer==='association');
  const label=i=>i===0?t('ECOG 0–1','ECOG 0–1'):t('ECOG 2–3','ECOG 2–3');
  const choices=()=>step===0?[['censored',t('Suivi interrompu sans décès observé','Follow-up ends without an observed death')],['alive',t('Survie certaine jusqu’à la fin de l’étude','Known to survive to study end')],['death',t('Décès à cette date','Death at that date')]]:step===2?[['naive',t('1 − décès observés / N est toujours exact','1 − observed deaths / N is always exact')],['km',t('Kaplan–Meier tient compte des ensembles à risque','Kaplan–Meier accounts for risk sets')]]:[['causal',t('ECOG cause la différence de survie','ECOG causes the survival difference')],['association',t('Association pronostique non ajustée, à approfondir','Unadjusted prognostic association, requiring further study')]];
  function move(i){if(!canVisitStep(i,done,free,4))return;responses[step]=step===1?guess:answer;step=i;answer=step===1?'':responses[step];guess=step===1?responses[1]:'';checked=done.includes(step)&&correct;hint=false;}
  function verify(){if(!canVisitStep(step,done,free,4)){clampStep();return;}checked=true;if(correct&&!done.includes(step))done=[...done,step];else if(!correct)done=done.filter(i=>i<step);}
  function reset(){cutoff='full';done=[];group=0;idx=0;day=365;censor=true;qc='';free=false;responses=['','','',''];step=0;answer='';guess='';checked=false;hint=false;review.conclusion='';review.precision='';}
  function chooseGroup(i){group=i;idx=0;guess='';edited();}
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem(key)||'null');if(d){cutoff=analysisWindow(d.cutoff);step=d.version===2&&Number.isInteger(d.step)&&d.step>=0&&d.step<4?d.step:0;done=d.version===2&&Array.isArray(d.done)?[...new Set(d.done.filter(x=>Number.isInteger(x)&&x>=0&&x<4))]:[];day=Number.isFinite(d.day)?Math.min(730,Math.max(0,Math.round(d.day))):365;censor=d.censor!==false;group=d.group===1?1:0;idx=Number.isInteger(d.idx)?Math.min(curves[group].points.length-1,Math.max(0,d.idx)):0;if(d.version===2){qc=['exclude','impute','drop'].includes(d.qc)?d.qc:'';free=d.free===true;responses=Array.isArray(d.responses)&&d.responses.length===4?d.responses.map(v=>typeof v==='string'?v:''):['','','',''];done=validatedSurvivalSteps(done,responses,qc,curves[group].points[idx].s);step=reachableSurvivalStep(done,step,free);answer=step===1?'':responses[step];guess=step===1?responses[1]:'';checked=done.includes(step)&&correct;}}}catch{}const requested=reviewHorizon($page.url.searchParams.get('horizon'));if(requested!==null&&requested!==day){day=requested;changeDay();}const requestedWindow=$page.url.searchParams.get('window');if(requestedWindow!==null&&analysisWindow(requestedWindow)!==cutoff)changeWindow(requestedWindow);try{const d=JSON.parse(localStorage.getItem('stats-ncctg-review-v1')||'null');if(d){review={estimand:d.estimand==='km'?'km':d.estimand==='crude'?'crude':'',precision:d.day===day&&['sparse','descriptive','certain'].includes(d.precision)?d.precision:'',conclusion:d.day===day&&d.cutoff===cutoff&&['association','causal'].includes(d.conclusion)?d.conclusion:''};draft=typeof d.draft==='string'?d.draft:'';draftDay=Number.isInteger(d.draftDay)&&d.draftDay>=0&&d.draftDay<=730?d.draftDay:null;draftWindow=analysisWindow(d.draftWindow);}}catch{}ready=true;});
  $effect(()=>{const saved=responses.map((v,i)=>i===step?(step===1?guess:answer):v);const snapshot={version:2,step,done,day,group,idx,censor,cutoff,qc,free,responses:saved};if(ready)try{localStorage.setItem(key,JSON.stringify(snapshot))}catch{}});
  $effect(()=>{const snapshot={...review,day,cutoff,draft,draftDay,draftWindow};if(ready)try{localStorage.setItem('stats-ncctg-review-v1',JSON.stringify(snapshot))}catch{}});
  const x=v=>52+Math.min(v,730)/730*630,y=v=>20+(1-v)*260;
  function path(curve){let result='M '+x(0)+' '+y(1),s=1;for(const p of curve.points){if(p.t>730)break;result+=' H '+x(p.t)+' V '+y(p.s);s=p.s;}return result+' H '+x(730);}
</script>
<svelte:head><title>Stats Game · {t('Analyse de survie','Survival analysis')}</title></svelte:head>
<p><a href={base+'/game/?lang='+$language}>{t('Retour aux parcours','Back to journeys')}</a></p>
<p class="eyebrow">{t('Données publiques mesurées · événements agrégés','Public measured data · aggregated events')}</p>
<h1>{t('Une étude de survie : du suivi au pronostic','A survival study: from follow-up to prognosis')}</h1>
<p>{t('Mission : explorer l’association entre état fonctionnel ECOG et survie dans les données NCCTG de cancer pulmonaire avancé, référencées par Loprinzi et al. (1994).','Mission: explore the association between ECOG performance status and survival in the NCCTG advanced lung cancer data referenced by Loprinzi et al. (1994).')}</p>
<p><a href="https://pubmed.ncbi.nlm.nih.gov/8120560/">Loprinzi et al. J Clin Oncol. 1994;12:601–607</a> · <a href={data.source.upstream}>{t('Dictionnaire des données','Data dictionary')}</a></p>
  <details class="card"><summary>{t('Lecture critique de la publication source','Critical appraisal of the source publication')}</summary><p>{t("Étude prospective de facteurs pronostiques : la publication décrit 1 115 patients avec cancer pulmonaire ou colorectal avancé. Le jeu public lung contient 228 observations ; les 227 cas avec ECOG disponible ne constituent pas une reproduction de l’ensemble de la population originale. La filiation exacte patient par patient n’est pas établie par le dictionnaire public.","Prospective prognostic-factor study: the paper describes 1,115 patients with advanced lung or colorectal cancer. The public lung dataset contains 228 observations; its 227 cases with ECOG data do not reproduce the entire original study population. The public dictionary does not establish exact patient-level correspondence.")}</p><p>{t("L’ECOG est une mesure clinique pronostique, non une intervention. Sélection, mesure, données manquantes, censure et autres facteurs pronostiques peuvent influencer l’association. Aucun résultat de cette réanalyse ne démontre un effet causal ni une validation externe.","ECOG is a clinical prognostic measure, not an intervention. Selection, measurement, missing data, censoring and other prognostic factors may influence the association. This reanalysis establishes neither causality nor external validation.")}</p><p><a href="https://doi.org/10.1200/JCO.1994.12.3.601">{t('Publication originale','Original publication')}</a></p></details>
<p>{t('228 patients dans le jeu public, 227 avec ECOG renseigné. Analyse pédagogique secondaire non ajustée, groupes 0–1 et 2–3 choisis pour l’exercice ; ce n’est pas une reproduction du modèle multivarié de l’article. Seuls les comptes par jour sont utilisés, sans lignes individuelles.','228 patients in the public dataset, 227 with recorded ECOG. Secondary unadjusted teaching analysis; groups 0–1 and 2–3 are chosen for the exercise, not a reproduction of the paper’s multivariable model. Only counts by day are used, not individual records.')}</p>
<NCCTGInvestigation/>
<details class="card"><summary>{t("Entraînement guidé facultatif (corrections)","Optional guided practice (corrections)")}</summary>
  <div class="actions"><strong>{t('Missions validées','Completed missions')} : {done.length}/4</strong><progress max="4" value={done.length} aria-label={t('Progression','Progress')}></progress><button class="btn btn-outline" onclick={reset}>{t('Recommencer','Reset')}</button></div>
  <label><input type="checkbox" checked={free} onchange={e=>setFree(e.currentTarget.checked)}/> {t('Navigation libre (sans imposer la validation des étapes)','Free navigation (without requiring step validation)')}</label>
  <p class="muted">{t('En mode guidé, vérifiez une étape avant d’avancer. Les modifications invalident les étapes concernées ; la relecture des résultats reste accessible indépendamment.','In guided mode, check a step before proceeding. Edits invalidate affected steps; results review remains independently accessible.')}</p>
  <div class="actions">{#each [t('Coder','Code'),t('Calculer','Calculate'),t('Comparer','Compare'),t('Interpréter','Interpret')] as name,i}<button class="btn btn-outline" aria-current={step===i?'step':undefined} disabled={!canVisitStep(i,done,free,4)} onclick={()=>move(i)}>{i+1}. {name}</button>{/each}</div>
  {#if step===0}
    <h2>{t('Comprendre la censure','Understand censoring')}</h2>
    <p>{t('Question : chez les patients de cette cohorte, l’état fonctionnel initial est-il associé au délai de décès ? ECOG 0–1 est la référence ; ECOG 2–3 est le groupe comparé. Il ne s’agit pas d’un traitement randomisé.','Question: in this cohort, is baseline performance status associated with time to death? ECOG 0–1 is the reference; ECOG 2–3 is the comparison group. This is not a randomized treatment.')}</p>
    <fieldset><legend>{t('Contrôle qualité : un ECOG manquant sur 228','Quality control: one missing ECOG among 228')}</legend>
    <label><input type="radio" name="survival-qc" value="exclude" bind:group={qc} onchange={edited}/> {t('Analyser les 227 ECOG renseignés, documenter l’exclusion et ses limites.','Analyze the 227 recorded ECOG values, document the exclusion and its limitations.')}</label>
    <label><input type="radio" name="survival-qc" value="impute" bind:group={qc} onchange={edited}/> {t('Attribuer arbitrairement ECOG 0–1 au patient manquant.','Arbitrarily assign the missing participant to ECOG 0–1.')}</label>
    <label><input type="radio" name="survival-qc" value="drop" bind:group={qc} onchange={edited}/> {t('Exclure également tous les patients censurés.','Also exclude all censored participants.')}</label></fieldset>
    <p>{t('L’analyse disponible repose sur les cas complets ; aucune imputation n’est possible avec les agrégats. La sélection des cas complets peut biaiser l’estimation.','The available analysis uses complete cases; imputation is not possible with aggregates. Complete-case selection may bias estimates.')}</p>
    <p>{t('Le dictionnaire indique status = 1 (censuré), 2 (décès). Que signifie une observation de 100 jours avec status = 1 ?','The dictionary codes status = 1 (censored), 2 (death). What does an observation of 100 days with status = 1 mean?')}</p>
  {:else if step===1}
    <h2>{t('Construire l’estimateur de Kaplan–Meier','Build Kaplan–Meier')}</h2>
    <label>{t('Groupe','Group')} <select value={group} onchange={e=>chooseGroup(Number(e.currentTarget.value))}><option value={0}>ECOG 0–1</option><option value={1}>ECOG 2–3</option></select></label>
    <label>{t('Jour observé','Observed day')} {point.t} <input aria-label={t('Jour observé','Observed day')} type="range" min="0" max={curves[group].points.length-1} bind:value={idx} oninput={()=>{guess='';edited();}}/></label>
    <div class="metrics"><p>{t('À risque juste avant','At risk just before')} <strong>{point.risk}</strong></p><p>{t('Décès','Deaths')} <strong>{point.d}</strong></p><p>{t('Censures','Censoring events')} <strong>{point.c}</strong></p><p>S(t−) <strong>{fmt(point.before*100,3)} %</strong></p></div>
    <p>{t('Calculez S(t) en pourcentage après les événements de ce jour. Les décès précèdent les censures lors des ex æquo.','Calculate S(t) as a percentage after this day’s events. Deaths precede censoring events at ties.')}</p>
    <label>S(t) (%) <input inputmode="decimal" bind:value={guess} oninput={edited}/></label>
    {#if checked&&correct}<p>S(t) = {fmt(point.s*100,3)} % · {t('restants à risque','remaining at risk')} : {point.remaining}</p>{/if}
  {:else if step===2}
    <h2>{t('Comparer les estimateurs','Compare estimators')}</h2><p>{t('Modifiez le jour dans le graphique ci-dessous. Le complément de la proportion brute des décès observés traite implicitement les censures précoces comme des non-décès jusqu’au jour choisi. Quel estimateur tient compte de la censure ?','Change the day in the chart below. The complement of the crude observed death fraction implicitly treats earlier censoring events as no death through the chosen day. Which estimator accounts for censoring?')}</p>
  {:else}
    <h2>{t('Interpréter une différence de survie','Interpret a survival difference')}</h2>
    <p>{t('Test du log-rank non ajusté','Unadjusted log-rank test')}: χ²(1) = {fmt(selectedTest.chi2,3)}, p = {fmt(selectedTest.p,5)}. {t('La fenêtre choisie ci-dessous est utilisée dans votre compte rendu. Que peut-on conclure ?','The window selected below is used in your report. What can we conclude?')}</p>
  {/if}
  {#if step!==1}
    <fieldset><legend>{t('Votre choix','Your choice')}</legend>{#each choices() as [value,name]}<label><input type="radio" name="mission" {value} bind:group={answer} onchange={edited}/> {name}</label>{/each}</fieldset>
  {/if}
  <div class="actions"><button class="btn btn-outline" onclick={()=>hint=!hint}>{t('Indice facultatif','Optional hint')}</button><button class="btn btn-primary" onclick={verify}>{t('Vérifier','Check')}</button></div>
  {#if hint}<p>{[t('Censuré ne veut pas dire décédé.','Censored does not mean dead.'),t('S(t) = S(t−) × (1 − décès / à risque).','S(t) = S(t−) × (1 − deaths / at risk).'),t('Les ensembles à risque diminuent après chaque censure.','Risk sets shrink after censoring.'),t('ECOG n’est pas assigné aléatoirement.','ECOG is not randomly assigned.')][step]}</p>{/if}
  {#if checked}<p role="status" class="feedback">{correct?[t('Exact : le temps observé est une borne du temps de survie.','Correct: observed time is a lower bound for survival time.'),t('Exact : seule la fraction des décès parmi les sujets à risque fait chuter S(t).','Correct: only the fraction dying among those at risk decreases S(t).'),t('Exact : sous les hypothèses de censure, Kaplan–Meier utilise les risques successifs.','Correct: under appropriate censoring assumptions, Kaplan–Meier uses successive risk sets.'),t('Exact : cette analyse ne contrôle ni l’âge ni les autres facteurs pronostiques.','Correct: this analysis does not adjust for age or other prognostic factors.')][step]:step===0&&qc!=='exclude'?t('Justifiez l’exclusion du seul ECOG manquant. Les censures restent dans l’analyse et une imputation arbitraire est injustifiée.','Justify exclusion of the single missing ECOG. Censored participants remain in the analysis and arbitrary imputation is unjustified.'):t('Réexaminez les données et le raisonnement.','Revisit the data and reasoning.')}</p>{/if}
</details>
<details class="card" id="interpret-results" bind:open={referenceOpen}><summary>{t("Interpréter les résultats directement · atelier de référence","Interpret results directly · reference workshop")}</summary>
  <h2>{t('Explorer les courbes et interpréter','Explore and interpret the curves')}</h2>
  <label>{t('Jour de suivi','Follow-up day')}: {day} <input aria-label={t('Jour de suivi','Follow-up day')} type="range" min="0" max="730" bind:value={day} oninput={changeDay}/></label>
  <label><input type="checkbox" bind:checked={censor}/> {t('Afficher les marques de censure','Show censoring marks')}</label>
  <svg viewBox="0 0 710 324" role="img" aria-label={t('Deux courbes Kaplan–Meier avec axe des jours et probabilité de survie','Two Kaplan–Meier curves with days and survival probability axes')}>
    {#each [0,.25,.5,.75,1] as p}<line x1="52" x2="682" y1={y(p)} y2={y(p)} stroke="var(--border-subtle)"/><text x="44" y={y(p)+4} text-anchor="end">{Math.round(p*100)}%</text>{/each}
    {#each [0,180,365,550,730] as d}<text x={x(d)} y="302" text-anchor="middle">{d}</text>{/each}
    <text x="365" y="320" text-anchor="middle">{t('Jours','Days')}</text>
    {#each curves as curve,i}<path d={path(curve)} fill="none" stroke={i===0?'var(--accent-pk)':'var(--accent-ai)'} stroke-width="2.5" stroke-dasharray={i===0?'none':'6 3'}/>
      {#if censor}{#each curve.points.filter(p=>p.c>0&&p.t<=730) as p}<line x1={x(p.t)} x2={x(p.t)} y1={y(p.s)-4} y2={y(p.s)+4} stroke={i===0?'var(--accent-pk)':'var(--accent-ai)'} stroke-width="1.5"/>{/each}{/if}
    {/each}
    <line x1={x(day)} x2={x(day)} y1="20" y2="280" stroke="var(--text-primary)" stroke-dasharray="3 4"/>
  </svg>
  <p>{t('Trait plein : ECOG 0–1 · tirets : ECOG 2–3 · traits verticaux courts : censures.','Solid: ECOG 0–1 · dashed: ECOG 2–3 · short vertical marks: censoring events.')}</p>
  {#each estimates as e,i}
    <section class="summary"><h3>{label(i)} (n = {curves[i].total})</h3><p>S({day}) = {fmt(e.s*100)} % · {t('IC95 % ponctuel','Pointwise 95% CI')} [{fmt(e.lo*100)} ; {fmt(e.hi*100)}] %</p><p>{t('Complément brut des décès observés','Crude complement of observed deaths')} : {fmt(e.naive*100)} % · {t('médiane de survie','median survival')} : {curves[i].median} {t('jours','days')}</p></section>
  {/each}
  <p><a href={base+'/chapitres/a-3-intervalle-confiance-pourcentage/?lang='+$language}>{t('Comparer avec les IC binomiaux (sans censure)','Compare with binomial CIs (without censoring)')}</a></p>
  <p>{t('Les IC sont des intervalles ponctuels Greenwood sur l’échelle log-log, pas des bandes simultanées. Un log-rank significatif ne donne pas une taille d’effet ni un effet causal. Vérifier la censure, les facteurs de confusion et les hypothèses du modèle avant une analyse ajustée.','CIs are pointwise Greenwood log–log intervals, not simultaneous bands. A significant log-rank test does not provide an effect size or establish causality. Check censoring, confounding and model assumptions before adjusted analysis.')}</p>
  <h3>{t('Vérifier le support des estimations','Check the support for the estimates')}</h3>
  <div class="risk-table"><table><caption>{t('Effectifs à l’horizon sélectionné','Counts at the selected horizon')} · {day} {t('jours','days')}</caption><thead><tr><th scope="col">{t('Indicateur','Measure')}</th>{#each horizon as v,i}<th scope="col">{label(i)}</th>{/each}</tr></thead><tbody>
  <tr><th scope="row">{t('À risque avant','At risk before')}</th>{#each horizon as v,i}<td data-testid={'risk-'+i}>{v.risk}</td>{/each}</tr>
  <tr><th scope="row">{t('Décès cumulés','Deaths through day')}</th>{#each horizon as v}<td>{v.deaths}</td>{/each}</tr>
  <tr><th scope="row">{t('Censures cumulées','Censorings through day')}</th>{#each horizon as v}<td>{v.censored}</td>{/each}</tr>
  <tr><th scope="row">{t('Restants après','Remaining after')}</th>{#each horizon as v}<td>{v.remaining}</td>{/each}</tr>
  </tbody></table></div>
  <p>{t('À risque avant inclut les sujets ayant un événement ce jour-là ; restants après exclut les décès et censures de ce jour. La différence de survie ci-dessous est descriptive et non un HR.','At risk before includes participants with an event on that day; remaining after excludes deaths and censorings on that day. The survival difference below is descriptive, not a HR.')}</p>
  <p data-testid="survival-difference"><strong>{t('S(ECOG 0–1) − S(ECOG 2–3)','S(ECOG 0–1) − S(ECOG 2–3)')} = {fmt(contrast.differencePP,2)} {t('points','pp')}</strong></p>
  {#if contrast.smallRiskSet}<p class="feedback" data-testid="sparse-risk">{t('Moins de 10 personnes à risque dans au moins un groupe. Cette alerte pédagogique n’est pas un seuil universel de validité.','Fewer than 10 people at risk in at least one group. This teaching alert is not a universal validity threshold.')}</p>{/if}
  <p>{t('Les estimations Kaplan–Meier ci-dessus utilisent le suivi complet jusqu’au jour affiché. Seul le log-rank ci-dessous change de fenêtre ; un jour descriptif peut être au-delà de cette fenêtre.','The Kaplan–Meier estimates above use full follow-up through the displayed day. Only the log-rank below changes analysis window; a descriptive day may lie beyond that window.')}</p>
  <LogrankWorkshop bind:cutoff onWindowChange={changeWindow} rememberState={false}/>
  <section id="survival-review">
    <h3>{t('Relecture indépendante : du résultat à la conclusion','Independent review: from results to conclusion')}</h3>
    <div class="actions"><progress max="3" value={progress} aria-label={t('Décisions justifiées','Justified decisions')}></progress><strong>{progress}/3</strong><button class="btn btn-outline" onclick={resetReview}>{t('Réinitialiser la relecture','Reset review')}</button></div>
    <fieldset><legend>{t('1. Quel estimateur répond à la question de survie à cet horizon ?','1. Which estimator addresses survival at this horizon?')}</legend>
      <label><input type="radio" name="review-estimand" value="km" bind:group={review.estimand}/> Kaplan–Meier</label>
      <label><input type="radio" name="review-estimand" value="crude" bind:group={review.estimand}/> {t('Complément brut des décès observés','Crude complement of observed deaths')}</label>
      {#if review.estimand}<p role="status">{review.estimand==='km'?t('Exact, sous les hypothèses de censure.','Correct, under censoring assumptions.'):t('La proportion brute ne tient pas compte des risques successifs.','The crude proportion does not account for successive risk sets.')}</p>{/if}
    </fieldset>
    <fieldset><legend>{t('2. Que montrent les effectifs à risque à cet horizon ?','2. What do the risk sets show at this horizon?')}</legend>
      <label><input type="radio" name="review-precision" value="sparse" bind:group={review.precision}/> {t('Au moins un groupe compte moins de 10 sujets à risque ; prudence accrue.','At least one group has fewer than 10 at risk; extra caution.')}</label>
      <label><input type="radio" name="review-precision" value="descriptive" bind:group={review.precision}/> {t('Les deux groupes ont au moins 10 sujets à risque, sans garantie de précision.','Both groups have at least 10 at risk, without a guarantee of precision.')}</label>
      <label><input type="radio" name="review-precision" value="certain" bind:group={review.precision}/> {t('L’estimation est certaine car le log-rank est significatif.','The estimate is certain because the log-rank is significant.')}</label>
      {#if review.precision}<p role="status">{review.precision===(contrast.smallRiskSet?'sparse':'descriptive')?t('Exact. Examinez aussi les IC et les censures.','Correct. Also inspect the CIs and censoring.'):t('Revenez aux effectifs avant ce jour et aux IC ponctuels.','Return to the risk sets before this day and pointwise CIs.')}</p>{/if}
    </fieldset>
    <fieldset><legend>{t('3. Quelle conclusion scientifique est justifiée ?','3. What scientific conclusion is justified?')}</legend>
      <label><input type="radio" name="review-conclusion" value="association" bind:group={review.conclusion}/> {t('Association pronostique non ajustée ; la comparaison ajustée reste à examiner.','Unadjusted prognostic association; adjusted comparison remains to be examined.')}</label>
      <label><input type="radio" name="review-conclusion" value="causal" bind:group={review.conclusion}/> {t('L’état ECOG cause la différence de survie.','ECOG status causes the survival difference.')}</label>
      {#if review.conclusion}<p role="status">{review.conclusion==='association'?t('Exact. Une association observationnelle ne démontre pas un effet causal.','Correct. An observational association does not establish a causal effect.'):t('Le groupe ECOG n’est pas assigné aléatoirement.','ECOG group is not randomly assigned.')}</p>{/if}
    </fieldset>
    <label>{t('Conclusion personnelle (autoévaluation, sans données personnelles)','Learner conclusion (self-assessment, no personal data)')}<textarea rows="4" bind:value={draft} oninput={()=>{draftDay=day;draftWindow=cutoff;}}></textarea></label>
    {#if draft&&(draftDay!==day||draftWindow!==cutoff)}<p class="feedback">{t('Votre texte correspond à un autre horizon, une autre fenêtre ou une version antérieure. Relisez-le avant de l’exporter.','Your text belongs to another horizon, analysis window or an earlier version. Review it before exporting.')}</p><button class="btn btn-outline" onclick={()=>{draftDay=day;draftWindow=cutoff;}}>{t('Confirmer la relecture du texte','Confirm text review')}</button>{/if}
    <p>{t('Le choix du jour est exploratoire. Les IC des deux groupes ne donnent pas un IC de leur différence. La relecture est indépendante des missions ci-dessus.','Day selection is exploratory. The group CIs do not provide a CI for their difference. This review is independent of the missions above.')}</p>
    <button class="btn btn-outline" disabled={progress!==3||!draft.trim()||draftDay!==day||draftWindow!==cutoff} onclick={downloadReview}>{t('Télécharger le compte rendu KM','Download KM report')}</button>
  </section>
  <a href={base+'/chapitres/g-8-survie-kaplan-meier/?lang='+$language}>{t('Cours : Kaplan–Meier','Course: Kaplan–Meier')}</a> · <a href={base+'/learn/?lang='+$language+'#survival'}>{t('Revoir les méthodes de survie','Review survival methods')}</a>
  <p><a class="btn btn-outline" href={base+'/game/cox/?lang='+$language+'&horizon='+day+'&window='+cutoff}>{t('Poursuivre : modèle de Cox multivariable','Continue: multivariable Cox model')}</a></p>
</details>
<style>
  .card{max-width:950px;margin:1.2rem 0;scroll-margin:1rem}.actions{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0}
  .actions button[aria-current]{border:2px solid var(--accent-pk)}progress{accent-color:var(--accent-pk)}label{display:block;margin:.7rem 0}fieldset{border:1px solid var(--border-strong);padding:.8rem;border-radius:var(--radius)}input:not([type=range]),select{font:inherit;color:var(--text-primary);background:var(--bg-primary);padding:.5rem;border:1px solid var(--border-strong);border-radius:var(--radius);max-width:100%}input[type=radio],input[type=checkbox]{accent-color:var(--accent-pk);width:20px;height:20px;vertical-align:middle;padding:0}
  input[type=range]{margin:.8rem 0}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:.5rem}.metrics p,.summary,.feedback{background:var(--bg-secondary);padding:.7rem;border-radius:var(--radius)}.metrics strong{display:block;font-size:1.4rem}.feedback{border-left:3px solid var(--accent-pk)}svg{display:block;width:100%;height:auto;background:var(--bg-tertiary);font-size:13px}svg text{fill:var(--text-primary)}.summary{margin:.5rem 0}.summary h3{margin:.2rem 0}
.risk-table{min-width:0;max-width:100%}.risk-table table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}.risk-table caption{text-align:left;font-weight:600}.risk-table th:first-child{width:50%}.risk-table th,.risk-table td{padding:.35rem .2rem;text-align:left;border-bottom:1px solid var(--border-subtle);overflow-wrap:break-word}#survival-review fieldset{margin:.65rem 0;min-width:0}textarea{display:block;width:100%;max-width:100%;font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);padding:.5rem} @media(max-width:500px){.risk-table table{font-size:.75rem}}
</style>
