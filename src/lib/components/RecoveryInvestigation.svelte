<script>
 // @ts-nocheck
 import {onMount,tick} from 'svelte';
 import {language} from '$lib/preferences.js';
 import {recovery,effects,published,benefitThreshold} from '$lib/game/recovery.js';
 import {contingency} from '$lib/tools/contingency.js';
 const t=(fr,en)=>$language==='en'?en:fr;
 const fmt=(n,d=2)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
 const levels={'90':1.644853626951,'95':1.959963984540054,'99':2.575829303549};
 const table=contingency([recovery.treated,recovery.nt-recovery.treated,recovery.control,recovery.nc-recovery.control]);
 const key='stats-recovery-investigation-v1';
 const methodName=m=>m==='pearson'?t('Risques par groupe + Pearson','Group risks + Pearson'):m==='fisher'?t('Risques par groupe + Fisher','Group risks + Fisher'):m==='pooled'?t('Dénominateur commun','Common denominator'):t('Rapport de taux ajusté','Adjusted rate ratio');
 const validMethod=m=>['pearson','fisher','pooled','adjusted'].includes(m);
 const validRun=r=>r&&validMethod(r.method)&&Object.hasOwn(levels,r.level)&&[.5,3,6].includes(r.margin)&&typeof r.prediction==='string'&&r.prediction.trim();
 let stage=$state(0),method=$state(''),level=$state('95'),margin=$state(3),prediction=$state(''),history=$state([]),active=$state(-1),reason=$state(''),limits=$state(''),judgment=$state(''),checked=$state(false),frozen=$state(''),ready=$state(false);
 let h0=$state(null),h1=$state(null),h2=$state(null);
 let run=$derived(history[active]??null);
 let valid=$derived(run&&['pearson','fisher'].includes(run.method));
 let estimates=$derived(run?effects(levels[run.level]):null);
 let benefit=$derived(run?benefitThreshold(estimates,run.margin):null);
 let wrong=$derived(run?.method==='pooled');
 let total=recovery.nt+recovery.nc;
 let observed=$derived(run&&run.method!=='adjusted'?(wrong?[recovery.treated/total,recovery.control/total]:[estimates.p,estimates.q]):[]);
 let comparison=$derived(history.findLast((r,i)=>i!==active&&['pearson','fisher'].includes(r.method)&&r.level!==run?.level)??history.findLast((r,i)=>i!==active&&['pearson','fisher'].includes(r.method)));
 let revised=$derived(Boolean(valid&&comparison&&comparison.level!==run.level)||Boolean(valid&&history.some(r=>r.method==='pooled'||r.method==='adjusted')));
 let current=$derived(Boolean(run&&method===run.method&&level===run.level&&margin===run.margin&&prediction===run.prediction));
 let pvalue=$derived(valid?(run.method==='pearson'?table.pearsonP:table.fisherP):null);
 let canFreeze=$derived(Boolean(current&&valid&&revised&&checked&&judgment==='distinct'&&reason.trim()&&limits.trim()));
 let signature=$derived(JSON.stringify([active,history.length,reason,limits,judgment]));
 let approved=$derived(canFreeze&&frozen===signature);
 async function go(n){if(n&&!run)return;stage=n;await tick();const h=[h0,h1,h2][n];if(h){h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:'instant'});}}
 function invalidate(){frozen='';}
 function execute(){if(!validMethod(method)||!prediction.trim())return;history=[...history,{method,level,margin,prediction}].slice(-24);active=history.length-1;checked=false;judgment='';invalidate();go(1);}
 function restore(i){const r=history[i];if(!r)return;active=i;method=r.method;level=r.level;margin=r.margin;prediction=r.prediction;checked=false;judgment='';invalidate();}
 function reset(){method='';level='95';margin=3;prediction='';history=[];active=-1;reason='';limits='';judgment='';checked=false;invalidate();go(0);}
 onMount(()=>{try{const d=JSON.parse(localStorage.getItem(key)||'null');if(d){history=Array.isArray(d.history)?d.history.filter(validRun).slice(-24):[];active=Number.isInteger(d.active)&&d.active>=0&&d.active<history.length?d.active:history.length-1;method=validMethod(d.method)?d.method:'';level=Object.hasOwn(levels,d.level)?d.level:'95';margin=[.5,3,6].includes(d.margin)?d.margin:3;prediction=typeof d.prediction==='string'?d.prediction:'';stage=history.length&&[1,2].includes(d.stage)?d.stage:0;reason=typeof d.reason==='string'?d.reason:'';limits=typeof d.limits==='string'?d.limits:'';judgment=['distinct','same'].includes(d.judgment)?d.judgment:'';checked=d.checked===true;frozen=typeof d.frozen==='string'?d.frozen:'';}}catch{}ready=true;});
 $effect(()=>{const snapshot={stage,method,level,margin,prediction,history,active,reason,limits,judgment,checked,frozen};if(ready)try{localStorage.setItem(key,JSON.stringify(snapshot))}catch{}});
 function report(){
  if(!approved)return;
  const lines=['RECOVERY — '+t('investigation pédagogique','educational investigation'),'DOI 10.1056/NEJMoa2021436','482/2104; 1110/4321; 28 d',...history.map((r,i)=>{const e=effects(levels[r.level]);return '#'+(i+1)+' '+methodName(r.method)+' | CI '+r.level+'% | '+r.prediction+' | '+(r.method==='adjusted'?'not reconstructible':r.method==='pooled'?'invalid risks: '+fmt(100*recovery.treated/total)+'% / '+fmt(100*recovery.control/total)+'%':'RR '+fmt(e.rr,3)+' ['+e.rrCI.map(v=>fmt(v,3)).join('; ')+']; RD '+fmt(e.rd*100)+' pp');}),'Selected #'+(active+1)+' | '+methodName(run.method)+' | RR '+fmt(estimates.rr,3)+' | CI '+run.level+'% ['+estimates.rrCI.map(v=>fmt(v,3)).join('; ')+']','RD '+fmt(100*estimates.rd)+' pp | CI ['+estimates.rdCI.map(v=>fmt(100*v)).join('; ')+'] | p='+fmt(pvalue,4),'Hypothetical margin '+fmt(run.margin,1)+' pp: '+benefit.decision,'Published age-adjusted rate ratio 0.83 [0.75; 0.93], distinct estimand; not refitted.',reason,limits,t('Risques de décès observés, données agrégées. Pas de temps individuels, d’ajustement ou de reconstitution de censure. Seuil fictif. Texte autoévalué, non certifié.','Observed death risks, aggregate data. No individual times, adjustment or reconstructed censoring. Fictional margin. Self-reviewed text, not certified.')];
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='RECOVERY-investigation-'+$language+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
</script>
<section class="card investigation" data-testid="recovery-investigation" data-ready={ready}>
 <div class="top"><h2>{t('Mission : mesurer le bénéfice du traitement','Mission: measure treatment benefit')}</h2><button class="btn btn-outline" onclick={reset} data-testid="rec-reset">{t('Recommencer l’investigation','Reset investigation')}</button></div>
 <p>{t('En 2020, une équipe souhaite savoir si l’assignation à la dexaméthasone réduit la mortalité à 28 jours chez les patients hospitalisés. Quelle conclusion peut-elle défendre avec les seuls effectifs publiés ?','In 2020, a team wants to know whether assignment to dexamethasone reduces 28-day mortality in hospitalized patients. What conclusion can it defend from published counts alone?')}</p>
 <nav aria-label={t('Étapes de l’investigation','Investigation stages')} class="nav">{#each [t('Préparer','Plan'),t('Observer','Observe'),t('Conclure','Conclude')] as title,i}<button class="btn btn-outline" aria-current={stage===i?'step':undefined} aria-controls={'rec-panel-'+i} disabled={i>0&&!run} onclick={()=>go(i)} data-testid={'rec-stage-'+i}>{i+1}. {title}</button>{/each}</nav>
 <section hidden={stage!==0} id="rec-panel-0" aria-labelledby="rec-plan-heading">
 <h3 id="rec-plan-heading" tabindex="-1" bind:this={h0}>{t('Construire une stratégie','Build a strategy')}</h3>
 <p>{t('Deux groupes randomisés indépendants. Les effectifs ci-dessous sont les décès observés et les patients assignés ; aucun dossier individuel n’est disponible.','Two independent randomized groups. The counts below are observed deaths and assigned patients; no individual records are available.')}</p>
 <table><thead><tr><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('Décès','Deaths')}</th><th scope="col">N</th></tr></thead><tbody><tr><th scope="row">Dex.</th><td>{recovery.treated}</td><td>{recovery.nt}</td></tr><tr><th scope="row">{t('Soins usuels','Usual care')}</th><td>{recovery.control}</td><td>{recovery.nc}</td></tr></tbody></table>
 <fieldset><legend>{t('Analyse à essayer','Analysis to try')}</legend>
 {#each ['pearson','fisher','pooled','adjusted'] as m}<label><input type="radio" name="rec-invest-method" value={m} bind:group={method} onchange={invalidate}/> {methodName(m)}</label>{/each}</fieldset>
 <label>{t('Niveau de confiance à essayer','Confidence level to try')} <select bind:value={level} onchange={invalidate} data-testid="rec-level">{#each ['90','95','99'] as l}<option value={l}>{l}%</option>{/each}</select></label>
 <label>{t('Bénéfice minimal hypothétique (points)','Hypothetical minimum benefit (pp)')} <select bind:value={margin} onchange={invalidate} data-testid="rec-margin">{#each [.5,3,6] as m}<option value={m}>{fmt(m,1)}</option>{/each}</select></label>
 <p class="muted">{t('Seuil fictif pour l’expérience, pas un critère du protocole ni une recommandation clinique.','Fictional teaching margin, not a trial protocol criterion or clinical recommendation.')}</p>
 <label>{t('Prédisez le sens de l’effet et ce que votre méthode permettra de conclure.','Predict the effect direction and what your method will allow you to conclude.')}<textarea rows="3" bind:value={prediction} oninput={invalidate} data-testid="rec-prediction"></textarea></label>
 <button class="btn btn-primary" disabled={!method||!prediction.trim()} onclick={execute} data-testid="rec-run">{t('Exécuter l’analyse','Run analysis')}</button>
 </section>
 <section hidden={stage!==1} id="rec-panel-1" aria-labelledby="rec-observe-heading">
 {#if run}<h3 id="rec-observe-heading" tabindex="-1" bind:this={h1}>{t('Observer et réviser','Observe and revise')}</h3>
 <div class="top">{#each history as r,i}<button class="btn btn-outline" aria-pressed={i===active} onclick={()=>restore(i)}>#{i+1} · {methodName(r.method)} · {r.level}%</button>{/each}</div>
 <h4>{methodName(run.method)} · {run.level}%</h4>
 {#if !current}<p class="note">{t('Paramètres modifiés : résultat archivé.','Parameters changed: archived result.')}</p>{/if}
 {#if run.method==='adjusted'}<p class="note" data-testid="rec-unavailable">{t('Calcul impossible : les quatre effectifs ne contiennent ni âge, ni temps d’événement, ni censure. Aucun rapport de taux ajusté n’a été estimé.','Calculation unavailable: the four counts contain neither age, event times nor censoring. No adjusted rate ratio was fitted.')}</p>
 {:else}<div data-testid="rec-result"><p>{wrong?t('Parts de l’effectif total, et non risques par groupe','Shares of total enrollment, not group risks'):t('Risques de décès observés','Observed death risks')}</p>
 {#each observed as v,i}<div>{i===0?'Dex.':t('Soins usuels','Usual care')} — {fmt(v*100)}%</div><div class="bar"><span style:width={v*100+'%'}></span></div>{/each}
 <p class="muted">{t('Échelle commune 0–100 %.','Common 0–100% scale.')}</p>
 {#if wrong}<p data-testid="rec-invalid" class="note">{t('Le quotient des deux parts est','The ratio of the two shares is')} {fmt(observed[0]/observed[1],3)}. {t('Ce n’est pas un RR : les groupes ont des tailles différentes. Le dénominateur commun compare des nombres de décès et non des risques.','This is not a risk ratio: group sizes differ. A common denominator compares death counts rather than risks.')}</p>
 {:else}<table><thead><tr><th scope="col">{t('Mesure','Measure')}</th><th scope="col">{t('Estimation','Estimate')}</th><th scope="col">IC/CI {run.level}%</th></tr></thead><tbody><tr><th scope="row">RR</th><td>{fmt(estimates.rr,3)}</td><td>{estimates.rrCI.map(v=>fmt(v,3)).join(' ; ')}</td></tr><tr><th scope="row">RD (pp)</th><td>{fmt(estimates.rd*100)}</td><td>{estimates.rdCI.map(v=>fmt(v*100)).join(' ; ')}</td></tr></tbody></table>
 <p data-testid="rec-p">p = {fmt(pvalue,4)} · NNT ≈ {estimates.nnt}.</p>
 <p data-testid="rec-benefit">{t('Bénéfice absolu','Absolute benefit')} {fmt(benefit.benefit)} pp [{fmt(benefit.lo)} ; {fmt(benefit.hi)}] · {t('seuil fictif','fictional margin')} {fmt(run.margin,1)} pp : {benefit.decision==='supports'?t('IC entièrement au-dessus du seuil','CI entirely above threshold'):benefit.decision==='below'?t('IC entièrement sous le seuil','CI entirely below threshold'):t('IC compatible avec les deux possibilités','CI compatible with both possibilities')}.</p>
 <p>{t('IC asymptotiques non ajustés ; NNT brut approximatif, pas une constante du médicament.','Unadjusted large-sample CIs; approximate crude NNT, not a drug constant.')}</p>{/if}</div>{/if}
 {#if comparison&&valid}<p data-testid="rec-compare">{t('Autre analyse','Other analysis')} : {methodName(comparison.method)} · {comparison.level}% · RR [{effects(levels[comparison.level]).rrCI.map(v=>fmt(v,3)).join(' ; ')}]. {t('Changer le niveau de confiance ne change pas l’effet estimé.','Changing confidence level does not change the estimated effect.')}</p>{/if}
 <div class="top"><button class="btn btn-outline" onclick={()=>go(0)}>{t('Essayer une autre stratégie','Try another strategy')}</button><button class="btn btn-primary" onclick={()=>go(2)}>{t('Examiner la conclusion','Review conclusion')}</button></div>{/if}
 </section>
 <section hidden={stage!==2} id="rec-panel-2" aria-labelledby="rec-conclude-heading">
 {#if run}<h3 id="rec-conclude-heading" tabindex="-1" bind:this={h2}>{t('Confronter à la publication','Compare with the publication')}</h3>
 {#if valid}<p>RR {fmt(estimates.rr,3)} · {run.level}% IC/CI [{estimates.rrCI.map(v=>fmt(v,3)).join(' ; ')}] · p {fmt(pvalue,4)}</p>{:else}<p class="note">{t('Analyse exploratoire non utilisable comme estimation finale.','Exploratory analysis unsuitable as final estimate.')}</p>{/if}
 <p>{t('Les auteurs rapportent un rapport de taux ajusté sur l’âge de','The authors report an age-adjusted rate ratio of')} {fmt(published[0].estimate)} [{fmt(published[0].lo)} ; {fmt(published[0].hi)}] (95% IC/CI). {t('Résultat publié, pas recalculé.','Published result, not refitted.')}</p>
 <fieldset><legend>{t('Ces résultats estiment-ils la même quantité ?','Do these results estimate the same quantity?')}</legend><label><input type="radio" name="rec-judgment" value="same" bind:group={judgment} onchange={()=>{checked=false;invalidate();}}/> {t('Oui, mêmes estimands','Yes, same estimands')}</label><label><input type="radio" name="rec-judgment" value="distinct" bind:group={judgment} onchange={()=>{checked=false;invalidate();}}/> {t('Non, risque brut et rapport de taux ajusté','No, crude risk and adjusted rate ratio')}</label><button class="btn btn-outline" disabled={!judgment} onclick={()=>checked=true} data-testid="rec-check">{t('Vérifier','Check comparison')}</button>{#if checked}<p role="status" class="note">{judgment==='distinct'?t('Exact : risques cumulés et analyse temporelle ajustée ne sont pas interchangeables.','Correct: cumulative risks and adjusted time-to-event analysis are not interchangeable.'):t('Comparez les dénominateurs et l’information temporelle nécessaire.','Compare the denominators and the time information required.')}</p>{/if}</fieldset>
 <label>{t('Votre interprétation chiffrée','Your numerical interpretation')}<textarea rows="3" bind:value={reason} oninput={invalidate} data-testid="rec-reason"></textarea></label>
 <label>{t('Limites : suivi, randomisation, transportabilité et sous-groupes','Limitations: follow-up, randomization, transportability and subgroups')}<textarea rows="3" bind:value={limits} oninput={invalidate} data-testid="rec-limits"></textarea></label>
 <details><summary>{t('Repères de relecture','Review notes')}</summary><p>{t('Essai ouvert, formulaires complets à 98,8 % et 99,0 %. L’assignation randomisée soutient l’interprétation causale dans la population étudiée ; les décès observés ne reconstituent pas la censure. Les sous-groupes publiés ne sont pas des essais indépendants.','Open-label trial, forms complete for 98.8% and 99.0%. Random assignment supports causal interpretation in the studied population; observed deaths do not reconstruct censoring. Published subgroups are not independent trials.')}</p></details>
 <p>{t('Pour figer : analyse brute valide, essai d’une stratégie incompatible ou autre niveau de confiance, distinction des estimands, conclusion et limites personnelles. Texte autoévalué.','To freeze: valid crude analysis, incompatible strategy or another confidence level tried, estimand distinction, personal conclusion and limits. Self-reviewed text.')}</p>
 <div class="top"><button class="btn btn-primary" disabled={!canFreeze} onclick={()=>frozen=signature} data-testid="rec-freeze">{t('Figer ma conclusion','Freeze conclusion')}</button><button class="btn btn-outline" disabled={!approved} onclick={report} data-testid="rec-export">{t('Exporter mon investigation','Export investigation')}</button></div>
 {/if}
 </section>
</section>
<style>
 .investigation{max-width:950px;margin:1.2rem 0}.top{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:.8rem 0}.top h2{flex:1 1 100%;min-width:0}.top button{white-space:normal;overflow-wrap:anywhere}section[hidden]{display:none}.nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;margin:1rem 0}.nav button{min-width:0;white-space:normal;padding:.5rem .3rem;font-size:var(--text-sm)}button[aria-current],button[aria-pressed=true]{border:2px solid var(--accent-pk)}h3[tabindex]{scroll-margin-top:7rem}label{display:block;margin:.7rem 0}fieldset{min-width:0;border:1px solid var(--border-strong);padding:.6rem;border-radius:var(--radius)}textarea,select{font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:var(--radius);padding:.5rem;max-width:100%}textarea{display:block;width:100%;box-sizing:border-box}table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}th,td{text-align:left;padding:.4rem .2rem;overflow-wrap:anywhere;border-bottom:1px solid var(--border-subtle)}.bar{height:.65rem;background:var(--bg-secondary);border:1px solid var(--border-subtle);margin-bottom:.5rem}.bar span{display:block;height:100%;background:var(--accent-pk)}.note{padding:.7rem;background:var(--bg-secondary);border-left:3px solid var(--accent-pk)}
</style>