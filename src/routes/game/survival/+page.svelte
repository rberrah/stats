<script>
  // @ts-nocheck
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  import data from '$lib/game/ncctg-aggregate.json';
  import { km,atDay,logrank } from '$lib/game/survival.js';
  import { onMount } from 'svelte';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=1)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const curves=data.groups.map(g=>km(g.counts)), test=logrank(...data.groups.map(g=>g.counts));
  const key='stats-survival-v1';
  let step=$state(0),group=$state(0),idx=$state(0),day=$state(365),censor=$state(true),answer=$state(''),guess=$state(''),checked=$state(false),done=$state([]),ready=$state(false),hint=$state(false);
  let point=$derived(curves[group].points[idx]);
  let estimates=$derived(curves.map(c=>atDay(c,day)));
  let correct=$derived(step===0?answer==='censored':step===1?String(guess).trim()!==''&&Math.abs(Number(String(guess).replace(',','.'))-point.s*100)<.15:step===2?answer==='km':answer==='association');
  const label=i=>i===0?t('ECOG 0–1','ECOG 0–1'):t('ECOG 2–3','ECOG 2–3');
  const choices=()=>step===0?[['censored',t('Suivi interrompu sans décès observé','Follow-up ends without an observed death')],['alive',t('Survie certaine jusqu’à la fin de l’étude','Known to survive to study end')],['death',t('Décès à cette date','Death at that date')]]:step===2?[['naive',t('1 − décès observés / N est toujours exact','1 − observed deaths / N is always exact')],['km',t('Kaplan–Meier tient compte des ensembles à risque','Kaplan–Meier accounts for risk sets')]]:[['causal',t('ECOG cause la différence de survie','ECOG causes the survival difference')],['association',t('Association pronostique non ajustée, à approfondir','Unadjusted prognostic association, requiring further study')]];
  function move(i){step=i;answer='';guess='';checked=false;hint=false;}
  function verify(){checked=true;if(correct&&!done.includes(step))done=[...done,step];}
  function reset(){done=[];group=0;idx=0;day=365;censor=true;move(0);}
  function chooseGroup(i){group=i;idx=0;guess='';checked=false;}
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem(key)||'null');if(d){step=Number.isInteger(d.step)&&d.step>=0&&d.step<4?d.step:0;done=Array.isArray(d.done)?[...new Set(d.done.filter(x=>Number.isInteger(x)&&x>=0&&x<4))]:[];day=Number.isFinite(d.day)?Math.min(730,Math.max(0,Math.round(d.day))):365;censor=d.censor!==false;group=d.group===1?1:0;idx=Number.isInteger(d.idx)?Math.min(curves[group].points.length-1,Math.max(0,d.idx)):0;}}catch{}ready=true;});
  $effect(()=>{const snapshot={step,done,day,group,idx,censor};if(ready)try{localStorage.setItem(key,JSON.stringify(snapshot))}catch{}});
  const x=v=>52+Math.min(v,730)/730*630,y=v=>20+(1-v)*260;
  function path(curve){let result='M '+x(0)+' '+y(1),s=1;for(const p of curve.points){if(p.t>730)break;result+=' H '+x(p.t)+' V '+y(p.s);s=p.s;}return result+' H '+x(730);}
