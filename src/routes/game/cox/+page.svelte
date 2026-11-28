<script>
  // @ts-nocheck
  import {base} from '$app/paths';
  import {language} from '$lib/preferences.js';
  import result from '$lib/game/ncctg-cox.json';
  import {onMount} from 'svelte';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=2)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const names=i=>[t('ECOG 2–3 vs 0–1','ECOG 2–3 vs 0–1'),t('Âge (+10 ans)','Age (+10 years)'),t('Sexe enregistré : féminin vs masculin','Recorded sex: female vs male')][i];
  let age=$state(false),sex=$state(false),choice=$state(''),guess=$state(''),checked=$state(false),ready=$state(false);
  let index=$derived((age?1:0)+(sex?2:0)),model=$derived(result.models[index]);
  let crude=result.models[0].coefficients[0],effect=$derived(model.coefficients[0]),answer=$derived(choice==='conditional'&&String(guess).trim()!==''&&Math.abs(Number(String(guess).replace(',','.'))-effect.hr)<.03);
  const x=v=> 100*Math.log(v/.2)/Math.log(5/.2);
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem('stats-cox-v1')||'null');if(d){age=d.age===true;sex=d.sex===true;}}catch{}ready=true;});
  $effect(()=>{const snapshot={age,sex};if(ready)try{localStorage.setItem('stats-cox-v1',JSON.stringify(snapshot))}catch{}});
  function resetAnswer(){checked=false;guess='';choice='';}
</script>
<svelte:head><title>Stats Game · Cox regression</title></svelte:head>
<p><a href={base+'/game/?lang='+$language}>{t('Retour aux parcours','Back to journeys')}</a> · <a href={base+'/game/survival/?lang='+$language}>{t('Kaplan-Meier','Kaplan–Meier')}</a></p>
<h1>{t('Construire un modèle multivariable','Build a multivariable model')}</h1>
<p>{t('Mission : étudier si l’association entre ECOG et le risque instantané de décès change lorsque l’on ajuste sur l’âge et le sexe enregistré. Même cohorte NCCTG : 227 cas complets, 164 décès.','Mission: assess how the association between ECOG and the instantaneous hazard of death changes after adjustment for age and recorded sex. Same NCCTG cohort: 227 complete cases, 164 deaths.')}</p>
<p><a href="https://pubmed.ncbi.nlm.nih.gov/8120560/">Loprinzi et al. (1994)</a> · {t('Réanalyse pédagogique de données publiques, pas les coefficients publiés.','Educational reanalysis of public data, not the published coefficients.')}</p>
<section class="card">
  <h2>{t('1. Spécifier les covariables','1. Specify covariates')}</h2>
  <p>{t('Le modèle de Cox relie les covariables au risque instantané : h(t|x) = h₀(t) × exp(βx). ECOG reste inclus dans chaque modèle. L’âge est continu, par dix ans, sans dichotomisation.','Cox regression relates covariates to instantaneous hazard: h(t|x) = h₀(t) × exp(βx). ECOG stays in every model. Age is continuous per ten years, not dichotomized.')}</p>
  <fieldset><legend>{t('Covariables à ajouter','Covariates to add')}</legend>
    <label><input type="checkbox" bind:checked={age} onchange={resetAnswer}/> {t('Âge (+10 ans)','Age (+10 years)')}</label>
    <label><input type="checkbox" bind:checked={sex} onchange={resetAnswer}/> {t('Sexe enregistré','Recorded sex')}</label>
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
  {#if checked}<p class="feedback" role="status">{answer?t('Exact. Le HR n’est pas un risque relatif à un temps fixé.','Correct. The HR is not a risk ratio at a fixed time.'):t('À revoir : exponentiez β et distinguez le risque instantané du risque cumulé.','Review: exponentiate β and distinguish instantaneous hazard from cumulative risk.')}</p>{/if}
  <p>{t('Limites : l’hypothèse des risques proportionnels, la linéarité de l’âge sur l’échelle log-hazard et la censure doivent être évaluées. Les diagnostics de Schoenfeld et la validation externe ne sont pas encore réalisés dans ce module. Une variation du HR après ajustement ne démontre pas à elle seule une confusion (non-collapsibilité du HR).','Limits: proportional hazards, log-hazard linearity of age and censoring must be assessed. Schoenfeld diagnostics and external validation have not yet been performed in this module. A changed HR after adjustment alone does not establish confounding (HR noncollapsibility).')}</p>
  <a href={base+'/learn/?lang='+$language+'#regression'}>{t('Revoir la régression et la confusion','Review regression and confounding')}</a>
</section>
<style>
.card{max-width:950px;margin:1.2rem 0;scroll-margin:1rem}fieldset{border:1px solid var(--border-strong);padding:.8rem;border-radius:6px}label{display:block;margin:.7rem 0}input{font:inherit;max-width:100%;accent-color:var(--accent-pk)}input:not([type=checkbox],[type=radio]){background:var(--bg-primary);color:var(--text-primary);padding:.5rem;border:1px solid var(--border-strong);border-radius:5px}input[type=checkbox],input[type=radio]{width:20px;height:20px;vertical-align:middle}.summary,.feedback{background:var(--bg-secondary);padding:.8rem;border-radius:5px}.summary strong{font-size:1.4rem}.plot{position:relative;height:32px;background:var(--bg-secondary)}.plot i{position:absolute;height:100%;border-left:2px dashed var(--text-secondary)}.plot span{position:absolute;top:14px;height:4px;background:var(--accent-pk)}.plot b{position:absolute;top:10px;width:12px;height:12px;border-radius:50%;transform:translateX(-50%);background:var(--accent-pk)}.axis{position:relative;height:1.6rem;margin-top:.4rem;font-size:.8rem}.axis span{position:absolute;transform:translateX(-50%)}.axis span:first-child{transform:none}.axis span:last-child{transform:translateX(-100%)}.coef{margin:.8rem 0}
</style>
