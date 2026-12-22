<script>
 // @ts-nocheck
 import {onMount,tick} from 'svelte';
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 import data from '$lib/game/ncctg-aggregate.json';
 import {km} from '$lib/game/survival.js';
 import {decimalWithin} from '$lib/game/journeyProgress.js';
 import {horizonSummary,censoringSensitivity,normalizeSensitivityReviews,sensitivityReviewRows,sensitivityComparisonReady} from '$lib/game/survivalReview.js';
 import {analysisWindow,logrankTrace} from '$lib/game/survivalMethods.js';
 const t=(fr,en)=>$language==='en'?en:fr;
 const fmt=(n,d=1)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
 const curves=data.groups.map(g=>km(g.counts));
 const labels=['ECOG 0–1','ECOG 2–3'];
 const horizons=[180,365,730];
 const key='stats-ncctg-investigation-v1';
 const methodName=m=>m==='km'?'Kaplan–Meier':t('Complément des décès observés','Complement of observed deaths');
 let stage=$state(0),method=$state(''),day=$state(365),prediction=$state(''),history=$state([]),active=$state(-1),group=$state(0),event=$state(0),window=$state('full'),reason=$state(''),limits=$state(''),gap=$state(''),gapChecked=$state(false),frozen=$state(''),ready=$state(false);
 let sensitivityDay=$state(365), sensitivityChoice=$state(''), sensitivityReviews=$state([]);
 let sensitivity=$derived(censoringSensitivity(data.groups,sensitivityDay));
 let bounds=$derived(sensitivity.bounds);
 let contrastBounds=$derived(sensitivity.contrast);
 let robust=$derived(sensitivity.expected==='positive');
 let sensitivityCorrect=$derived(sensitivityChoice===sensitivity.expected);
 let sensitivityKM=$derived(sensitivity.km);
 let reviewedSensitivities=$derived(sensitivityReviewRows(data.groups,sensitivityReviews));
 let comparisonReady=$derived(sensitivityComparisonReady(data.groups,sensitivityReviews));
 const sensitivityText=()=>t('Sensibilité à la censure','Censoring sensitivity')+' | '+sensitivityDay+' d | KM Δ='+fmt(100*(sensitivityKM[0]-sensitivityKM[1]),2)+' pp | '+t('Bornes empiriques du contraste','Empirical contrast bounds')+' ['+contrastBounds.map(v=>fmt(100*v,2)).join('; ')+'] pp | '+(robust?t('Contraste descriptif positif','Positive descriptive contrast'):t('Signe non identifié','Sign not identified'));
 const sensitivityClaim=value=>value==='positive'?t('Contraste positif','Positive contrast'):value==='uncertain'?t('Signe non identifié','Sign not identified'):t('Conclusion causale','Causal conclusion');
 function changeSensitivityDay(event){sensitivityDay=Number(event.currentTarget.value);sensitivityChoice=sensitivityReviews.find(x=>x.day===sensitivityDay)?.choice??'';invalidateReview();}
 function reviewSensitivity(event){sensitivityChoice=event.currentTarget.value;sensitivityReviews=normalizeSensitivityReviews([...sensitivityReviews,{day:sensitivityDay,choice:sensitivityChoice}]);invalidateReview();}
 function clearSensitivity(){sensitivityDay=365;sensitivityChoice='';sensitivityReviews=[];}
 let planHeading=$state(null),observeHeading=$state(null),concludeHeading=$state(null);
 let run=$derived(history[active]??null);
 let summaries=$derived(run?data.groups.map(g=>horizonSummary(g.counts,run.day)):[]);
 let value=(s,m)=>m==='km'?s.s:s.crude;
 let events=$derived(run?curves[group].points.filter(p=>p.t<=run.day):[]);
 let point=$derived(events[Math.min(event,Math.max(0,events.length-1))]);
 let peer=$derived(run?history.findLast(r=>r.day===run.day&&r.method!==run.method):null);
 let peerSummaries=$derived(peer?data.groups.map(g=>horizonSummary(g.counts,peer.day)):[]);
 let test=$derived(logrankTrace(data.groups[0].counts,data.groups[1].counts,window));
 let current=$derived(Boolean(run&&method===run.method&&day===run.day&&prediction===run.prediction));
 let expectedGap=$derived(peer?100*(summaries[0].crude-summaries[0].s):null);
 let gapCorrect=$derived(expectedGap!==null&&decimalWithin(gap,expectedGap,.011,0,100));
 let canFreeze=$derived(Boolean(current&&run?.method==='km'&&peer&&gapChecked&&gapCorrect&&sensitivityCorrect&&comparisonReady&&reason.trim()&&limits.trim()));
 let signature=$derived(JSON.stringify([active,window,reason,limits,gap,history.length,sensitivityDay,sensitivityChoice,sensitivityReviews]));
 let approved=$derived(canFreeze&&frozen===signature);
 async function goStage(next){
  if(next!==0&&!run)return;
  stage=next;await tick();
  const heading=[planHeading,observeHeading,concludeHeading][next];
  if(heading){
   heading.focus({preventScroll:true});
   // The global smooth scroll leaves keyboard focus offscreen during a stage change.
   // Explicit instant behavior keeps focus and visible content synchronized.
   heading.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 function invalidateReview(){frozen='';}
 function execute(){
  if(!['km','crude'].includes(method)||!horizons.includes(day)||!prediction.trim())return;
  clearSensitivity();
  history=[...history,{method,day,prediction}].slice(-24);active=history.length-1;event=0;gap='';gapChecked=false;frozen='';goStage(1);
 }
 function restore(i){const r=history[i];if(!r)return;clearSensitivity();active=i;method=r.method;day=r.day;prediction=r.prediction;event=0;gap='';gapChecked=false;frozen='';}
 function reset(){clearSensitivity();method='';day=365;prediction='';history=[];active=-1;group=0;event=0;window='full';reason='';limits='';gap='';gapChecked=false;frozen='';goStage(0);}
 function validRun(r){return r&&['km','crude'].includes(r.method)&&horizons.includes(r.day)&&typeof r.prediction==='string'&&r.prediction.trim();}
 onMount(()=>{try{const d=JSON.parse(localStorage.getItem(key)||'null');if(d){sensitivityDay=horizons.includes(d.sensitivityDay)?d.sensitivityDay:365;sensitivityChoice=['positive','uncertain','causal'].includes(d.sensitivityChoice)?d.sensitivityChoice:'';sensitivityReviews=normalizeSensitivityReviews(d.sensitivityReviews);if(sensitivityChoice)sensitivityReviews=normalizeSensitivityReviews([...sensitivityReviews,{day:sensitivityDay,choice:sensitivityChoice}]);else sensitivityChoice=sensitivityReviews.find(x=>x.day===sensitivityDay)?.choice??'';method=['km','crude'].includes(d.method)?d.method:'';day=horizons.includes(d.day)?d.day:365;prediction=typeof d.prediction==='string'?d.prediction:'';history=Array.isArray(d.history)?d.history.filter(validRun).slice(-24):[];active=Number.isInteger(d.active)&&d.active>=0&&d.active<history.length?d.active:history.length-1;stage=history.length&&[1,2].includes(d.stage)?d.stage:0;group=d.group===1?1:0;event=Number.isInteger(d.event)&&d.event>=0?d.event:0;window=analysisWindow(d.window);reason=typeof d.reason==='string'?d.reason:'';limits=typeof d.limits==='string'?d.limits:'';gap=typeof d.gap==='string'?d.gap:'';gapChecked=d.gapChecked===true;frozen=typeof d.frozen==='string'?d.frozen:'';}}catch{}ready=true;});
 $effect(()=>{const snapshot={stage,method,day,prediction,history,active,group,event,window,reason,limits,gap,gapChecked,frozen,sensitivityDay,sensitivityChoice,sensitivityReviews};if(ready)try{localStorage.setItem(key,JSON.stringify(snapshot))}catch{}});
 const x=(d,h)=>42+302*d/h,y=s=>15+174*(1-s);
 function curvePath(c,m,h){let p='M '+x(0,h)+' '+y(1);for(const q of c.points){if(q.t>h)break;p+=' H '+x(q.t,h)+' V '+y(m==='km'?q.s:q.naive);}return p+' H '+x(h,h);}
 function exportReport(){
  if(!approved)return;
  const lines=['NCCTG — '+t('investigation pronostique pédagogique','educational prognostic investigation'),'PMID 8120560 | '+data.source.blob,'228 / 227; ECOG 0–1 / 2–3',...history.map((r,i)=>'#'+(i+1)+' '+methodName(r.method)+' | '+r.day+' d | '+data.groups.map(g=>fmt(100*value(horizonSummary(g.counts,r.day),r.method),2)+'%').join(' / ')+' | '+r.prediction+(r.method==='crude'?' | '+t('exploratoire, non estimateur valide sous censure','exploratory, not a valid survival estimator under censoring'):'')),t('Analyse retenue','Selected analysis')+': #'+(active+1),...summaries.map((s,i)=>labels[i]+': S('+run.day+')='+fmt(s.s*100,2)+'%; CI95 ['+fmt(s.lo*100,2)+'; '+fmt(s.hi*100,2)+']%; n risk='+s.risk), 'ΔS='+fmt(100*(summaries[0].s-summaries[1].s),2)+' pp',t('Écart brut − KM dans ECOG 0–1','Crude − KM gap in ECOG 0–1')+' = '+fmt(expectedGap,2)+' pp; '+t('réponse','response')+' = '+gap, 'Log-rank '+window+'; χ²='+fmt(test.chi2,3)+'; p='+fmt(test.p,5),sensitivityText(),t('Comparaison des horizons effectivement examinés','Comparison of horizons actually reviewed'),...reviewedSensitivities.map(r=>r.day+' d | Δ ['+r.contrast.map(v=>fmt(100*v,2)).join('; ')+'] pp | '+sensitivityClaim(r.choice)+' | '+(r.correct?t('justifié','justified'):t('à corriger','revise'))),t('Interprétation personnelle','Learner interpretation')+': '+reason,t('Limites personnelles','Learner limitations')+': '+limits,t('Analyse descriptive non ajustée, censure indépendante supposée, IC ponctuels séparés (pas du contraste), horizon et fenêtre exploratoires, pas de causalité ni validation externe. Texte autoévalué, non certifié.','Unadjusted descriptive analysis, independent censoring assumed, separate pointwise CIs (not for contrast), exploratory horizon and window, no causal or external-validation claim. Self-reviewed text, not certified.')];
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='NCCTG-investigation-'+$language+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
</script>
<section class="card investigation" id="ncctg-investigation" data-testid="ncctg-investigation" data-ready={ready}>
 <div class="top"><h2>{t('Votre mission : comparer le pronostic','Your mission: compare prognosis')}</h2><button class="btn btn-outline" onclick={reset} data-testid="investigation-reset">{t('Recommencer l’investigation','Reset investigation')}</button></div>
 <p>{t('Une équipe souhaite savoir si l’état fonctionnel au début du suivi est associé à la survie à un horizon donné. Comment utiliser les dossiers dont le suivi se termine sans décès enregistré ? Préparez une analyse, puis confrontez-la aux données.','A team wants to know whether baseline performance status is associated with survival at a chosen horizon. How should records ending without a recorded death be handled? Plan an analysis, then confront it with the data.')}</p>
 <nav class="workspace-nav" aria-label={t('Étapes de l’investigation','Investigation stages')}>
 <button class="btn btn-outline" aria-current={stage===0?'step':undefined} onclick={()=>goStage(0)} aria-controls="ncctg-plan-workspace" data-testid="investigation-plan">{t('1. Préparer','1. Plan')}</button>
 <button class="btn btn-outline" aria-current={stage===1?'step':undefined} disabled={!run} onclick={()=>goStage(1)} aria-controls="ncctg-observe-workspace" data-testid="investigation-observe">{t('2. Observer','2. Observe')}</button>
 <button class="btn btn-outline" aria-current={stage===2?'step':undefined} disabled={!run} onclick={()=>goStage(2)} aria-controls="ncctg-conclude-workspace" data-testid="investigation-conclude">{t('3. Conclure','3. Conclude')}</button>
 </nav>
 <section class="workspace" id="ncctg-plan-workspace" aria-labelledby="ncctg-plan-heading" hidden={stage!==0} data-testid="investigation-plan-panel">
 <h3 id="ncctg-plan-heading" tabindex="-1" bind:this={planHeading}>{t('Examiner les données disponibles','Inspect available data')}</h3>
 <p>{t('Le fichier public contient 228 observations. Une valeur ECOG manque ; les agrégats disponibles ne permettent pas de l’imputer. Les deux groupes ci-dessous comprennent les 227 autres observations. ECOG décrit l’autonomie fonctionnelle : un score plus élevé correspond à une limitation plus importante. Le temps est exprimé en jours ; status 1 = censuré, status 2 = décès.','The public file contains 228 observations. One ECOG value is missing; the available aggregates do not allow imputation. The two groups below include the other 227 observations. ECOG describes functional status: a higher score means greater limitation. Time is in days; status 1 = censored, status 2 = death.')}</p>
 <table><thead><tr><th scope="col">ECOG</th><th scope="col">N</th><th scope="col">{t('Décès','Deaths')}</th><th scope="col">{t('Censurés','Censored')}</th></tr></thead><tbody>{#each data.groups as g,i}<tr><th scope="row">{i===0?'0–1':'2–3'}</th><td>{curves[i].total}</td><td>{g.counts.reduce((s,r)=>s+r[1],0)}</td><td>{g.counts.reduce((s,r)=>s+r[2],0)}</td></tr>{/each}</tbody></table>
 <h3>{t('Préparer une stratégie','Plan a strategy')}</h3>
 <label>{t('Horizon de comparaison','Comparison horizon')} <select bind:value={day} onchange={invalidateReview} data-testid="investigation-day">{#each horizons as h}<option value={h}>{h} {t('jours','days')}</option>{/each}</select></label>
 <fieldset><legend>{t('Estimateur à essayer','Estimator to try')}</legend>
 <label><input type="radio" name="investigation-method" value="crude" bind:group={method} onchange={invalidateReview}/> {t('1 − décès observés / effectif initial','1 − observed deaths / initial sample size')}</label>
 <label><input type="radio" name="investigation-method" value="km" bind:group={method} onchange={invalidateReview}/> Kaplan–Meier</label></fieldset>
 <label>{t('Votre hypothèse : quelle différence attendez-vous, et comment les suivis incomplets pourraient-ils affecter votre résultat ?','Your hypothesis: what difference do you expect, and how might incomplete follow-up affect the result?')}<textarea rows="3" bind:value={prediction} oninput={invalidateReview} data-testid="investigation-prediction"></textarea></label>
 <button class="btn btn-primary" disabled={!method||!prediction.trim()} onclick={execute} data-testid="investigation-run">{t('Exécuter cette analyse','Run this analysis')}</button>
 </section>
 <section class="workspace" id="ncctg-observe-workspace" aria-labelledby="ncctg-observe-heading" hidden={stage!==1} data-testid="investigation-observe-panel">
 {#if history.length}
 <h3 id="ncctg-observe-heading" tabindex="-1" bind:this={observeHeading}>{t('Carnet des analyses réalisées','Analysis notebook')}</h3>
 <div class="top">{#each history as r,i}<button class="btn btn-outline" aria-pressed={i===active} onclick={()=>restore(i)}>#{i+1} · {r.day} j/d · {methodName(r.method)}</button>{/each}</div>
 {/if}
 {#if run}
 <section aria-label={t('Résultat de l’analyse sélectionnée','Selected analysis result')}>
 <h3>{t('Résultat','Result')} #{active+1} · {methodName(run.method)} · {run.day} {t('jours','days')}</h3>
 {#if !current}<p class="note">{t('Les paramètres ont changé. Exécutez la nouvelle stratégie ; le graphique reste celui de l’analyse archivée.','Parameters changed. Run the new strategy; the plot still shows the archived analysis.')}</p>{/if}
 <svg viewBox="0 0 360 224" role="img" aria-label={t('Courbes de l’estimateur sélectionné par groupe ECOG','Selected estimator curves by ECOG group')}>
 {#each [0,.25,.5,.75,1] as p}<line x1="42" x2="344" y1={y(p)} y2={y(p)} stroke="var(--border-subtle)"/><text x="36" y={y(p)+4} text-anchor="end">{p*100}%</text>{/each}
 {#each [0,run.day/3,2*run.day/3,run.day] as d}<text x={x(d,run.day)} y="210" text-anchor="middle">{Math.round(d)}</text>{/each}
 {#each curves as c,i}<path d={curvePath(c,run.method,run.day)} fill="none" stroke={i===0?'var(--accent-pk)':'var(--accent-ai)'} stroke-width="1.7" stroke-dasharray={i?'6 3':'none'}/>{#if run.method==='km'}{#each c.points.filter(p=>p.c>0&&p.t<=run.day) as p}<line x1={x(p.t,run.day)} x2={x(p.t,run.day)} y1={y(p.s)-4} y2={y(p.s)+4} stroke={i===0?'var(--accent-pk)':'var(--accent-ai)'}/>{/each}{/if}{/each}
 {#if point}<line x1={x(point.t,run.day)} x2={x(point.t,run.day)} y1="15" y2="189" stroke="var(--text-primary)" stroke-dasharray="2 3" opacity=".65"/><circle cx={x(point.t,run.day)} cy={y(run.method==='km'?point.s:point.naive)} r="3" fill="var(--text-primary)"/>{/if}
 </svg>
 <p>{t('Trait plein : ECOG 0–1 ; tirets : ECOG 2–3. Axe horizontal : jours. Le point repère le jour inspecté ci-dessous.','Solid: ECOG 0–1; dashed: ECOG 2–3. Horizontal axis: days. The marker identifies the day inspected below.')}</p>
 <table data-testid="investigation-result"><thead><tr><th scope="col">{t('Mesure','Measure')}</th>{#each labels as l}<th scope="col">{l}</th>{/each}</tr></thead><tbody><tr><th scope="row">{t('Estimation','Estimate')}</th>{#each summaries as s}<td>{fmt(100*value(s,run.method),2)}%</td>{/each}</tr>{#if run.method==='km'}<tr><th scope="row">IC/CI 95%</th>{#each summaries as s}<td>[{fmt(s.lo*100,1)}; {fmt(s.hi*100,1)}]%</td>{/each}</tr>{/if}<tr><th scope="row">{t('À risque avant','At risk before')}</th>{#each summaries as s}<td>{s.risk}</td>{/each}</tr><tr><th scope="row">{t('Censures cumulées','Cumulative censorings')}</th>{#each summaries as s}<td>{s.censored}</td>{/each}</tr></tbody></table>
 <p data-testid="investigation-contrast">Δ = {fmt(100*(value(summaries[0],run.method)-value(summaries[1],run.method)),2)} {t('points de pourcentage','percentage points')}</p>
 {#if run.method==='crude'}<p class="note">{t('Analyse exploratoire : ce calcul garde l’effectif initial au dénominateur, même après la fin du suivi. Il traite implicitement les décès non observés après censure comme absents. Ce résultat n’est pas une estimation valide de la survie en présence de censure. Essayez l’autre stratégie au même horizon.','Exploratory analysis: the denominator stays fixed even after follow-up ends. It implicitly treats unobserved deaths after censoring as absent. This is not a valid survival estimate in the presence of censoring. Try the other strategy at the same horizon.')}</p>{:else}<p>{t('Kaplan–Meier utilise les ensembles à risque successifs. Les marques indiquent les censures. L’hypothèse de censure indépendante reste nécessaire. IC ponctuels Greenwood log-log, pas un IC de la différence.','Kaplan–Meier uses successive risk sets. Marks indicate censoring. Independent censoring remains necessary. Pointwise Greenwood log–log CIs, not a CI of the difference.')}</p>{/if}
 {#if peer}<h4>{t('Comparaison avec votre autre analyse au même horizon','Comparison with your other analysis at the same horizon')}</h4><table data-testid="investigation-comparison"><thead><tr><th scope="col">{t('Estimateur','Estimator')}</th>{#each labels as l}<th scope="col">{l}</th>{/each}</tr></thead><tbody><tr><th scope="row">{methodName(run.method)}</th>{#each summaries as s}<td>{fmt(100*value(s,run.method),2)}%</td>{/each}</tr><tr><th scope="row">{methodName(peer.method)}</th>{#each peerSummaries as s}<td>{fmt(100*value(s,peer.method),2)}%</td>{/each}</tr></tbody></table>{:else}<p>{t('Pour comparer les méthodes, réalisez une deuxième analyse au même horizon.','To compare methods, run a second analysis at the same horizon.')}</p>{/if}
 <h3>{t('Inspecter le mécanisme de censure','Inspect the censoring mechanism')}</h3>
 <label>{t('Groupe à inspecter','Group to inspect')} <select bind:value={group} onchange={()=>event=0}>{#each labels as l,i}<option value={i}>{l}</option>{/each}</select></label>
 <label>{t('Jour observé','Observed day')} {point?.t??'—'} <input type="range" min="0" max={Math.max(0,events.length-1)} bind:value={event} aria-valuetext={point?point.t+" "+t("jours","days"):"—"} data-testid="investigation-event"/></label>
 {#if point}<p data-testid="investigation-risk">{t('Avant le jour','Before day')} : {point.risk} · {t('Décès','Deaths')} : {point.d} · {t('Censures','Censorings')} : {point.c} · {t('Après','After')} : {point.remaining}</p>
 <p>{t('Calcul local de Kaplan–Meier','Local Kaplan–Meier calculation')} : S(t) = {fmt(point.before*100,3)}% × (1 − {point.d}/{point.risk}) = {fmt(point.s*100,3)}%.</p><p>{t('Les décès diminuent S(t) ; les censures diminuent seulement l’ensemble à risque pour la suite. En cas d’ex æquo, les décès précèdent les censures.','Deaths decrease S(t); censoring only reduces the subsequent risk set. At ties, deaths precede censoring.')}</p>{/if}
 {#if peer}<fieldset><legend>{t('Diagnostic de votre première stratégie','Diagnose your first strategy')}</legend><p>{t('À cet horizon, de combien de points le calcul brut dépasse-t-il Kaplan–Meier dans ECOG 0–1 ? Utilisez les deux résultats de votre carnet (arrondis à deux décimales).','At this horizon, by how many percentage points does the crude calculation exceed Kaplan–Meier in ECOG 0–1? Use the two results in your notebook (rounded to two decimal places).')}</p><label>{t('Écart brut − KM (points)','Crude − KM gap (pp)')} <input inputmode="decimal" bind:value={gap} oninput={()=>{gapChecked=false;frozen='';}} data-testid="investigation-gap"/></label><button class="btn btn-outline" onclick={()=>gapChecked=true} data-testid="investigation-check-gap">{t('Vérifier mon diagnostic','Check my diagnosis')}</button>{#if gapChecked}<p role="status" class="note">{gapCorrect?t('Votre écart correspond aux résultats.','Your gap matches the results.'):t('Reprenez les deux valeurs au même horizon et soustrayez KM au calcul brut.','Use both values at the same horizon and subtract KM from the crude calculation.')} {gapCorrect?t('Le dénominateur fixe du calcul brut ne retire pas les suivis interrompus.','The fixed denominator in the crude calculation does not remove ended follow-up.') : ''}</p>{/if}</fieldset>{/if}
 <div class="top"><button class="btn btn-outline" onclick={()=>goStage(0)}>{t('Essayer une autre stratégie','Try another strategy')}</button><button class="btn btn-primary" onclick={()=>goStage(2)}>{t('Examiner la conclusion','Review conclusion')}</button></div>
 </section>
 {/if}
 </section>
 <section class="workspace" id="ncctg-conclude-workspace" aria-labelledby="ncctg-conclude-heading" hidden={stage!==2} data-testid="investigation-conclude-panel">
 {#if run}
 <h3 id="ncctg-conclude-heading" tabindex="-1" bind:this={concludeHeading}>{t('Examiner la robustesse et conclure','Examine robustness and conclude')}</h3>
 <p>{methodName(run.method)} · {run.day} {t('jours','days')} · Δ = {fmt(100*(value(summaries[0],run.method)-value(summaries[1],run.method)),2)} {t('points','pp')}. {#if run.method==='crude'}{t('Analyse exploratoire uniquement.','Exploratory analysis only.')}{/if}</p>
 {#if !current}<p class="note">{t('Votre stratégie a été modifiée depuis la dernière exécution. Revenez dans Préparer pour l’exécuter, ou restaurez une analyse dans Observer.','Your strategy changed after the last run. Return to Plan to execute it, or restore an analysis in Observe.')}</p>{/if}
 <p>{t('Diagnostic de comparaison','Comparison diagnosis')}: {gapChecked&&gapCorrect?t('vérifié','checked'):t('à vérifier dans Observer','review in Observe')}.</p>
 <label>{t('Fenêtre du log-rank','Log-rank window')} <select bind:value={window} onchange={invalidateReview} data-testid="investigation-window">{#each ['full','180','365','730'] as w}<option value={w}>{w==='full'?t('Suivi complet','Full follow-up'):w+' j/d'}</option>{/each}</select></label>
 <p>χ²(1) = {fmt(test.chi2,3)} · p = {fmt(test.p,5)}. {t('Le log-rank compare les courbes sur cette fenêtre, pas la différence à un jour fixé. Le choix après inspection est exploratoire.','Log-rank compares curves over this window, not the difference at a fixed day. Choosing after inspection is exploratory.')}</p>
 {#if summaries.some(s=>s.risk<10)}<p class="note">{t('Au moins un groupe a moins de 10 sujets à risque à cet horizon : examiner les IC et éviter la surinterprétation. Ce seuil est pédagogique, non universel.','At least one group has fewer than 10 at risk at this horizon: inspect CIs and avoid overinterpretation. This is a teaching alert, not a universal threshold.')}</p>{/if}
 <fieldset data-testid="investigation-sensitivity"><legend>{t('Tester la sensibilité aux suivis interrompus','Test sensitivity to incomplete follow-up')}</legend>
 <label>{t('Horizon de sensibilité','Sensitivity horizon')} <select bind:value={sensitivityDay} onchange={changeSensitivityDay} data-testid="sensitivity-day">{#each horizons as h}<option value={h}>{h} {t('jours','days')}</option>{/each}</select></label>
 <p>{t('Supposez successivement que tous les sujets censurés avant ou au jour choisi sont décédés avant cet horizon, puis que tous ont survécu. Ces bornes descriptives ne sont pas des intervalles de confiance.','Consider all subjects censored by the chosen day as having died by that horizon, then as having survived. These descriptive bounds are not confidence intervals.')}</p>
 <table><thead><tr><th scope="col">ECOG</th><th scope="col">KM</th><th scope="col">{t('Bornes (%)','Bounds (%)')}</th></tr></thead><tbody>{#each bounds as b,i}<tr><th scope="row">{labels[i]}</th><td>{fmt(100*sensitivityKM[i],2)}%</td><td>[{fmt(100*b.lower,2)}; {fmt(100*b.upper,2)}]</td></tr>{/each}</tbody></table>
 <p data-testid="sensitivity-contrast">Δ KM = {fmt(100*(sensitivityKM[0]-sensitivityKM[1]),2)} pp · Δ {t('bornes','bounds')} = [{contrastBounds.map(v=>fmt(100*v,2)).join('; ')}] pp</p>
 <p>{t('Sans hypothèse de censure indépendante, que pouvez-vous défendre à cet horizon ?','Without assuming independent censoring, what can you defend at this horizon?')}</p>
 {#each [['positive',t('Le contraste descriptif reste positif','The descriptive contrast remains positive')],['uncertain',t('Le signe du contraste reste incertain','The contrast sign remains uncertain')],['causal',t('ECOG cause la différence de survie','ECOG causes the survival difference')]] as option}<label><input type="radio" name="sensitivity-choice" value={option[0]} bind:group={sensitivityChoice} onchange={reviewSensitivity}/> {option[1]}</label>{/each}
 {#if sensitivityChoice}<p role="status" data-testid="sensitivity-feedback">{sensitivityChoice==='causal'?t('Non : ces bornes ne contrôlent pas les facteurs de confusion. Examinez plutôt si zéro appartient aux bornes.','No: these bounds do not control confounding. Check whether zero lies within the bounds instead.'):sensitivityCorrect?t('Correct : votre conclusion respecte les issues inconnues après censure. Comparez les horizons avant de figer le rapport.','Correct: your conclusion respects unknown outcomes after censoring. Compare horizons before freezing the report.'):robust?t('La borne inférieure est positive : même le scénario défavorable conserve le signe. Corrigez votre choix.','The lower bound is positive: even the unfavorable scenario preserves the sign. Revise your choice.'):t('Les bornes contiennent zéro : KM positif ne garantit pas le signe sans hypothèse de censure. Corrigez votre choix.','The bounds include zero: positive KM does not guarantee the sign without a censoring assumption. Revise your choice.')}</p>{/if}
 <section data-testid="sensitivity-notebook">
 <h4>{t('Carnet de sensibilité','Sensitivity notebook')}</h4>
 <p>{t('Pour conclure, justifiez un horizon où les bornes restent positives et un autre où elles contiennent zéro. Le dernier choix de chaque horizon est conservé.','To conclude, justify one horizon where the bounds stay positive and another where they include zero. The latest choice at each horizon is retained.')}</p>
 {#if reviewedSensitivities.length}<table><thead><tr><th scope="col">{t('Jour','Day')}</th><th scope="col">Δ {t('bornes (pp)','bounds (pp)')}</th><th scope="col">{t('Votre choix','Your choice')}</th></tr></thead><tbody>{#each reviewedSensitivities as r}<tr><th scope="row">{r.day}</th><td>[{r.contrast.map(v=>fmt(100*v,2)).join('; ')}]</td><td>{sensitivityClaim(r.choice)} · {r.correct?t('Justifié','Justified'):t('À corriger','Revise')}</td></tr>{/each}</tbody></table>{/if}
 <p role="status" data-testid="sensitivity-comparison-status">{comparisonReady?t('Comparaison justifiée : la possibilité de défendre un signe sans hypothèse sur la censure dépend de l’horizon.','Comparison justified: the ability to establish a sign without a censoring assumption depends on the horizon.'):t('Comparaison à compléter : justifiez les deux situations.','Comparison incomplete: justify both situations.')}</p>
 </section>
 </fieldset>
 <label>{t('Argumentez votre choix et interprétez les résultats chiffrés.','Justify your choice and interpret the numerical results.')}<textarea rows="4" bind:value={reason} oninput={invalidateReview} data-testid="investigation-reason"></textarea></label>
 <label>{t('Quelles limites empêchent de conclure à un effet causal ? Que faudrait-il examiner ensuite ?','Which limitations prevent a causal conclusion? What should be examined next?')}<textarea rows="3" bind:value={limits} oninput={invalidateReview} data-testid="investigation-limits"></textarea></label>
 <details><summary>{t('Repères pour relire votre conclusion','Checks for reviewing your conclusion')}</summary><p>{t('ECOG n’est pas une intervention randomisée. La sélection, les autres facteurs pronostiques, la censure et l’absence de validation externe limitent l’interprétation. Un HR ajusté ne démontre pas à lui seul un effet causal.','ECOG is not a randomized intervention. Selection, other prognostic factors, censoring and lack of external validation limit interpretation. An adjusted HR alone does not establish a causal effect.')}</p></details>
 <p>{t('Le rapport final exige une analyse KM effectivement réalisée, la comparaison avec le calcul brut au même horizon, le diagnostic chiffré, deux situations de sensibilité justifiées et une conclusion personnelle. Le texte n’est pas noté automatiquement.','The final report requires an actual KM analysis, comparison with the crude calculation at the same horizon, a numerical diagnosis, two justified sensitivity situations, and a learner conclusion. Text is not automatically graded.')}</p>
 <div class="top"><button class="btn btn-primary" disabled={!canFreeze} onclick={()=>frozen=signature} data-testid="investigation-freeze">{t('Figer ma conclusion relue','Freeze my reviewed conclusion')}</button><button class="btn btn-outline" disabled={!approved} onclick={exportReport} data-testid="investigation-export">{t('Exporter mon investigation','Export my investigation')}</button></div>
 {#if approved}<p role="status">{t('Analyse figée. Toute modification du contexte ou du texte nécessite une nouvelle relecture.','Analysis frozen. Any change to context or text requires a new review.')}</p><a class="btn btn-outline" href={base+'/game/cox/?lang='+$language+'&horizon='+run.day+'&window='+window}>{t('Examiner l’ajustement avec Cox','Investigate adjustment with Cox')}</a>{/if}
 {/if}
 </section>
</section>
<style>
 .investigation{max-width:950px;margin:1.2rem 0}.top{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0}.top h2{flex:1 1 100%;min-width:0;margin-bottom:0}.workspace[hidden]{display:none}.workspace h3[tabindex]{scroll-margin-top:7rem}.workspace h3[tabindex]:focus-visible{outline:2px solid var(--accent-pk);outline-offset:3px}.workspace-nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;margin:1rem 0}.workspace-nav button{min-width:0;white-space:normal;padding:.5rem .3rem;font-size:var(--text-sm)}.workspace-nav button[aria-current]{border:2px solid var(--accent-pk)}.top button{white-space:normal;overflow-wrap:anywhere}button[aria-pressed=true]{border:2px solid var(--accent-pk)}label{display:block;margin:.7rem 0}fieldset{min-width:0;border:1px solid var(--border-strong);padding:.6rem;border-radius:var(--radius)}textarea,select,input[inputmode=decimal]{font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:var(--radius);padding:.5rem;max-width:100%}textarea{display:block;width:100%;box-sizing:border-box}table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}th,td{text-align:left;padding:.4rem .2rem;overflow-wrap:anywhere;border-bottom:1px solid var(--border-subtle)}table[data-testid] th:first-child{width:42%}table[data-testid] td{font-variant-numeric:tabular-nums}svg{display:block;width:100%;max-width:640px;height:auto;background:var(--bg-tertiary);font-size:11px}svg text{fill:var(--text-primary)}.note{padding:.7rem;background:var(--bg-secondary);border-left:3px solid var(--accent-pk)}input[type=range]{width:100%;max-width:100%;display:block}
</style>
