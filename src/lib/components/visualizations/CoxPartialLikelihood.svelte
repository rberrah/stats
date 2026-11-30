<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 import data from '$lib/game/ncctg-aggregate.json';
 import {logrankTrace} from '$lib/game/survivalMethods.js';
 import {coxEvent,coxAt,fitBinaryCox} from '$lib/game/coxTeaching.js';
 /** @param {'fr'|'en'|undefined} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=3)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 const trace=logrankTrace(data.groups[0].counts,data.groups[1].counts,'full');
 const rows=trace.rows,fit=fitBinaryCox(rows);
 const min=-1.5,max=2;
 let beta=0,index=0,ready=false;
 onMount(()=>{
  const saved=readWorkshopState('cox-partial');
  beta=workshopNumber(saved?.beta,beta,min,max);
  index=workshopNumber(saved?.index,index,0,rows.length-1,true);
  ready=true;
 });
 $: if(ready)rememberWorkshopState('cox-partial',{beta,index});
 $: row=rows[index];
 $: event=coxEvent(row,beta);
 $: trial=coxAt(rows,beta);
 const curve=Array.from({length:141},(_,i)=>coxAt(rows,min+(max-min)*i/140));
 const peak=fit?.logLik??Math.max(...curve.map(p=>p.logLik));
 const bottom=Math.floor(Math.min(...curve.map(p=>p.logLik-peak))/10)*10;
 /** @param {number} b */
 const x=b=>40+(b-min)/(max-min)*280;
 /** @param {number} ll */
 const y=ll=>14+128*(ll-peak)/(bottom||-1);
 const path=curve.map((p,i)=>(i?'L':'M')+x(p.beta)+' '+y(p.logLik)).join(' ');