</script>
<svelte:head><title>Stats Game · {t('Analyse de survie','Survival analysis')}</title></svelte:head>
<p><a href={base+'/game/?lang='+$language}>{t('Retour aux parcours','Back to journeys')}</a></p>
<p class="eyebrow">{t('Données publiques mesurées · événements agrégés','Public measured data · aggregated events')}</p>
<h1>{t('Une étude de survie : du suivi au pronostic','A survival study: from follow-up to prognosis')}</h1>
<p>{t('Mission : explorer l’association entre état fonctionnel ECOG et survie dans les données NCCTG de cancer pulmonaire avancé, référencées par Loprinzi et al. (1994).','Mission: explore the association between ECOG performance status and survival in the NCCTG advanced lung cancer data referenced by Loprinzi et al. (1994).')}</p>
<p><a href="https://pubmed.ncbi.nlm.nih.gov/8120560/">Loprinzi et al. J Clin Oncol. 1994;12:601–607</a> · <a href={data.source.upstream}>{t('Dictionnaire des données','Data dictionary')}</a></p>
<p>{t('228 patients dans le jeu public, 227 avec ECOG renseigné. Analyse pédagogique secondaire non ajustée, groupes 0–1 et 2–3 choisis pour l’exercice ; ce n’est pas une reproduction du modèle multivarié de l’article. Seuls les comptes par jour sont utilisés, sans lignes individuelles.','228 patients in the public dataset, 227 with recorded ECOG. Secondary unadjusted teaching analysis; groups 0–1 and 2–3 are chosen for the exercise, not a reproduction of the paper’s multivariable model. Only counts by day are used, not individual records.')}</p>
<section class="card">
  <div class="actions"><strong>{t('Missions validées','Completed missions')} : {done.length}/4</strong><progress max="4" value={done.length} aria-label={t('Progression','Progress')}></progress><button class="btn btn-outline" onclick={reset}>{t('Recommencer','Reset')}</button></div>
  <div class="actions">{#each [t('Coder','Code'),t('Calculer','Calculate'),t('Comparer','Compare'),t('Interpréter','Interpret')] as name,i}<button class="btn btn-outline" aria-current={step===i?'step':undefined} onclick={()=>move(i)}>{i+1}. {name}</button>{/each}</div>
  {#if step===0}
    <h2>{t('Comprendre la censure','Understand censoring')}</h2>
    <p>{t('Le dictionnaire indique status = 1 (censuré), 2 (décès). Que signifie une observation de 100 jours avec status = 1 ?','The dictionary codes status = 1 (censored), 2 (death). What does an observation of 100 days with status = 1 mean?')}</p>
  {:else if step===1}
    <h2>{t('Construire l’estimateur de Kaplan–Meier','Build Kaplan–Meier')}</h2>
    <label>{t('Groupe','Group')} <select value={group} onchange={e=>chooseGroup(Number(e.currentTarget.value))}><option value={0}>ECOG 0–1</option><option value={1}>ECOG 2–3</option></select></label>
    <label>{t('Jour observé','Observed day')} {point.t} <input aria-label={t('Jour observé','Observed day')} type="range" min="0" max={curves[group].points.length-1} bind:value={idx} oninput={()=>{guess='';checked=false;}}/></label>
    <div class="metrics"><p>{t('À risque juste avant','At risk just before')} <strong>{point.risk}</strong></p><p>{t('Décès','Deaths')} <strong>{point.d}</strong></p><p>{t('Censures','Censoring events')} <strong>{point.c}</strong></p><p>S(t−) <strong>{fmt(point.before*100,3)} %</strong></p></div>
    <p>{t('Calculez S(t) en pourcentage après les événements de ce jour. Les décès précèdent les censures lors des ex æquo.','Calculate S(t) as a percentage after this day’s events. Deaths precede censoring events at ties.')}</p>
    <label>S(t) (%) <input inputmode="decimal" bind:value={guess} oninput={()=>checked=false}/></label>
    {#if checked&&correct}<p>S(t) = {fmt(point.s*100,3)} % · {t('restants à risque','remaining at risk')} : {point.remaining}</p>{/if}
  {:else if step===2}
    <h2>{t('Comparer les estimateurs','Compare estimators')}</h2><p>{t('Modifiez le jour dans le graphique ci-dessous. Le complément de la proportion brute des décès observés traite implicitement les censures précoces comme des non-décès jusqu’au jour choisi. Quel estimateur tient compte de la censure ?','Change the day in the chart below. The complement of the crude observed death fraction implicitly treats earlier censoring events as no death through the chosen day. Which estimator accounts for censoring?')}</p>
  {:else}
    <h2>{t('Interpréter une différence de survie','Interpret a survival difference')}</h2>
    <p>{t('Test du log-rank non ajusté','Unadjusted log-rank test')}: χ²(1) = {fmt(test.chi2,2)}, p &lt; {fmt(.001,3)}. {t('Que peut-on conclure ?','What can we conclude?')}</p>
  {/if}
  {#if step!==1}
    <fieldset><legend>{t('Votre choix','Your choice')}</legend>{#each choices() as [value,name]}<label><input type="radio" name="mission" {value} bind:group={answer} onchange={()=>checked=false}/> {name}</label>{/each}</fieldset>
  {/if}
  <div class="actions"><button class="btn btn-outline" onclick={()=>hint=!hint}>{t('Indice facultatif','Optional hint')}</button><button class="btn btn-primary" onclick={verify}>{t('Vérifier','Check')}</button></div>
  {#if hint}<p>{[t('Censuré ne veut pas dire décédé.','Censored does not mean dead.'),t('S(t) = S(t−) × (1 − décès / à risque).','S(t) = S(t−) × (1 − deaths / at risk).'),t('Les ensembles à risque diminuent après chaque censure.','Risk sets shrink after censoring.'),t('ECOG n’est pas assigné aléatoirement.','ECOG is not randomly assigned.')][step]}</p>{/if}
  {#if checked}<p role="status" class="feedback">{correct?[t('Exact : le temps observé est une borne du temps de survie.','Correct: observed time is a lower bound for survival time.'),t('Exact : seule la fraction des décès parmi les sujets à risque fait chuter S(t).','Correct: only the fraction dying among those at risk decreases S(t).'),t('Exact : sous les hypothèses de censure, Kaplan–Meier utilise les risques successifs.','Correct: under appropriate censoring assumptions, Kaplan–Meier uses successive risk sets.'),t('Exact : cette analyse ne contrôle ni l’âge ni les autres facteurs pronostiques.','Correct: this analysis does not adjust for age or other prognostic factors.')][step]:t('Réexaminez les données et le raisonnement.','Revisit the data and reasoning.')}</p>{/if}
</section>
<section class="card" id="interpret-results">
  <h2>{t('Explorer les courbes et interpréter','Explore and interpret the curves')}</h2>
  <label>{t('Jour de suivi','Follow-up day')}: {day} <input aria-label={t('Jour de suivi','Follow-up day')} type="range" min="0" max="730" bind:value={day}/></label>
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
  <p>{t('Les IC sont des intervalles ponctuels Greenwood sur l’échelle log-log, pas des bandes simultanées. Un log-rank significatif ne donne pas une taille d’effet ni un effet causal. Vérifier la censure, les facteurs de confusion et les hypothèses du modèle avant une analyse ajustée.','CIs are pointwise Greenwood log–log intervals, not simultaneous bands. A significant log-rank test does not provide an effect size or establish causality. Check censoring, confounding and model assumptions before adjusted analysis.')}</p>
  <a href={base+'/learn/?lang='+$language+'#survival'}>{t('Revoir les méthodes de survie','Review survival methods')}</a>
  <p><a class="btn btn-outline" href={base+'/game/cox/?lang='+$language}>{t('Poursuivre : modèle de Cox multivariable','Continue: multivariable Cox model')}</a></p>
</section>
<style>
  .card{max-width:950px;margin:1.2rem 0;scroll-margin:1rem}.actions{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0}
  .actions button[aria-current]{border:2px solid var(--accent-pk)}progress{accent-color:var(--accent-pk)}label{display:block;margin:.7rem 0}fieldset{border:1px solid var(--border-strong);padding:.8rem;border-radius:var(--radius)}input:not([type=range]),select{font:inherit;color:var(--text-primary);background:var(--bg-primary);padding:.5rem;border:1px solid var(--border-strong);border-radius:var(--radius);max-width:100%}input[type=radio],input[type=checkbox]{accent-color:var(--accent-pk);width:20px;height:20px;vertical-align:middle;padding:0}
  input[type=range]{margin:.8rem 0}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:.5rem}.metrics p,.summary,.feedback{background:var(--bg-secondary);padding:.7rem;border-radius:var(--radius)}.metrics strong{display:block;font-size:1.4rem}.feedback{border-left:3px solid var(--accent-pk)}svg{display:block;width:100%;height:auto;background:var(--bg-tertiary);font-size:13px}svg text{fill:var(--text-primary)}.summary{margin:.5rem 0}.summary h3{margin:.2rem 0}
</style>
