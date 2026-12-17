<script>
  // @ts-nocheck
  import { onMount } from 'svelte';
  import RecoveryInvestigation from '$lib/components/RecoveryInvestigation.svelte';
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import { language } from '$lib/preferences.js';
  import {recoveryReportContext} from '$lib/content/proportionCoverage.js';
  import { recovery, effects, published, benefitThreshold } from '$lib/game/recovery.js';
  import {contingency} from '$lib/tools/contingency.js';
  import {checkedSteps,invalidateStep,canVisitStep,decimalWithin} from '$lib/game/journeyProgress.js';
  const key='stats-recovery-v1';
  const t=(fr,en)=>$language==='en'?en:fr;
  const e=effects();
  const tests=contingency([recovery.treated,recovery.nt-recovery.treated,recovery.control,recovery.nc-recovery.control]);
  let step=$state(0), design=$state(''), method=$state(''), p1=$state(''), p0=$state(''), rr=$state(''), rd=$state(''), checked=$state(false), hint=$state(false);
  let interpretation=$state(''), level=$state('95'), ready=$state(false), validated=$state([]);
  let hypothesis=$state(''), population=$state(''), qc=$state('');
  let report=$state(''), threshold=$state(3), free=$state(false),draftContext=$state('');
  let reportContext=$derived(recoveryReportContext(method,level,threshold));
  const levels={'90':1.644853626951,'95':1.959963984540054,'99':2.575829303549};
  let interval=$derived(effects(levels[level]));
  let benefit=$derived(benefitThreshold(interval,threshold));
  let chosenP=$derived(method==='chi'?tests.pearsonP:method==='fisher'?tests.fisherP:null);
  let designValid=$derived(design==='rct'&&population==='itt');
  let interpretLevel=$state('95'),estimandJudgment=$state(''),intervalJudgment=$state(''),subgroupJudgment=$state(''),interpretDraft=$state(''),interpretReady=$state(false);
  let interpretInterval=$derived(effects(levels[interpretLevel]));
  let interpretIncludes=$derived(interpretInterval.rrCI[0]<=1&&interpretInterval.rrCI[1]>=1);
  let intervalCorrect=$derived(intervalJudgment===(interpretIncludes?'includes':'excludes'));
  let interpretProgress=$derived(Number(estimandJudgment==='distinct')+Number(intervalCorrect)+Number(subgroupJudgment==='limited'));
  function resetInterpretation(){interpretLevel='95';estimandJudgment=intervalJudgment=subgroupJudgment=interpretDraft='';}
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem('stats-recovery-review-v1')||'null');if(d){if(['90','95','99'].includes(d.level))interpretLevel=d.level;if(['distinct','same'].includes(d.estimand))estimandJudgment=d.estimand;if(['includes','excludes'].includes(d.interval))intervalJudgment=d.interval;if(['all','none','limited'].includes(d.subgroup))subgroupJudgment=d.subgroup;if(typeof d.draft==='string')interpretDraft=d.draft;}}catch{}interpretReady=true;});
  $effect(()=>{const snapshot={level:interpretLevel,estimand:estimandJudgment,interval:intervalJudgment,subgroup:subgroupJudgment,draft:interpretDraft};if(interpretReady)try{localStorage.setItem('stats-recovery-review-v1',JSON.stringify(snapshot))}catch{}});
  const close=(x,v,tol,min,max)=>decimalWithin(x,v,tol,min,max,true);
  const fmt=(n,d=2)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  let validSteps=$derived([designValid, qc==='observed'&&close(p1,e.p*100,.1,0,100)&&close(p0,e.q*100,.1,0,100), chosenP!==null&&hypothesis==='equal', close(rr,e.rr,.015,0,Infinity)&&close(rd,e.rd*100,.12,-100,100)]);
  let correct=$derived(step===4||validSteps[step]);
  let currentValidated=$derived(checkedSteps(validated,validSteps));
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem(key)||'null');if(d&&Number.isInteger(d.step)&&d.step>=0&&d.step<=4){step=d.step;design=d.design||'';method=d.method||'';p1=d.p1||'';p0=d.p0||'';rr=d.rr||'';rd=d.rd||'';interpretation=d.interpretation||'';population=d.population||'';hypothesis=d.hypothesis||'';qc=d.qc==='observed'||d.qc==='complete'||d.qc==='reconstruct'?d.qc:'';report=typeof d.report==='string'?d.report:'';draftContext=typeof d.draftContext==='string'?d.draftContext:'';free=d.free===true;threshold=[0.5,3,6].includes(d.threshold)?d.threshold:3;level=['90','95','99'].includes(d.level)?d.level:'95';validated=Array.isArray(d.validated)?d.validated.filter(x=>Number.isInteger(x)&&x>=0&&x<4):[];}}catch{}if(!free&&!canVisitStep(step,currentValidated,false))step=[0,1,2,3].find(i=>!currentValidated.includes(i))??4;ready=true;});
  $effect(()=>{const snapshot={step,design,method,p1,p0,rr,rd,interpretation,population,hypothesis,qc,report,validated,level,threshold,free,draftContext};if(ready)try{localStorage.setItem(key,JSON.stringify(snapshot))}catch{}});
  function move(n){if(!canVisitStep(n,currentValidated,free))return;step=n;checked=false;hint=false;}
  function changed(){validated=invalidateStep(validated,step);checked=false;}
  function setFree(v){free=v;if(!v&&!canVisitStep(step,currentValidated,false)){step=[0,1,2,3].find(i=>!currentValidated.includes(i))??4;checked=false;hint=false;}}
  function reset(){design=method=p1=p0=rr=rd=interpretation=population=hypothesis=qc=report='';validated=[];level='95';threshold=3;free=false;draftContext='';move(0);}
  function verify(){checked=true;if(correct&&!validated.includes(step))validated=[...validated,step];}
  let reportReady=$derived(currentValidated.length===4 && designValid && qc==='observed' && hypothesis==='equal' && chosenP!==null && report.trim().length>0 && draftContext===reportContext);
  function incorrectFeedback(){
    if(step===0)return design!=='rct'?t('Le traitement est attribué au hasard, et chaque patient appartient à un seul groupe. Une analyse appariée ou observationnelle ne correspond pas au plan.','Treatment is randomly assigned and each participant belongs to one group. A paired or observational analysis does not match the design.'):t('Exclure les patients selon leur observance après randomisation peut rompre la comparabilité. Conservez les groupes d’affectation.','Excluding patients according to post-randomization adherence can undermine comparability. Retain the assigned groups.');
    if(step===1)return qc!=='observed'?t('Il manque les temps et la censure : limitez la question aux décès observés parmi les patients randomisés.','Event times and censoring are missing: restrict the question to observed deaths among randomized patients.'):t('Divisez chaque nombre de décès par son propre dénominateur puis multipliez par 100. Ne mélangez pas les groupes.','Divide each death count by its own denominator, then multiply by 100. Do not mix groups.');
    if(step===2)return hypothesis!=='equal'?t('Le modèle nul impose l’égalité des probabilités, pas l’absence de décès.','The null model constrains event probabilities to be equal, not zero.'):method==='cox'?t('Un modèle temporel ajusté exige les temps, les indicateurs de censure et les covariables. Quatre effectifs ne suffisent pas.','An adjusted time-to-event model requires times, censoring indicators and covariates. Four counts are insufficient.'):t('Les groupes sont indépendants et l’issue binaire. Choisissez Pearson ou Fisher, pas un test apparié.','Groups are independent and the endpoint binary. Choose Pearson or Fisher, not a paired test.');
    return t('Divisez les deux risques pour le RR ; soustrayez contrôle du traitement et multipliez par 100 pour la différence en points. Un signe négatif correspond à moins de décès observés.','Divide the two risks for RR; subtract control from treatment and multiply by 100 for the difference in percentage points. A negative sign denotes fewer observed deaths.');
  }
  function thresholdText(){
    return benefit.decision==='supports'?t('L’IC soutient un bénéfice absolu au moins aussi grand que le seuil hypothétique.','The CI supports absolute benefit at least as large as the hypothetical threshold.'):benefit.decision==='below'?t('L’IC est entièrement sous le seuil hypothétique de bénéfice.','The CI lies entirely below the hypothetical benefit threshold.'):t('L’IC ne permet pas de trancher par rapport au seuil hypothétique.','The CI does not resolve whether benefit reaches the hypothetical threshold.');
  }
  function reportText(){
    return [t('RECOVERY — compte rendu pédagogique','RECOVERY — educational analysis report'),
    'NEJM 2021; DOI 10.1056/NEJMoa2021436; PMID 32678530',
    t('Plan : comparaison brute selon l’affectation randomisée, deux groupes indépendants, décès observés à 28 jours.','Design: crude comparison by randomized assignment, two independent groups, observed deaths by day 28.'),
    '482/2104 vs 1110/4321',
    t('Hypothèse nulle : égalité des probabilités d’événement.','Null: equality of event probabilities.'),
    (method==='chi'?'Pearson χ²':'Fisher exact')+' · p = '+fmt(chosenP,6),
    'RR = '+fmt(interval.rr,3)+' · '+t('IC','CI')+' '+level+'% ['+interval.rrCI.map(v=>fmt(v,3)).join(' ; ')+']',
    t('Différence traitement − contrôle (points)','Treatment minus control difference (pp)')+' = '+fmt(interval.rd*100,2)+' ['+interval.rdCI.map(v=>fmt(v*100,2)).join(' ; ')+']',
    t('Seuil absolu hypothétique (points) : ','Hypothetical absolute benefit threshold (pp): ')+fmt(threshold,1)+'. '+thresholdText(),
    t('IC approximatifs de Wald/log-Wald. Niveau de confiance exploré à des fins pédagogiques.','Approximate Wald/log-Wald CIs. Confidence level explored for teaching.'),
    t('Limites : effectifs agrégés, suivi incomplet possible, pas de reconstruction de la censure ni de l’ajustement sur l’âge. Rapport de taux ajusté publié : 0,83 [0,75–0,93], estimand distinct. Pas de recommandation thérapeutique.','Limitations: aggregate counts, possible incomplete follow-up, no reconstruction of censoring or age adjustment. Published adjusted rate ratio: 0.83 [0.75–0.93], different estimand. Not treatment advice.'),
    t('Conclusion personnelle (non évaluée automatiquement) : ','Learner conclusion (not automatically graded): ')+report].join('\n\n');
  }
  function exportReport(){if(!reportReady)return;const url=URL.createObjectURL(new Blob([reportText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='RECOVERY-analysis-'+$language+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
</script>
<svelte:head><title>{t('Stats Game · Études scientifiques','Stats Game · Scientific studies')}</title></svelte:head>
<div lang={$language}>
  <p class="eyebrow">Stats Game · {t('Études publiées','Published studies')}</p>
  <h1>{t('Vous êtes le biostatisticien','You are the biostatistician')}</h1>
  <p>{t('Choisissez votre mission. Chaque parcours est indépendant : travaillez sur les données, puis interprétez les résultats. Les indices sont facultatifs.','Choose your mission. Every journey is independent: work with the data, then interpret the results. Hints are optional.')}</p>
  <section class="game-catalog" aria-label={t('Choisir un parcours','Choose a journey')}>
    {#each [
      ['', '#recovery-study', t('Essai randomisé','Randomized trial'), 'RECOVERY · NEJM 2021', t('Risques, tests, RR, NNT','Risks, tests, RR, NNT'), '#interpret-results'],
      ['/survival/', '', t('Survie et pronostic','Survival and prognosis'), 'NCCTG · JCO 1994', t('Censure, Kaplan–Meier, log-rank, Cox, diagnostics et rapport','Censoring, Kaplan–Meier, log-rank, Cox, diagnostics and report'), '#interpret-results'],
      ['/roc/', '', t('Test diagnostique','Diagnostic test'), 'Wisconsin · Arch Surg 1995', t('ROC, seuil, sensibilité, VPP','ROC, cutoff, sensitivity, PPV'), '#interpret-results']
    ] as [path,anchor,title,source,description,interpret],i}
      <article class="card journey-choice">
        <p class="muted">{t('Parcours','Journey')} {i+1} · {source}</p>
        <h2>{title}</h2><p>{description}</p>
        <div class="catalog-actions"><a class="btn btn-primary" href={path?base+'/game'+path+'?lang='+$language:anchor} aria-label={t('Commencer','Start')+' — '+title}>{t('Commencer','Start')}</a>
        <a href={path?base+'/game'+path+'?lang='+$language+interpret:interpret} aria-label={t('Interpréter les résultats','Interpret results')+' — '+title}>{t('Interpréter les résultats','Interpret results')}</a>{#if path==='/survival/'}<a href={base+'/game/cox/?lang='+$language+'#interpret-results'} aria-label={t('Accéder à Cox et aux diagnostics','Go to Cox results and diagnostics')}>{t('Étape 2 : Cox et diagnostics','Part 2: Cox and diagnostics')}</a>{/if}</div>
      </article>
    {/each}
  </section>
  <section class="card" id="planning-resource"><p class="eyebrow">{t('Exploration complémentaire','Complementary exploration')}</p><h2>{t('Dimensionner une étude','Plan a study')}</h2><p>{t('Le simulateur inspiré de Phelps (JAMA 2018) explore le dimensionnement, avant l’observation des résultats. Il reste accessible à son adresse historique, mais n’est pas présenté comme une analyse complète de données cliniques.','The simulator based on Phelps (JAMA 2018) explores planning before outcomes are observed. Its original URL remains accessible, but it is not presented as a complete clinical data analysis.')}</p><p><a class="btn btn-outline" href={base+'/game/power/?lang='+$language}>{t('Simuler le dimensionnement','Explore sample size')}</a> · <a data-interpretation-link href={base+'/game/power/?lang='+$language+'#interpret-results'}>{t('Interpréter le dimensionnement','Interpret sample size')}</a></p></section>
  <h2 id="recovery-study">{t('Parcours 1 — Essai RECOVERY','Journey 1 — RECOVERY trial')}</h2>
  <p class="eyebrow">{t('Données agrégées publiées','Published aggregate data')}</p>
  <p>{t('Votre mission : évaluer la mortalité à 28 jours dans l’essai randomisé RECOVERY. Construisez votre analyse avant de consulter les résultats des auteurs.','Your mission: assess 28-day mortality in the randomized RECOVERY trial. Build your analysis before consulting the authors’ results.')}</p>
  <p><a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">RECOVERY Collaborative Group. NEJM 2021;384:693–704. PMID 32678530</a> · <a href="#interpret-results">{t('Interpréter les résultats directement','Go directly to interpreting results')}</a></p>
  <details class="card"><summary>{t('Lecture critique de la publication source','Critical appraisal of the source publication')}</summary><p>{t("Essai randomisé ouvert, multicentrique : l’assignation aléatoire soutient la comparabilité initiale et la mortalité est un critère objectif. L’absence d’aveugle peut néanmoins modifier les co-interventions et la prise en charge. La conclusion porte sur l’assignation à la dexaméthasone dans le contexte clinique de 2020, et non sur tous les patients atteints de COVID-19.","Open-label multicentre randomized trial: random allocation supports baseline comparability and mortality is an objective outcome. Lack of masking can nevertheless affect co-interventions and care. Conclusions concern assignment to dexamethasone in the 2020 clinical context, not all patients with COVID-19.")}</p><p>{t("Les effectifs publiés permettent de recalculer les risques bruts et leur différence ; le rapport de taux ajusté sur l’âge et l’analyse temporelle des auteurs ne peuvent pas être reconstruits à partir des quatre cases. Les sous-groupes respiratoires sont des résultats publiés, non des essais indépendants.","Published counts allow crude risks and their difference to be recalculated; the age-adjusted rate ratio and time-to-event analysis cannot be reconstructed from four cells. Respiratory-support subgroups are published results, not independent trials.")}</p><p><a href="https://doi.org/10.1056/NEJMoa2021436">{t('Publication originale','Original publication')}</a></p></details>
  <p class="muted">{t('Effectifs publiés, sans données individuelles. Les calculs bruts sont pédagogiques et ne reproduisent pas l’analyse de survie ajustée. Les formulaires de suivi étaient complets pour 98,8 % et 99,0 % des groupes : les risques calculés décrivent les décès observés, sans reconstruire la censure. Pas de recommandation thérapeutique.','Published counts, no individual data. Crude calculations are educational and do not reproduce the adjusted survival analysis. Follow-up forms were complete for 98.8% and 99.0% of the groups: calculated risks describe observed deaths, without reconstructing censoring. Not treatment advice.')}</p>
  <RecoveryInvestigation/>
  <details id="recovery-guided" class="card"><summary>{t("Exercices guidés facultatifs (corrections)","Optional guided practice (corrections)")}</summary>
  <section class="card journey">
    <div class="topline"><strong>{t('Mission','Mission')} {step+1}/5</strong><progress max="4" value={currentValidated.length} aria-label={t('Missions vérifiées','Checked missions')}></progress><span>{currentValidated.length}/4 {t('validées','checked')}</span><button class="btn btn-outline" onclick={reset}>{t('Recommencer','Reset')}</button></div>
    <label class="navigation-mode"><input type="checkbox" checked={free} onchange={ev=>setFree(ev.currentTarget.checked)}/> {t('Navigation libre (sans validation automatique)','Free navigation (no automatic validation)')}</label>
    <p class="muted">{t('En mode guidé, vérifiez une étape avant d’avancer. Toute modification d’une réponse impose une nouvelle vérification.','In guided mode, check a step before proceeding. Changing an answer requires checking it again.')}</p>
    <div class="steps" aria-label={t('Étapes','Steps')}>
      {#each [t('Protocole','Design'),t('Décrire','Describe'),t('Tester','Test'),t('Estimer','Estimate'),t('Rapporter','Report')] as name,i}
        <button class="btn btn-outline" aria-current={step===i?'step':undefined} disabled={!canVisitStep(i,currentValidated,free)} onclick={()=>move(i)}>{i+1}. {name}{#if currentValidated.includes(i)}<span aria-hidden="true"> ✓</span>{/if}</button>
      {/each}
    </div>
    {#if step===0}
      <h2>{t('Définir l’analyse avant les résultats','Define the analysis before seeing results')}</h2>
      <p>{t('Les patients hospitalisés sont répartis aléatoirement entre dexaméthasone et soins usuels. Quel est le plan d’étude ?','Hospitalized patients are randomly allocated to dexamethasone or usual care. What is the study design?')}</p>
      <fieldset><legend>{t('Choisissez le plan','Choose the design')}</legend>
        {#each [['rct',t('Essai randomisé, groupes indépendants','Randomized trial, independent groups')],['paired',t('Étude appariée avant/après','Paired before/after study')],['cohort',t('Cohorte observationnelle','Observational cohort')]] as [v,label]}
          <label><input type="radio" name="design" value={v} bind:group={design} onchange={changed}/> {label}</label>
        {/each}
      </fieldset>
      <fieldset><legend>{t('Quelle population d’analyse ?','Which analysis population?')}</legend>
        {#each [['itt',t('Tous les patients dans leur groupe de randomisation (intention de traiter)','All patients in their randomized groups (intention to treat)')],['actual',t('Seulement ceux qui ont pris le traitement comme prévu','Only participants who took treatment as planned')]] as [v,label]}
          <label><input type="radio" name="population" value={v} bind:group={population} onchange={changed}/> {label}</label>
        {/each}
      </fieldset>
      <label>{t('Seuil de bénéfice absolu pour l’expérience pédagogique (points de pourcentage)','Absolute benefit threshold for the teaching experiment (percentage points)')} <select bind:value={threshold} onchange={changed}><option value={0.5}>{fmt(0.5,1)}</option><option value={3}>3</option><option value={6}>6</option></select></label>
      <p class="muted">{t('Ce seuil est fictif, non issu du protocole RECOVERY. Il sert à distinguer un test d’égalité d’une question de pertinence clinique.','This is a fictional threshold, not from the RECOVERY protocol. It distinguishes a test of equality from a question of clinical relevance.')}</p>
    {:else if step===1}
      <h2>{t('Construire les proportions','Calculate the proportions')}</h2>
      <table><caption>{t('Effectifs publiés : décès et patients randomisés','Published counts: deaths and randomized patients')}</caption><thead><tr><th>{t('Groupe','Group')}</th><th>{t('Décès','Deaths')}</th><th>N</th></tr></thead><tbody><tr><th>{t('Dexaméthasone','Dexamethasone')}</th><td>{recovery.treated}</td><td>{recovery.nt}</td></tr><tr><th>{t('Soins usuels','Usual care')}</th><td>{recovery.control}</td><td>{recovery.nc}</td></tr></tbody></table>
      <fieldset><legend>{t('Contrôle de qualité : que permettent ces données ?','Quality check: what do these data support?')}</legend>
        <p>{t('Les formulaires de suivi étaient complets pour 98,8 % et 99,0 % des groupes. Nous ne possédons que les effectifs agrégés.','Follow-up forms were complete for 98.8% and 99.0% of the groups. Only aggregate counts are available.')}</p>
        <label><input type="radio" name="qc" value="observed" bind:group={qc} onchange={changed}/> {t('Décrire les décès observés par groupe sans supposer un suivi complet.','Describe observed deaths by group without assuming complete follow-up.')}</label>
        <label><input type="radio" name="qc" value="complete" bind:group={qc} onchange={changed}/> {t('Supposer que tous les patients non décédés ont un suivi complet.','Assume that all patients without observed deaths have complete follow-up.')}</label>
        <label><input type="radio" name="qc" value="reconstruct" bind:group={qc} onchange={changed}/> {t('Reconstruire les temps individuels à partir des quatre cases.','Reconstruct individual event times from the four cells.')}</label>
      </fieldset>
      {#if qc}<p class="feedback" role="status">{qc==='observed'?t('Le périmètre est compatible avec les données.','This scope matches the available data.'):t('Les effectifs ne déterminent ni la censure ni les temps individuels. Révisez le périmètre de l’analyse.','Counts do not determine censoring or individual event times. Revise the analysis scope.')}</p>{/if}
      <p>{t('Calculez les deux pourcentages observés.','Calculate both observed percentages.')}</p>
      <label>{t('Dexaméthasone (%)','Dexamethasone (%)')} <input inputmode="decimal" bind:value={p1} oninput={changed}/></label>
      <label>{t('Soins usuels (%)','Usual care (%)')} <input inputmode="decimal" bind:value={p0} oninput={changed}/></label>
      {#if checked&&correct}
        {#each [[t('Dexaméthasone','Dexamethasone'),e.p],[t('Soins usuels','Usual care'),e.q]] as [label,p]}
          <div class="barlabel">{label} — {fmt(p*100,1)} %</div><div class="bar"><span style:width={p*100+'%'}></span></div>
        {/each}
        <small>{t('Échelle commune de 0 à 100 %.','Common 0–100% scale.')}</small>
      {/if}
    {:else if step===2}
      <h2>{t('Choisir un test adapté à la table agrégée','Select a test for the aggregate table')}</h2>
      <p>{t('Construisez les effectifs attendus avec la proportion commune sous H₀ : (482 + 1110) / (2104 + 4321). Le tableau ci-dessous montre l’observé et l’attendu ; chaque attendu dépasse 5.','Construct expected counts using the pooled proportion under H₀: (482 + 1110) / (2104 + 4321). The table shows observed and expected counts; each expected count exceeds 5.')}</p>
      <table><caption>{t('Observé / attendu sous H₀','Observed / expected under H₀')}</caption><thead><tr><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('Décès','Deaths')}</th><th scope="col">{t('Sans décès observé','No observed death')}</th></tr></thead><tbody>
      {#each [[recovery.treated,recovery.nt-recovery.treated],[recovery.control,recovery.nc-recovery.control]] as row,i}<tr><th scope="row">{i===0?t('Dexaméthasone','Dexamethasone'):t('Soins usuels','Usual care')}</th>{#each row as value,j}<td>{value} / {fmt(e.expected[2*i+j],1)}</td>{/each}</tr>{/each}
      </tbody></table>
      <p class="muted">{t('La taille des attendus ne vérifie pas l’indépendance. Cette hypothèse dépend du plan ; n’utilisez pas les tests de deux proportions pour des mesures appariées ou des grappes non prises en compte.','Large expected counts do not verify independence. This assumption depends on design; do not use two-proportion tests for paired or unaccounted clustered observations.')}</p>
      <p><a href={base+'/chapitres/a-6-chi2-independance/?lang='+$language}>{t('Comprendre les attendus','Understand expected counts')}</a> · <a href={base+'/chapitres/a-8-test-exact-fisher/?lang='+$language}>{t('Comprendre Fisher','Understand Fisher')}</a></p>
      <fieldset><legend>{t('Hypothèse nulle du test brut','Null hypothesis of the crude test')}</legend>
        {#each [['equal',t('Les deux probabilités de décès sont égales','The two death probabilities are equal')],['zero',t('La probabilité de décès est nulle dans les deux groupes','The death probability is zero in both groups')]] as [v,label]}
          <label><input type="radio" name="hypothesis" value={v} bind:group={hypothesis} onchange={changed}/> {label}</label>
        {/each}
      </fieldset>
      <fieldset><legend>{t('Pour une comparaison brute','For a crude comparison')}</legend>
        {#each [['chi',t('χ² de Pearson (ou test z à deux proportions)','Pearson χ² (or two-proportion z test)')],['fisher',t('Test exact de Fisher','Fisher exact test')],['paired',t('Test t apparié','Paired t test')],['cox',t('Cox ajusté calculé sur ces quatre effectifs','Adjusted Cox fit from these four counts')]] as [v,label]}
          <label><input type="radio" name="method" value={v} bind:group={method} onchange={changed}/> {label}</label>
        {/each}
      </fieldset>
    {:else if step===3}
      <h2>{t('Quantifier l’effet et son incertitude','Quantify effect and uncertainty')}</h2>
      <p>{t('À partir de 482/2104 et 1110/4321, estimez le risque relatif brut (traitement / contrôle) et la différence de risque (traitement − contrôle, en points de pourcentage).','From 482/2104 and 1110/4321, estimate the crude risk ratio (treatment / control) and risk difference (treatment − control, in percentage points).')}</p>
      <label>{t('Risque relatif brut','Crude risk ratio')} <input inputmode="decimal" bind:value={rr} oninput={changed}/></label>
      <label>{t('Différence de risque (points)','Risk difference (points)')} <input inputmode="decimal" bind:value={rd} oninput={changed}/></label>
      {#if checked&&correct}
        <p>RR = {fmt(e.rr)} · {t('Différence','Difference')} = {fmt(e.rd*100)} {t('points','percentage points')} · NNT ≈ {e.nnt}.</p>
        <p>{t('NNT brut approximatif sur 28 jours dans cette population ; ce n’est pas un NNT ajusté ni une constante du médicament.','Approximate crude NNT over 28 days in this population; not an adjusted NNT or a drug constant.')}</p>
      {/if}
    {:else}
      <h2>{t('Rédiger le résultat','Report your result')}</h2>
      <p>{t('Le rapport reprend vos décisions et le niveau de confiance choisi. Revenez en arrière si le plan ou la méthode ne sont pas défendables.','The report carries forward your decisions and selected confidence level. Go back if the design or method is not defensible.')}</p>
      <p class="muted">{t('Modifier le niveau de confiance élargit ou réduit les IC, sans modifier la valeur p du test choisi. Le seuil hypothétique et le niveau de confiance ne doivent pas être choisis pour obtenir une conclusion favorable.','Changing the confidence level widens or narrows CIs without changing the selected test’s p-value. Do not choose the hypothetical threshold or confidence level to obtain a favorable conclusion.')}</p>
      <label>{t('Niveau de confiance du rapport','Report confidence level')} <select bind:value={level}><option value="90">90 %</option><option value="95">95 %</option><option value="99">99 %</option></select></label>
      {#if designValid && qc==='observed' && hypothesis==='equal' && chosenP!==null}<p role="status">{t('Analyse brute choisie','Selected crude analysis')} : {method==='chi'?t('χ² de Pearson','Pearson χ²'):t('Fisher exact','Fisher exact')} · p = {fmt(chosenP,4)} · RR = {fmt(interval.rr,3)} · {t('IC','CI')} {level}% [{interval.rrCI.map(v=>fmt(v,3)).join(' ; ')}] · {t('Différence (points)','Difference (pp)')} {fmt(interval.rd*100,2)} [{interval.rdCI.map(v=>fmt(v*100,2)).join(' ; ')}].</p>
      {:else}<p class="feedback" role="status">{t('Rapport non validable : définissez les groupes indépendants selon la randomisation, le périmètre des données, H₀ d’égalité des proportions et un test compatible. Les résultats de référence ci-dessous restent consultables.','Report not ready: define independent randomized groups, data scope, the equal-proportions null and a compatible test. Reference results below remain accessible.')}</p>{/if}
      {#if designValid && qc==='observed' && hypothesis==='equal' && chosenP!==null}
        <p data-testid="benefit-threshold"><strong>{t('Bénéfice absolu (contrôle − traitement)','Absolute benefit (control − treatment)')} : {fmt(benefit.benefit)} {t('points','pp')}</strong> [{fmt(benefit.lo)} ; {fmt(benefit.hi)}]. {t('Seuil pédagogique choisi','Selected teaching threshold')} : {fmt(threshold,1)} {t('points','pp')}. {thresholdText()}</p>
        <p class="muted">{t('Ce seuil fictif ne définit pas la pertinence clinique réelle. Les risques, autres issues et préférences comptent.','This fictional threshold does not establish real clinical relevance. Harms, other outcomes and preferences matter.')}</p>
      {/if}
      {#if currentValidated.length!==4}<p class="muted">{t('Des missions restent à vérifier : ce compte rendu est provisoire.','Some missions still need checking: this report is provisional.')}</p>{/if}
      <label>{t('Rédigez votre conclusion : effet, incertitude et limites','Draft your conclusion: effect, uncertainty and limitations')}<textarea rows="3" bind:value={report} oninput={()=>draftContext=reportContext}></textarea></label>
      {#if report.trim()&&draftContext!==reportContext}<p class="feedback" data-testid="recovery-stale-draft">{t('La méthode, le niveau de confiance ou le seuil a changé. Relisez votre conclusion avant l’export.','Method, confidence level or threshold changed. Review your conclusion before export.')}</p><button class="btn btn-outline" onclick={()=>draftContext=reportContext}>{t('Confirmer la relecture du texte','Confirm text review')}</button>{/if}
      <p class="muted">{t('Une conclusion personnelle est nécessaire ; le texte libre reste autoévalué, sans notation automatique.','A learner conclusion is required; free text is self-reviewed, not automatically graded.')} <a href={base+'/chapitres/a-3-intervalle-confiance-pourcentage/?lang='+$language}>{t('Comprendre la couverture des IC','Understand CI coverage')}</a>.</p>
      <button class="btn btn-outline" disabled={!reportReady} onclick={exportReport}>{t('Télécharger le compte rendu','Download analysis report')}</button>
      <details><summary>{t('Comparer avec une correction','Compare with a worked answer')}</summary>
      <p>{t('Analyse brute : RR','Crude analysis: RR')} {fmt(e.rr)} ({t('IC95 %','95% CI')} {e.rrCI.map(v=>fmt(v)).join('–')}); {t('différence de risque','risk difference')} {fmt(e.rd*100)} {t('points','percentage points')} ({e.rdCI.map(v=>fmt(v*100)).join('–')}).</p>
      <p>{t('Les auteurs rapportent un rapport de taux ajusté sur l’âge de 0,83 [0,75–0,93]. Ce n’est pas le même estimand que notre RR brut ; le tableau ne permet pas de reproduire leur analyse temporelle.','The authors report an age-adjusted rate ratio of 0.83 [0.75–0.93]. This is not the same estimand as our crude RR; aggregate counts cannot reproduce their time-to-event analysis.')}</p>
      </details>
      <a class="btn btn-primary" href="#interpret-results">{t('Interpréter les résultats','Interpret results')}</a>
    {/if}
    {#if step<4}
      <div class="actions"><button class="btn btn-outline" onclick={()=>hint=!hint}>{hint?t('Masquer l’indice','Hide hint'):t('Indice facultatif','Optional hint')}</button><button class="btn btn-primary" onclick={verify}>{t('Vérifier','Check')}</button></div>
      {#if hint}<p>{[t('Cherchez comment le traitement est attribué.','Look at treatment allocation.'),t('Divisez le nombre de décès par le nombre de patients, puis multipliez par 100.','Divide deaths by randomized patients and multiply by 100.'),t('Vérifiez l’indépendance et les effectifs attendus.','Check independence and expected cell counts.'),t('RR = pT/pC ; différence = 100 × (pT − pC).','RR = pT/pC; difference = 100 × (pT − pC).')][step]}</p>{/if}
      {#if checked}
        <p role="status" class="feedback">{correct?[t('Exact. La randomisation définit deux groupes indépendants ; le critère est la mortalité à 28 jours.','Correct. Randomization defines independent groups; the endpoint is 28-day mortality.'),t('Exact. Les proportions ont des dénominateurs différents.','Correct. The proportions have different denominators.'),method==='fisher'?t('Défendable : Fisher est valide pour cette table. Les effectifs élevés rendent également l’approximation du χ² appropriée. Le rapport final utilisera la valeur p exacte de Fisher.','Defensible: Fisher is valid for this table. Large counts also justify the chi-square approximation. The final report will use Fisher’s exact p-value.'):t('Exact. χ² = ','Correct. χ² = ')+fmt(e.chi2)+t(' ; p ≈ 0,015 pour ce test brut. Fisher est également valide.','; p ≈ 0.015 for this crude test. Fisher is also valid.'),t('Exact. Le RR est sans unité et la différence est signée.','Correct. RR is unitless and the difference is signed.')][step]:incorrectFeedback()}</p>
      {/if}
    {/if}
    <div class="actions"><button class="btn btn-outline" disabled={step===0} onclick={()=>move(step-1)}>{t('Précédent','Back')}</button><button class="btn btn-outline" disabled={step===4||!canVisitStep(step+1,currentValidated,free)} onclick={()=>move(step+1)}>{t('Suivant','Next')}</button></div>
  </section>
  </details>
  <section class="card journey" id="interpret-results">
    <p class="eyebrow">{t('Parcours indépendant','Independent path')}</p>
    <h2>{t('Interpréter les résultats','Interpret results')}</h2>
    <p>{t('Mission indépendante : vous relisez un rapport sur RECOVERY. Votre objectif est de déterminer ce que les données soutiennent et ce qui reste incertain, sans refaire l’analyse des temps de survie.','Independent mission: review a report on RECOVERY. Determine what the data support and what remains uncertain, without reconstructing the survival analysis.')}</p>
    <div class="topline"><strong>{t('Décisions justifiées','Justified decisions')} : {interpretProgress}/3</strong><progress max="3" value={interpretProgress} aria-label={t('Progression de l’interprétation','Interpretation progress')}></progress><button class="btn btn-outline" onclick={resetInterpretation}>{t('Réinitialiser l’interprétation','Reset interpretation')}</button></div>
    <h3>{t('1. Définir ce qui a été estimé','1. Define the estimand')}</h3>
    <fieldset><legend>{t('Le RR calculé sur les quatre effectifs est-il le rapport de taux ajusté publié ?','Is the RR from the four counts the published adjusted rate ratio?')}</legend>
      <label><input type="radio" name="estimand-review" value="distinct" bind:group={estimandJudgment}/> {t('Non : contrastes et données nécessaires différents.','No: different contrasts and required data.')}</label>
      <label><input type="radio" name="estimand-review" value="same" bind:group={estimandJudgment}/> {t('Oui : ce sont deux estimations du même paramètre.','Yes: both estimate the same parameter.')}</label>
    </fieldset>
    {#if estimandJudgment}<p class="feedback" role="status">{estimandJudgment==='distinct'?t('Exact : le RR brut compare deux proportions ; le modèle publié utilise le suivi et l’âge.','Correct: crude RR compares two proportions; the published model uses follow-up and age.'):t('À revoir : il manque les temps et les données d’âge pour reconstruire le résultat publié.','Review: event times and age data are missing for reconstructing the published estimate.')}</p>{/if}
    <h3>{t('2. Confronter l’estimation à son incertitude','2. Assess uncertainty around the estimate')}</h3>
    <p>{t('Manipulez le niveau de confiance de votre RR brut. Le niveau modifie la largeur de l’intervalle, pas l’effet estimé.','Change the confidence level of your crude RR. The level changes interval width, not the point estimate.')}</p>
    <label>{t('Niveau de confiance','Confidence level')} <select aria-label={t('Niveau de confiance','Confidence level')} bind:value={interpretLevel}><option value="90">90 %</option><option value="95">95 %</option><option value="99">99 %</option></select></label>
    <p>RR = {fmt(e.rr)} · {t('IC','CI')} {interpretLevel}% [{interpretInterval.rrCI.map(v=>fmt(v)).join(' ; ')}]</p>
    <div class="forest" aria-hidden="true"><div class="null-line"></div><span class="ci" style:left={interpretInterval.rrCI[0]/2*100+'%'} style:width={(interpretInterval.rrCI[1]-interpretInterval.rrCI[0])/2*100+'%'}></span><span class="dot" style:left={e.rr/2*100+'%'}></span></div>
    <div class="axis"><span>0</span><span>1</span><span>2</span></div>
    <fieldset><legend>{t('Au niveau de confiance choisi, l’intervalle brut contient-il 1 ?','At the chosen confidence level, does the crude interval include 1?')}</legend>
      <label><input type="radio" name="ci-review" value="includes" bind:group={intervalJudgment}/> {t('Oui : l’égalité des risques est compatible avec cet intervalle.','Yes: equal risks are compatible with this interval.')}</label>
      <label><input type="radio" name="ci-review" value="excludes" bind:group={intervalJudgment}/> {t('Non : l’intervalle exclut 1.','No: the interval excludes 1.')}</label>
    </fieldset>
    {#if intervalJudgment}<p class="feedback" role="status">{intervalCorrect?t('Exact pour le niveau choisi. Modifiez le niveau à 99 % et comparez, sans le choisir a posteriori pour obtenir un résultat.','Correct at the chosen level. Switch to 99% and compare, without selecting a level retrospectively to obtain a result.'):t('À revoir : repérez la ligne verticale à 1 et les bornes numériques.','Review: locate the vertical line at 1 and the numerical bounds.')}</p>{/if}
    <h3>{t('3. Interpréter les résultats ajustés et les sous-groupes','3. Interpret adjusted results and subgroups')}</h3>
    <p>{t('Rapports de taux ajustés sur l’âge et IC95 % ; valeurs fixes de l’article, non modifiées par le sélecteur précédent.','Age-adjusted rate ratios and 95% CIs; fixed published values, not affected by the previous selector.')}</p>
    <p>{t('Les auteurs ont estimé les effets des sous-groupes dans un modèle ajusté sur trois classes d’âge comportant une interaction traitement × assistance respiratoire (figure 2). Notre table agrégée ne permet pas de reproduire ce modèle.','The authors estimated subgroup effects using an age-adjusted model with three age categories and a treatment × respiratory support interaction (Figure 2). Our aggregate table cannot reproduce this model.')}</p>
    {#each published as row}
      <div class="forestrow"><strong>{row[$language]}</strong><span>{fmt(row.estimate)} [{fmt(row.lo)} ; {fmt(row.hi)}]</span></div>
      <div class="forest" aria-hidden="true"><div class="null-line"></div><span class="ci" style:left={row.lo/2*100+'%'} style:width={(row.hi-row.lo)/2*100+'%'}></span><span class="dot" style:left={row.estimate/2*100+'%'}></span></div>
    {/each}
    <div class="axis"><span>0</span><span>{t('1 : absence d’effet','1: no effect')}</span><span>2</span></div>
    <fieldset><legend>{t('Quelle conclusion est défendable ?','Which conclusion is defensible?')}</legend>
      {#each [['all',t('Le bénéfice est identique chez tous les patients.','Benefit is identical in all patients.')],['none',t('Sans oxygène, la non-significativité prouve l’équivalence.','Without oxygen, nonsignificance proves equivalence.')],['limited',t('Le résultat global est favorable ; le sous-groupe sans assistance reste incertain, et l’hétérogénéité exige une analyse d’interaction.','The overall result is favorable; the no-support subgroup remains uncertain, and heterogeneity requires an interaction analysis.')]] as [v,label]}
        <label><input type="radio" name="interpretation" value={v} bind:group={subgroupJudgment}/> {label}</label>
      {/each}
    </fieldset>
    {#if subgroupJudgment}<p role="status" class="feedback">{subgroupJudgment==='limited'?t('Exact. Les IC et la pertinence clinique comptent. Comparer les p-values des sous-groupes ne teste pas une interaction ; les analyses multiples demandent de la prudence.','Correct. CIs and clinical relevance matter. Comparing subgroup p-values is not an interaction test; multiple analyses require caution.'):t('Attention : un IC qui contient 1 ne démontre ni l’équivalence ni l’absence d’effet. Le résultat moyen ne garantit pas un bénéfice individuel.','An interval crossing 1 demonstrates neither equivalence nor absence of effect. An average result does not guarantee individual benefit.')}</p>{/if}
    <h3>{t('Compte rendu de la relecture','Review report')}</h3>
    <label>{t('Votre conclusion et ses limites (autoévaluation)','Your conclusion and limitations (self-assessment)')}<textarea rows="4" bind:value={interpretDraft}></textarea></label>
    {#if interpretProgress===3}<p class="feedback" role="status">{t('Synthèse défendable : les mesures brutes et ajustées sont distinctes. Le RR brut est inférieur à 1 ;','Defensible synthesis: crude and adjusted measures are distinct. The crude RR is below 1;')} {interpretIncludes?t('au niveau choisi, l’intervalle contient 1.','at the chosen level, its interval includes 1.'):t('au niveau choisi, l’intervalle exclut 1.','at the chosen level, its interval excludes 1.')} {t('L’estimation globale ne suffit pas à conclure pour tous les sous-groupes. Ni la pertinence clinique ni l’équivalence ne sont établies par une valeur p.','The overall estimate is insufficient to conclude for every subgroup. Neither clinical relevance nor equivalence is established by a p-value.')}</p>
    {:else}<p>{t('Reprenez les décisions ci-dessus avant de conclure. La modification du niveau de confiance peut invalider une décision antérieure.','Review the decisions above before concluding. Changing the confidence level can invalidate an earlier decision.')}</p>{/if}
    <p><a href={base+'/chapitres/g-2-risque-relatif-odds-ratio/?lang='+$language}>{t('Cours sur les mesures de risque','Risk measures course')}</a> · <a href={base+'/chapitres/g-8-survie-kaplan-meier/?lang='+$language}>{t('Analyse de survie','Survival analysis')}</a></p>
  </section>
</div>
<style>
  .game-catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:1rem;margin:1.5rem 0 2rem}.journey-choice{display:flex;flex-direction:column;gap:.45rem}.journey-choice h2,.journey-choice p{margin:0}.journey-choice h2{font-size:1.25rem}.catalog-actions{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;margin-top:auto;padding-top:.7rem}.catalog-actions a{min-height:44px;display:inline-flex;align-items:center}#recovery-study{scroll-margin:1rem}
  .journey{margin:1.5rem 0;scroll-margin-top:2rem;max-width:950px}
  .topline,.actions,.steps,.forestrow{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap}
  .topline progress{flex:1;min-width:80px;accent-color:var(--accent-pk)}
  .steps,.actions{margin:1rem 0}
  .steps button[aria-current="step"]{border:2px solid var(--accent-pk);color:var(--accent-pk)}
  fieldset{border:1px solid var(--border-strong);border-radius:var(--radius);margin:1rem 0;padding:1rem}
  label{display:block;margin:.6rem 0}
  input:not([type=radio]):not([type=checkbox]),select,textarea{max-width:100%;padding:.55rem;border:1px solid var(--border-strong);background:var(--bg-primary);color:var(--text-primary);border-radius:5px;font:inherit}
  textarea{display:block;width:100%;margin-top:.5rem}summary{cursor:pointer;font-weight:600;color:var(--accent-pk);padding:.6rem 0}
  input[type=radio],input[type=checkbox]{accent-color:var(--accent-pk);width:20px;height:20px;vertical-align:middle}
  button:disabled{opacity:.55;cursor:not-allowed}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
  th,td{text-align:left;padding:.45rem;border-bottom:1px solid var(--border-subtle)}
  caption{text-align:left;font-weight:600}
  .bar,.forest{position:relative;background:var(--bg-secondary);height:22px;border-radius:4px;overflow:hidden}
  .bar span{display:block;height:100%;background:var(--accent-pk)}
  .barlabel{margin-top:.5rem}.axis{display:flex;justify-content:space-between;font-size:.85rem}
  .forest{height:30px;margin:.25rem 0}.null-line{position:absolute;height:100%;left:50%;border-left:2px dashed var(--text-secondary)}
  .ci{position:absolute;top:14px;height:3px;background:var(--accent-pk)}.dot{position:absolute;top:10px;width:10px;height:10px;transform:translateX(-50%);border-radius:50%;background:var(--accent-pk)}
  .forestrow{justify-content:space-between;margin-top:.7rem}.feedback{border-left:3px solid var(--accent-pk);padding:var(--space-3);background:var(--bg-secondary);border-radius:var(--radius)}
  @media(max-width:600px){.journey{padding:1rem}.btn{padding:.65rem .8rem}.topline{align-items:flex-start}}
</style>