</script>
<div class="viz" data-testid="cox-partial-workshop" data-workshop-ready={ready}>
 <p class="eyebrow">{t('NCCTG · données agrégées réelles · modèle ECOG seul','NCCTG · real aggregate data · ECOG-only model')}</p>
 <h3>{t('Comment Cox estime β','How Cox estimates β')}</h3>
 <p>{t('À chaque décès, le modèle attribue aux sujets encore à risque un poids exp(βx). Le poids du groupe ECOG 2–3 est exp(β), celui de la référence vaut 1.','At each death, the model assigns weight exp(βx) to participants still at risk. ECOG 2–3 has weight exp(β), the reference has weight 1.')}</p>
 <label>{t('Coefficient β testé','Trial coefficient β')} : {fmt(beta,2)}<input aria-label={t('Coefficient β testé','Trial coefficient β')} type="range" min={min} max={max} step="0.01" bind:value={beta}/></label>
 <div class="actions"><button class="btn btn-outline" on:click={()=>beta=0}>{t('Hypothèse nulle β=0','Null hypothesis β=0')}</button>
 {#if fit}<button class="btn btn-outline" on:click={()=>beta=Math.round(fit.beta*100)/100}>{t('Approcher le maximum','Move near the maximum')}</button>{/if}</div>
 <label>{t('Jour d’événement','Event day')} : {row.day}<input aria-label={t('Jour d’événement','Event day')} type="range" min="0" max={rows.length-1} bind:value={index}/></label>
 <table><caption>{t('Ensemble à risque juste avant cet événement','Risk set just before this event')}</caption><thead><tr><th scope="col">ECOG</th><th scope="col">{t('À risque','At risk')}</th><th scope="col">{t('Décès','Deaths')}</th><th scope="col">{t('Poids / sujet','Weight / subject')}</th></tr></thead><tbody><tr><th scope="row">0–1</th><td>{row.n1}</td><td>{row.d1}</td><td>1</td></tr><tr><th scope="row">2–3</th><td>{row.n2}</td><td>{row.d2}</td><td>{fmt(trial.hr,2)}</td></tr></tbody></table>
 <svg viewBox="0 0 340 78" role="img" aria-label={t('Part pondérée du groupe ECOG 2–3 dans l’ensemble à risque','Weighted share of ECOG 2–3 in the risk set')}>
  <rect x="10" y="12" width={320*(1-event.p)} height="24" class="reference"/>
  <rect x={10+320*(1-event.p)} y="12" width={320*event.p} height="24" class="comparison"/>
  <text x="10" y="53">0–1 : {fmt(100*(1-event.p),1)}%</text><text x="330" y="69" text-anchor="end">2–3 : {fmt(100*event.p,1)}%</text>
 </svg>
 <p>{t('Décès attendus dans ECOG 2–3 selon les poids de Cox (Breslow)','Expected deaths in ECOG 2–3 under Cox weights (Breslow)')}: {fmt(event.expected)}. {t('Contribution au score','Score contribution')} = {fmt(event.score)}.</p>
 <h4>{t('Vraisemblance partielle sur les 164 décès','Partial likelihood across all 164 deaths')}</h4>
 <svg viewBox="0 0 340 184" role="img" aria-label={t('Log-vraisemblance partielle relative en fonction de bêta','Relative partial log-likelihood versus beta')}>
  {#each [0,.5,1] as fraction}<line x1="40" x2="320" y1={14+128*fraction} y2={14+128*fraction} class="grid"/><text x="35" y={18+128*fraction} text-anchor="end">{fmt(bottom*fraction,0)}</text>{/each}
  <path d={path} class="curve"/>
  <line x1={x(beta)} x2={x(beta)} y1="14" y2="142" class="guide"/>
  <circle cx={x(beta)} cy={y(trial.logLik)} r="4.5" class="comparison"/>
  {#if fit}<circle cx={x(fit.beta)} cy={y(fit.logLik)} r="4" class="best"/>{/if}
  {#each [-1.5,0,1,2] as b}<text x={x(b)} y="161" text-anchor="middle">{fmt(b,1)}</text>{/each}
  <text x="180" y="180" text-anchor="middle">β</text>
 </svg>
 <p>{t('Ordonnée : ℓ(β) − maximum. Le point plein suit le curseur ; le cercle vide repère le maximum.','Vertical axis: ℓ(β) − maximum. Filled point follows the slider; open circle marks the maximum.')}</p>
 <div class="result">
 <p data-testid="cox-trial"><strong>HR = {fmt(trial.hr)} · U(β) = {fmt(trial.score)} · Δℓ = {fmt(trial.logLik-peak)}</strong></p>
 <p>{Math.abs(trial.score)<.05?t('Près du maximum : score proche de zéro.','Near the maximum: score close to zero.'):trial.score>0?t('Le score est positif : augmenter β augmente localement la log-vraisemblance.','Positive score: increasing β locally increases log-likelihood.'):t('Le score est négatif : diminuer β augmente localement la log-vraisemblance.','Negative score: decreasing β locally increases log-likelihood.')}</p>
 {#if fit}<p data-testid="cox-optimum">{t('Maximum calculé (racine du score)','Calculated maximum (score root)')}: β = {fmt(fit.beta)} · HR = {fmt(fit.hr)} · {t('IC95 % de Wald','Wald 95% CI')} [{fmt(fit.lo)} ; {fmt(fit.hi)}].</p>{/if}
 </div>
 <p>{t('À β=0, le score est la somme des décès observés moins attendus dans ECOG 2–3 : même numérateur signé que le log-rank de ce groupe. En présence de décès ex æquo, la variance hypergéométrique du log-rank diffère de l’information de Breslow. Le maximum ne valide ni PH ni la censure.','At β=0 the score sums observed minus expected deaths in ECOG 2–3: the same signed numerator as log-rank for this group. With tied deaths, the hypergeometric log-rank variance differs from Breslow information. The maximum validates neither PH nor censoring.')}</p>
 <p class="muted">{t('Réanalyse non ajustée, sur le suivi complet des 227 patients. Cette estimation n’utilise pas les covariables individuelles d’âge et de sexe. Le Game Cox compare les modèles ajustés séparément.','Unadjusted reanalysis over full follow-up of 227 participants. This estimate does not use individual age or sex covariates. The Cox Game separately compares adjusted models.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:4px;margin:.6rem 0;font-size:var(--text-sm)}input{min-height:44px;width:100%;max-width:100%;accent-color:var(--accent-pk)}.actions{display:flex;flex-wrap:wrap;gap:.4rem}button{min-height:44px;white-space:normal}table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}caption{text-align:left;font-weight:600}th,td{text-align:left;padding:.3rem .2rem;overflow-wrap:break-word;border-bottom:1px solid var(--border-subtle)}svg{display:block;width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.reference{fill:var(--text-secondary)}.comparison{fill:var(--accent-pk)}.grid{stroke:var(--border-subtle)}.guide{stroke:var(--text-secondary);stroke-dasharray:3 3}.curve{fill:none;stroke:var(--accent-pk);stroke-width:2.5}.best{fill:var(--bg-tertiary);stroke:var(--text-primary);stroke-width:2}.result{padding:.5rem;background:var(--bg-secondary)}.result p{margin:.35rem 0}
</style>
