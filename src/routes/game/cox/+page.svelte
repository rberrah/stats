<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {language} from '$lib/preferences.js';
  import result from '$lib/game/ncctg-cox.json';
  import diagnostics from '$lib/game/ncctg-cox-diagnostics.json';
  import {onMount} from 'svelte';
  import {page} from '$app/state';
  import {browser} from '$app/environment';
  import counts from '$lib/game/ncctg-aggregate.json';
  import {decimalWithin} from '$lib/game/journeyProgress.js';
  import {analysisWindow,logrankTrace} from '$lib/game/survivalMethods.js';
  import {reviewHorizon,horizonSummary,survivalContrast} from '$lib/game/survivalReview.js';
  let horizonDay=$derived(browser?reviewHorizon(page.url.searchParams.get('horizon')):null);
  let kmContext=$derived(horizonDay===null?null:survivalContrast(counts.groups.map(g=>horizonSummary(g.counts,horizonDay))));
  let window=$derived(browser?analysisWindow(page.url.searchParams.get('window')):'full');
  let windowTest=$derived(logrankTrace(counts.groups[0].counts,counts.groups[1].counts,window));
  let reportDay=$derived(horizonDay??365);
  let reportKM=$derived(counts.groups.map(g=>horizonSummary(g.counts,reportDay)));
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=2)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const names=i=>[t('ECOG 2–3 vs 0–1','ECOG 2–3 vs 0–1'),t('Âge (+10 ans)','Age (+10 years)'),t('Sexe enregistré : féminin vs masculin','Recorded sex: female vs male')][i];
  let age=$state(false),sex=$state(false),choice=$state(''),guess=$state(''),checked=$state(false),ready=$state(false);
  let index=$derived((age?1:0)+(sex?2:0)),model=$derived(result.models[index]);
  let diagnostic=$derived(diagnostics.models[index]);
  let diagnosticAnswer=$state(''),diagnosticChecked=$state(false);
  let crude=result.models[0].coefficients[0],effect=$derived(model.coefficients[0]),answer=$derived(choice==='conditional'&&decimalWithin(guess,effect.hr,.03,0,Infinity));
  let purpose=$state(''),recommendation=$state(''),conclusion=$state(''),reviewedContext=$state(''),draftContext=$state('');
  let signature=$derived(index+':'+reportDay+':'+window);
  let purposeValid=$derived((index===0&&purpose==='crude')||(index!==0&&purpose==='conditional'));
  let checks=$derived(Number(purposeValid)+Number(checked&&answer)+Number(diagnosticChecked&&diagnosticAnswer==='limited')+Number(recommendation==='bounded'&&reviewedContext===signature));
  let canExport=$derived(checks===4&&conclusion.trim().length>0&&draftContext===signature);
  let minAIC=Math.min(...result.models.map(m=>m.AIC));
  const x=v=> 100*Math.log(v/.2)/Math.log(5/.2);
  function modelLabel(i){return [t('ECOG seul','ECOG only'),t('ECOG + âge','ECOG + age'),t('ECOG + sexe enregistré','ECOG + recorded sex'),t('ECOG + âge + sexe enregistré','ECOG + age + recorded sex')][i];}
  function reviewConclusion(){reviewedContext=signature;}
  function resetReport(){resetAnswer();conclusion='';draftContext='';}
  function downloadReport(){
    if(!canExport)return;
    const lines=['NCCTG — '+t('réanalyse pédagogique secondaire','secondary teaching reanalysis'),'PMID 8120560 | '+counts.source.blob,'n=227; 164 '+t('décès','deaths')+'; '+t('1 ECOG manquant exclu','1 missing ECOG excluded'),t('Fenêtre log-rank','Log-rank window')+': '+(window==='full'?t('suivi complet','full follow-up'):window+' '+t('jours','days'))+'; χ²(1)='+fmt(windowTest.chi2,3)+'; p='+fmt(windowTest.p,5),'KM '+reportDay+' '+t('jours','days')+': '+reportKM.map(v=>fmt(100*v.s,2)+'% ['+fmt(100*v.lo,2)+'; '+fmt(100*v.hi,2)+'] ('+t('à risque','at risk')+' '+v.risk+')').join(' / '),t('Différence KM descriptive sur suivi complet','Descriptive KM difference using full follow-up')+' = '+fmt(100*(reportKM[0].s-reportKM[1].s),2)+' pp',t('Cox : suivi complet, ex æquo Breslow','Cox: full follow-up, Breslow ties')+'; '+modelLabel(index),...model.coefficients.map(c=>names(c.variable)+': β='+fmt(c.beta,3)+'; HR='+fmt(c.hr,3)+' [95% CI '+fmt(c.lo,3)+'; '+fmt(c.hi,3)+']'),'AIC='+fmt(model.AIC,2)+'; ΔAIC='+fmt(model.AIC-minAIC,2),t('Test global des interactions avec log(t/100)','Global log(t/100) interaction test')+'; χ²('+diagnostic.global.df+')='+fmt(diagnostic.global.chi2,3)+'; p='+fmt(diagnostic.global.p,4),...diagnostic.individual.map((v,i)=>names(model.columns[i])+': p='+fmt(v.p,4)),diagnostic.quadratic?t('Alternative âge quadratique','Quadratic age alternative')+': p='+fmt(diagnostic.quadratic.p,4):t('Âge non inclus : forme fonctionnelle non évaluée','Age not included: functional form not evaluated'),t('Pas de preuve de proportionnalité, pas d’évaluation de la censure indépendante ou de validation externe. Association pronostique, non causalité. IC KM séparés, non IC du contraste.','No proof of proportionality, no independent-censoring assessment or external validation. Prognostic association, not causation. Separate KM CIs, not CI for the contrast.'),t('Conclusion argumentée de l’apprenant','Learner’s reasoned conclusion')+': '+conclusion];
    const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='NCCTG-Cox-'+$language+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem('stats-cox-v1')||'null');if(d){age=d.age===true;sex=d.sex===true;if(d.signature===signature){purpose=['crude','conditional'].includes(d.purpose)?d.purpose:'';choice=['risk','conditional','causal'].includes(d.choice)?d.choice:'';guess=typeof d.guess==='string'?d.guess:'';checked=d.checked===true;diagnosticAnswer=['prove','limited'].includes(d.diagnosticAnswer)?d.diagnosticAnswer:'';diagnosticChecked=d.diagnosticChecked===true;recommendation=['bounded','causal','validated'].includes(d.recommendation)?d.recommendation:'';reviewedContext=d.reviewedContext===signature?signature:'';}conclusion=typeof d.conclusion==='string'?d.conclusion:'';draftContext=typeof d.draftContext==='string'?d.draftContext:'';}}catch{}ready=true;});
  $effect(()=>{const snapshot={age,sex,signature,purpose,choice,guess,checked,diagnosticAnswer,diagnosticChecked,recommendation,reviewedContext,conclusion,draftContext};if(ready)try{localStorage.setItem('stats-cox-v1',JSON.stringify(snapshot))}catch{}});
  function resetAnswer(){checked=false;guess='';choice='';diagnosticAnswer='';diagnosticChecked=false;purpose='';recommendation='';reviewedContext='';}
</script>
<svelte:head><title>Stats Game · {t('Régression de Cox','Cox regression')}</title></svelte:head>
<p><a href={base+'/game/?lang='+$language}>{t('Retour aux parcours','Back to journeys')}</a> · <a href={base+'/game/survival/?lang='+$language}>{t('Kaplan-Meier','Kaplan–Meier')}</a></p>
<h1>{t('Construire un modèle multivariable','Build a multivariable model')}</h1>
<p>{t('Mission : étudier si l’association entre ECOG et le risque instantané de décès change lorsque l’on ajuste sur l’âge et le sexe enregistré. Même cohorte NCCTG : 227 cas complets, 164 décès.','Mission: assess how the association between ECOG and the instantaneous hazard of death changes after adjustment for age and recorded sex. Same NCCTG cohort: 227 complete cases, 164 deaths.')}</p>
<p><a href="https://pubmed.ncbi.nlm.nih.gov/8120560/">Loprinzi et al. (1994)</a> · {t('Réanalyse pédagogique de données publiques, pas les coefficients publiés.','Educational reanalysis of public data, not the published coefficients.')}</p>
{#if kmContext&&horizonDay!==null}
<section class="card" id="km-context">
 <h2>{t('Continuité avec Kaplan–Meier','Continuation from Kaplan–Meier')}</h2>
 <p data-testid="km-context">{t('Horizon exploré','Explored horizon')} : {horizonDay} {t('jours','days')} · ΔS = {fmt(kmContext.differencePP)} {t('points','pp')}.</p>
 <p>{t('Ce contraste descriptif non ajusté à un horizon fixé n’est pas un rapport de risques instantanés. Changer les covariables ci-dessous modifie le HR, pas cette estimation Kaplan–Meier.','This unadjusted descriptive fixed-horizon contrast is not a hazard ratio. Changing covariates below changes the HR, not this Kaplan–Meier estimate.')}</p>
 <p data-testid="km-logrank-context">{t('Log-rank transmis','Carried log-rank')} : {window==='full'?t('suivi complet','full follow-up'):window+' '+t('jours','days')} · χ² = {fmt(windowTest.chi2,3)}.</p>
 <p>{t('Les quatre Cox sont ajustés sur le suivi complet : ils ne sont pas recalculés pour la fenêtre tronquée.','All four Cox fits use full follow-up: they are not refitted for the truncated window.')}</p>
 <a href={base+'/game/survival/?lang='+$language+'&horizon='+horizonDay+'&window='+window+'#interpret-results'}>{t('Revenir aux courbes','Return to the curves')}</a>
</section>
{/if}
<section class="card">
  <h2>{t('1. Spécifier les covariables','1. Specify covariates')}</h2>
  <p>{t('Avant l’ajustement, vous pouvez reconstruire le coefficient ECOG brut à partir des ensembles à risque dans le cours :','Before adjustment, you can reconstruct the crude ECOG coefficient from risk sets in the course:')} <a href={base+'/chapitres/g-9-modele-cox/?lang='+$language}>{t('atelier de vraisemblance partielle','partial-likelihood workshop')}</a>.</p>
  <p>{t('Le modèle de Cox relie les covariables au risque instantané : h(t|x) = h₀(t) × exp(βx). ECOG reste inclus dans chaque modèle. L’âge est continu, par dix ans, sans dichotomisation.','Cox regression relates covariates to instantaneous hazard: h(t|x) = h₀(t) × exp(βx). ECOG stays in every model. Age is continuous per ten years, not dichotomized.')}</p>
  <fieldset><legend>{t('Covariables à ajouter','Covariates to add')}</legend>
    <label><input type="checkbox" bind:checked={age} onchange={resetAnswer}/> {t('Âge (+10 ans)','Age (+10 years)')}</label>
    <label><input type="checkbox" bind:checked={sex} onchange={resetAnswer}/> {t('Sexe enregistré','Recorded sex')}</label>
  </fieldset>
  <fieldset><legend>{t('Quel contraste ce modèle doit-il décrire ?','Which contrast should this model describe?')}</legend>
    <label><input type="radio" name="model-purpose" value="crude" bind:group={purpose}/> {t('Association ECOG non ajustée','Unadjusted ECOG association')}</label>
    <label><input type="radio" name="model-purpose" value="conditional" bind:group={purpose}/> {t('Association ECOG conditionnelle aux covariables sélectionnées','ECOG association conditional on selected covariates')}</label>
    {#if purpose}<p role="status">{purposeValid?t('Le contraste est cohérent avec le modèle. Justifiez les covariables selon la question.','The contrast matches the model. Justify covariates based on the question.'):index===0?t('Sans âge ni sexe dans le modèle, le HR ECOG est non ajusté. Il ne conditionne pas sur des covariables absentes.','Without age or sex in the model, the ECOG HR is unadjusted. It does not condition on absent covariates.'):t('Le HR ECOG de ce modèle conditionne sur les covariables incluses. Il ne correspond donc pas au contraste non ajusté ; justifiez le choix des covariables.','The ECOG HR in this model conditions on included covariates. It therefore does not match the unadjusted contrast; justify covariate selection.')}</p>{/if}
  </fieldset>
  <p>{t('Les quatre ajustements ont été calculés sur exactement les mêmes observations, avec la méthode de Breslow pour les ex æquo. Sélectionnez les variables selon la question, pas selon leur seule p-value.','All four fits use exactly the same observations and Breslow handling of ties. Select variables according to the question, not only their p-values.')}</p>
</section>
<section class="card" id="interpret-results">
  <h2>{t('2. Examiner les résultats','2. Examine results')}</h2>
  <div class="summary"><p>{t('HR ECOG brut','Crude ECOG HR')}: <strong>{fmt(crude.hr)}</strong></p><p>{t('HR ECOG du modèle sélectionné','ECOG HR in selected model')}: <strong>{fmt(effect.hr)}</strong> [{fmt(effect.lo)} ; {fmt(effect.hi)}]</p></div>
  <p>{t('Graphique sur échelle logarithmique : trait vertical à HR = 1. Les intervalles sont des IC95 % de Wald.','Logarithmic plot: vertical line at HR = 1. Intervals are Wald 95% CIs.')}</p>
  {#each model.coefficients as c}
    <div class="coef"><strong>{names(c.variable)}</strong><p>β = {fmt(c.beta,3)} · HR = {fmt(c.hr)} [{fmt(c.lo)} ; {fmt(c.hi)}]</p>
      <div class="plot" aria-hidden="true"><i style:left={x(1)+'%'}></i><span style:left={x(c.lo)+'%'} style:width={x(c.hi)-x(c.lo)+'%'}></span><b style:left={x(c.hr)+'%'}></b></div>
    </div>
  {/each}
  <div class="axis">{#each [.2,.5,1,2,5] as tick}<span style:left={x(tick)+'%'}>{fmt(tick,1)}</span>{/each}</div>
  <p>n = {model.n} · {t('Décès','Deaths')} = {model.events} · AIC = {fmt(model.AIC,1)} · {t('Log-vraisemblance partielle','Partial log-likelihood')} = {fmt(model.logLik,2)}</p>
  <h3>{t('Sensibilité au choix de modèle','Sensitivity to model choice')}</h3>
  <table class="model-table"><caption>{t('Mêmes 227 cas · suivi complet','Same 227 cases · full follow-up')}</caption><thead><tr><th scope="col">{t('Modèle','Model')}</th><th scope="col">HR ECOG</th><th scope="col">ΔAIC</th><th scope="col">{t('PH : p globale','PH: global p')}</th></tr></thead><tbody>{#each result.models as m,i}<tr class:selected={index===i}><th scope="row">{modelLabel(i)}{#if index===i} ({t('choisi','selected')}){/if}</th><td>{fmt(m.coefficients[0].hr,2)}</td><td>{fmt(m.AIC-minAIC,2)}</td><td>{fmt(diagnostics.models[i].global.p,3)}</td></tr>{/each}</tbody></table>
  <p>{t('L’AIC compare les modèles ajustés aux mêmes données avec une pénalité pour le nombre de paramètres. Un AIC inférieur ne prouve ni causalité ni validité des hypothèses.','AIC compares models fit to the same data with a parameter-count penalty. Lower AIC does not establish causality or valid assumptions.')}</p>
</section>
<section class="card">
  <h2>{t('3. Rédiger une interprétation','3. Write an interpretation')}</h2>
  <label>{t('Calculez exp(β) pour ECOG à partir du coefficient du modèle sélectionné.','Calculate exp(β) for ECOG using the selected model coefficient.')} <input inputmode="decimal" bind:value={guess} oninput={()=>checked=false}/></label>
  <fieldset><legend>{t('Quel sens donner au HR ?','What does the HR mean?')}</legend>
    <label><input type="radio" name="interpret" value="risk" bind:group={choice} onchange={()=>checked=false}/> {t('Rapport des probabilités de décès à un an.','Ratio of one-year death probabilities.')}</label>
    <label><input type="radio" name="interpret" value="conditional" bind:group={choice} onchange={()=>checked=false}/> {t('Rapport des risques instantanés, conditionnel aux covariables incluses, sous les hypothèses du modèle.','Hazard ratio conditional on included covariates, under model assumptions.')}</label>
    <label><input type="radio" name="interpret" value="causal" bind:group={choice} onchange={()=>checked=false}/> {t('Effet causal démontré par l’ajustement.','Causal effect established by adjustment.')}</label>
  </fieldset>
  <button class="btn btn-primary" onclick={()=>checked=true}>{t('Vérifier','Check')}</button>
  {#if checked}<p class="feedback" role="status">{answer?t('Exact. Le HR n’est pas un risque relatif à un temps fixé.','Correct. The HR is not a risk ratio at a fixed time.'):choice==='risk'?t('Le HR compare les hazards instantanés sous les hypothèses du modèle, pas les probabilités cumulées de décès à un an. Calculez exp(β).','The HR compares instantaneous hazards under model assumptions, not cumulative one-year death probabilities. Calculate exp(β).'):choice==='causal'?t('L’ajustement ne démontre pas à lui seul un effet causal : confusion résiduelle et sélection restent possibles. Le HR est exp(β).','Adjustment alone does not establish a causal effect: residual confounding and selection remain possible. The HR is exp(β).'):t('Calculez exp(β) pour le coefficient ECOG affiché et interprétez le résultat conditionnellement aux covariables incluses.','Calculate exp(β) for the displayed ECOG coefficient and interpret it conditional on included covariates.')}</p>{/if}
  <p>{t('Limites : l’hypothèse des risques proportionnels, la linéarité de l’âge sur l’échelle log-hazard et la censure doivent être évaluées. Les tests ci-dessous évaluent des alternatives précises ; la validation externe et l’hypothèse de censure restent non vérifiées. Une variation du HR après ajustement ne démontre pas à elle seule une confusion (non-collapsibilité du HR).','Limits: proportional hazards, log-hazard linearity of age and censoring must be assessed. The tests below assess specific alternatives; external validation and the censoring assumption remain unverified. A changed HR after adjustment alone does not establish confounding (HR noncollapsibility).')}</p>
  <a href={base+'/learn/?lang='+$language+'#regression'}>{t('Revoir la régression et la confusion','Review regression and confounding')}</a>
</section>
<section class="card" id="diagnostics">
  <h2>{t('4. Vérifier les hypothèses du modèle','4. Check model assumptions')}</h2>
  <h3>{t('Risques proportionnels','Proportional hazards')}</h3>
  <p>{t('Test du score : ajouter une interaction entre chaque covariable et log(t/100). Le modèle de Cox à coefficient constant est l’hypothèse nulle. Ce test n’est pas une reproduction de cox.zph par défaut.','Score test: add an interaction between each covariate and log(t/100). Constant Cox coefficients are the null hypothesis. This is not a reproduction of default cox.zph.')}</p>
  <div class="summary"><p>{t('Test global','Global test')}: χ²({diagnostic.global.df}) = {fmt(diagnostic.global.chi2,3)} · p = {fmt(diagnostic.global.p,3)}</p>
  {#each diagnostic.individual as v,i}<p>{names(model.columns[i])}: χ²(1) = {fmt(v.chi2,3)} · p = {fmt(v.p,3)}</p>{/each}</div>
  <p>{t('Les tests individuels ajoutent une interaction à la fois, le test global les ajoute toutes. Les p-values sont exploratoires et non corrigées pour multiplicité. Un résultat non significatif ne démontre pas la proportionnalité, surtout si la puissance est limitée.','Individual tests add one interaction at a time; the global test adds them all. P-values are exploratory and not adjusted for multiplicity. A nonsignificant result does not establish proportionality, particularly with limited power.')}</p>
  <h3>{t('Forme de l’effet de l’âge','Functional form of age')}</h3>
  {#if diagnostic.quadratic}
    <p>{t('Comparaison par rapport de vraisemblance : âge linéaire contre âge + âge², même cohorte et mêmes autres covariables.','Likelihood ratio comparison: linear age versus age + age², same cohort and other covariates.')}</p>
    <p>χ²(1) = {fmt(diagnostic.quadratic.lr,3)} · p = {fmt(diagnostic.quadratic.p,3)}</p>
    <p>{t('Ce test ne détecte qu’une alternative quadratique ; il ne valide pas toute la forme fonctionnelle.','This test detects only a quadratic alternative; it does not validate the entire functional form.')}</p>
  {:else}
    <p>{t('Ajoutez l’âge pour comparer une forme linéaire à une alternative quadratique.','Add age to compare a linear form with a quadratic alternative.')}</p>
  {/if}
  <fieldset><legend>{t('Si p > 0,05, quelle conclusion est justifiée ?','If p > 0.05, which conclusion is justified?')}</legend>
    <label><input type="radio" name="diagnostic" value="prove" bind:group={diagnosticAnswer} onchange={()=>diagnosticChecked=false}/> {t('Toutes les hypothèses sont démontrées.','All assumptions are proven.')}</label>
    <label><input type="radio" name="diagnostic" value="limited" bind:group={diagnosticAnswer} onchange={()=>diagnosticChecked=false}/> {t('Pas de preuve suffisante contre l’hypothèse nulle pour cette alternative ; poursuivre les diagnostics.','Insufficient evidence against the null for this alternative; continue diagnostics.')}</label>
  </fieldset>
  <button class="btn btn-primary" onclick={()=>diagnosticChecked=true}>{t('Vérifier les diagnostics','Check diagnostics')}</button>
  {#if diagnosticChecked}<p role="status" class="feedback">{diagnosticAnswer==='limited'?t('Exact. Un test non significatif ne valide pas un modèle.','Correct. A nonsignificant test does not validate a model.'):t('Un test de proportionnalité non significatif ne prouve pas les hypothèses : il peut manquer de puissance et n’évalue pas toutes les formes de mauvaise spécification. Examinez aussi les résidus et la forme fonctionnelle.','A nonsignificant proportionality test does not prove assumptions: it may lack power and does not assess every form of misspecification. Also inspect residuals and functional form.')}</p>{/if}
  <p>{t('Diagnostics calculés sur les données NCCTG via statsmodels PHReg et les ensembles à risque de Breslow. L’analyse reste secondaire et exploratoire.','Diagnostics calculated on NCCTG data using statsmodels PHReg and Breslow risk sets. The analysis remains secondary and exploratory.')}</p>
</section>
<section class="card" id="ncctg-report">
  <h2>{t('5. Conclure et documenter les limites','5. Conclude and document limitations')}</h2>
  <div class="summary"><p>{t('Étapes justifiées','Justified steps')} : {checks}/4</p><progress max="4" value={checks} aria-label={t('Étapes du rapport','Report steps')}></progress>
  <p data-testid="cox-report-model">{modelLabel(index)} · HR ECOG {fmt(effect.hr,3)} [IC/CI 95% {fmt(effect.lo,3)} ; {fmt(effect.hi,3)}] · ΔAIC {fmt(model.AIC-minAIC,2)} · p PH {fmt(diagnostic.global.p,3)}.</p>
  <p>{t('Comparaison de survie descriptive','Descriptive survival comparison')} {reportDay} {t('jours','days')} : {fmt(reportKM[0].s*100,2)}% / {fmt(reportKM[1].s*100,2)}% · {t('à risque','at risk')} {reportKM[0].risk} / {reportKM[1].risk}.</p>
  <p>{t('Ce résumé KM n’est pas ajusté. Les IC de groupe ne sont pas un IC de la différence.','This KM summary is unadjusted. Group CIs are not a CI for the difference.')}</p></div>
  <p>{t('Reliez le contraste choisi, exp(β), l’incertitude et les diagnostics. Une valeur p élevée ne prouve pas une hypothèse. La variation du HR n’identifie pas la confusion supprimée.','Connect the chosen contrast, exp(β), uncertainty and diagnostics. A large p-value does not prove an assumption. Changes in HR do not identify removed confounding.')}</p>
  <fieldset><legend>{t('Quel niveau de conclusion est défendable ?','Which level of conclusion is defensible?')}</legend>
   <label><input type="radio" name="cox-conclusion" value="bounded" bind:group={recommendation} onchange={()=>reviewedContext=''}/> {t('Association pronostique exploratoire ; poursuivre diagnostics et validation.','Exploratory prognostic association; continue diagnostics and validation.')}</label>
   <label><input type="radio" name="cox-conclusion" value="validated" bind:group={recommendation} onchange={()=>reviewedContext=''}/> {t('Modèle validé puisque les tests d’hypothèses sont non significatifs.','Validated model because assumption tests are nonsignificant.')}</label>
   <label><input type="radio" name="cox-conclusion" value="causal" bind:group={recommendation} onchange={()=>reviewedContext=''}/> {t('Effet causal et décision clinique individuelle établis.','Causal effect and individual clinical decision established.')}</label>
  </fieldset>
  <button class="btn btn-primary" onclick={reviewConclusion}>{t('Vérifier la conclusion','Check conclusion')}</button>
  {#if reviewedContext===signature}<p role="status" class="feedback">{recommendation==='bounded'?t('Exact. Le signal pronostique est compatible avec ces données mais le modèle n’est pas validé pour un patient.','Correct. The prognostic signal is compatible with these data, but the model is not validated for a patient.'):recommendation==='validated'?t('Les tests d’hypothèses internes ne prouvent pas la validité prédictive chez d’autres patients. Il faut une évaluation indépendante de la performance.','Internal assumption tests do not establish predictive validity in other patients. Independent performance evaluation is needed.'):t('Une association observationnelle ajustée ne suffit pas à identifier un effet causal ni à justifier une décision individuelle. Les hypothèses causales et la validation clinique sont distinctes.','An adjusted observational association is insufficient to identify a causal effect or justify an individual decision. Causal assumptions and clinical validation are distinct.')}</p>{/if}
  <label>{t('Conclusion argumentée : question, résultat, incertitude, limites et prochaine analyse (texte libre)','Reasoned conclusion: question, result, uncertainty, limitations and next analysis (free text)')}<textarea rows="5" bind:value={conclusion} oninput={()=>draftContext=signature}></textarea></label>
  {#if conclusion&&draftContext!==signature}<p class="feedback">{t('Le modèle ou la fenêtre a changé depuis votre rédaction ; relisez le texte avant export.','The model or analysis window changed since you wrote; review the text before export.')}</p><button class="btn btn-outline" onclick={()=>draftContext=signature}>{t('Confirmer la relecture du texte','Confirm text review')}</button>{/if}
  <details><summary>{t('Grille de relecture et prochaine analyse','Review rubric and next analysis')}</summary><p>{t('Définir l’ECOG comparé et le plan observationnel ; distinguer KM et HR ; rapporter HR/IC et diagnostics du modèle choisi ; discuter censure, forme fonctionnelle, non-collapsibilité, influence et validation externe. Si PH semble inadéquate, envisager une interaction temporelle préspécifiée ou une mesure absolue comme la survie à horizon fixé. Aucun de ces résultats ne prescrit un traitement.','Define the ECOG contrast and observational design; distinguish KM and HR; report HR/CI and selected model diagnostics; discuss censoring, functional form, noncollapsibility, influence and external validation. If PH seems inadequate, consider a prespecified time interaction or absolute measure such as fixed-horizon survival. None of these results prescribes a treatment.')}</p></details>
  <p class="muted">{t('Le texte libre est autoévalué, pas noté automatiquement. Les réponses restent dans ce navigateur ; ne saisissez pas de données de patients.','Free text is self-reviewed, not automatically graded. Responses remain in this browser; do not enter patient data.')}</p>
  <p><button class="btn btn-outline" disabled={!canExport} onclick={downloadReport}>{t('Télécharger le rapport NCCTG','Download NCCTG report')}</button> <button class="btn btn-outline" onclick={resetReport}>{t('Réinitialiser la relecture','Reset report review')}</button></p>
  <p><a href={base+'/chapitres/g-9-modele-cox/?lang='+$language}>{t('Cours : modèle de Cox','Course: Cox model')}</a> · <a href={base+'/exercices/?lang='+$language+'#ncctg-reasoning'}>{t('Exercice d’interprétation','Interpretation exercise')}</a></p>
</section>
<style>
.card{max-width:950px;margin:1.2rem 0;scroll-margin:1rem}fieldset{border:1px solid var(--border-strong);padding:.8rem;border-radius:var(--radius)}label{display:block;margin:.7rem 0}input{font:inherit;max-width:100%;accent-color:var(--accent-pk)}input:not([type=checkbox],[type=radio]){background:var(--bg-primary);color:var(--text-primary);padding:.5rem;border:1px solid var(--border-strong);border-radius:var(--radius)}input[type=checkbox],input[type=radio]{width:20px;height:20px;vertical-align:middle}.summary,.feedback{background:var(--bg-secondary);padding:.8rem;border-radius:var(--radius)}.summary strong{font-size:1.4rem}.plot{position:relative;height:32px;background:var(--bg-secondary)}.plot i{position:absolute;height:100%;border-left:2px dashed var(--text-secondary)}.plot span{position:absolute;top:14px;height:4px;background:var(--accent-pk)}.plot b{position:absolute;top:10px;width:12px;height:12px;border-radius:50%;transform:translateX(-50%);background:var(--accent-pk)}.axis{position:relative;height:1.6rem;margin-top:.4rem;font-size:.8rem}.axis span{position:absolute;transform:translateX(-50%)}.axis span:first-child{transform:none}.axis span:last-child{transform:translateX(-100%)}.coef{margin:.8rem 0}
.model-table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}.model-table caption{text-align:left;font-weight:600}.model-table th,.model-table td{padding:.35rem .2rem;text-align:left;border-bottom:1px solid var(--border-subtle);overflow-wrap:break-word}.model-table th:first-child{width:43%}.model-table .selected{background:var(--bg-secondary)}textarea{display:block;width:100%;max-width:100%;font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);padding:.5rem}progress{accent-color:var(--accent-pk)}fieldset{min-width:0}summary{cursor:pointer;min-height:44px}@media(max-width:500px){.model-table{font-size:.75rem}} 
</style>
