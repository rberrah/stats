<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 import data from '$lib/game/wisconsin-roc.json';
 import {roc,atThreshold} from '$lib/game/roc.js';
 import {decisionProjection,chooseThreshold,wilson95} from '$lib/game/diagnosticDecision.js';
 /** @param {'fr'|'en'|undefined} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=1)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 const r=roc(data.bins);
 let index=r.points.indexOf(atThreshold(r,15)), prevalence=10, cost=10;
 /** @type {'sensitivity'|'specificity'|'loss'} */
 let objective='sensitivity';
 let ready=false;
 onMount(()=>{
  const saved=readWorkshopState('diagnostic-decision');
  index=workshopNumber(saved?.index,index,0,r.points.length-1,true);
  prevalence=workshopNumber(saved?.prevalence,prevalence,1,50,true);
  cost=workshopNumber(saved?.cost,cost,1,50,true);
  const goal=saved?.objective;
  if(goal==='sensitivity'||goal==='specificity'||goal==='loss')objective=goal;
  ready=true;
 });
 $: if(ready)rememberWorkshopState('diagnostic-decision',{index,prevalence,cost,objective});
 $: point=r.points[index];
 $: projection=decisionProjection(point,prevalence/100,cost);
 $: optimum=chooseThreshold(r.points,objective,prevalence/100,cost);
 $: seCI=wilson95(point.tp,r.P);
 $: spCI=wilson95(point.tn,r.N);
</script>
<div class="viz" data-testid="diagnostic-decision-workshop" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Wisconsin · données agrégées réelles / scénarios fictifs','Wisconsin · real aggregate data / hypothetical scenarios')}</p>
 <h3>{t('Un même score, plusieurs décisions','One score, several decisions')}</h3>
 <label>{t('Objectif défini avant le choix du seuil','Objective defined before cutoff selection')}<select aria-label={t('Objectif diagnostique','Diagnostic objective')} bind:value={objective}><option value="sensitivity">{t('Se ≥ 90 %, puis maximiser Sp','Se ≥ 90%, then maximize Sp')}</option><option value="specificity">{t('Sp ≥ 95 %, puis maximiser Se','Sp ≥ 95%, then maximize Se')}</option><option value="loss">{t('Minimiser la perte attendue','Minimize expected loss')}</option></select></label>
 <label>{t('Prévalence hypothétique','Hypothetical prevalence')} : {prevalence}%<input aria-label={t('Prévalence hypothétique','Hypothetical prevalence')} type="range" min="1" max="50" bind:value={prevalence}/></label>
 <label>{t('Coût d’un FN / coût d’un FP','FN cost / FP cost')} : {cost}<input aria-label={t('Coût relatif FN','Relative FN cost')} type="range" min="1" max="50" bind:value={cost}/></label>
 <label>{t('Seuil empirique testé','Trial empirical cutoff')} : {point.threshold===null?t('aucun positif','none positive'):fmt(point.threshold,3)}<input aria-label={t('Seuil empirique testé','Trial empirical cutoff')} type="range" min="0" max={r.points.length-1} bind:value={index}/></label>
 <p data-testid="decision-optimum">{t('Seuil optimal selon le critère choisi','Optimal cutoff under selected criterion')}: {optimum.point.threshold===null?t('aucun positif','none positive'):fmt(optimum.point.threshold,3)}.</p>
 <button class="btn btn-outline" on:click={()=>index=optimum.index}>{t('Appliquer ce seuil','Apply this cutoff')}</button>
 <table><caption>{t('Conséquences attendues pour 1 000 personnes (pas des observations)','Expected consequences per 1,000 people (not observations)')}</caption><thead><tr><th scope="col">{t('Indicateur','Measure')}</th><th scope="col">{t('Testé','Trial')}</th><th scope="col">{t('Optimal','Optimal')}</th></tr></thead><tbody>
 <tr><th scope="row">{t('Vrais positifs','True positives')}</th><td>{fmt(projection.tp)}</td><td>{fmt(optimum.projection.tp)}</td></tr>
 <tr><th scope="row">{t('Faux négatifs','False negatives')}</th><td>{fmt(projection.fn)}</td><td>{fmt(optimum.projection.fn)}</td></tr>
 <tr><th scope="row">{t('Faux positifs','False positives')}</th><td>{fmt(projection.fp)}</td><td>{fmt(optimum.projection.fp)}</td></tr>
 <tr><th scope="row">{t('Vrais négatifs','True negatives')}</th><td>{fmt(projection.tn)}</td><td>{fmt(optimum.projection.tn)}</td></tr>
 <tr><th scope="row">{t('Perte attendue','Expected loss')}</th><td>{fmt(projection.loss)}</td><td>{fmt(optimum.projection.loss)}</td></tr>
 </tbody></table>
 <svg viewBox="0 0 340 118" role="img" aria-label={t('Comparaison des faux négatifs et faux positifs attendus pour 1000','Comparison of expected false negatives and false positives per 1000')}>
 <text x="8" y="12">{t('Seuil testé','Trial cutoff')}</text><rect x="8" y="18" width={320*projection.fn/1000} height="20" class="fn"/><rect x={8+320*projection.fn/1000} y="18" width={320*projection.fp/1000} height="20" class="fp"/>
 <text x="8" y="57">{t('Seuil optimal','Optimal cutoff')}</text><rect x="8" y="63" width={320*optimum.projection.fn/1000} height="20" class="fn"/><rect x={8+320*optimum.projection.fn/1000} y="63" width={320*optimum.projection.fp/1000} height="20" class="fp"/>
 <line x1="8" x2="328" y1="96" y2="96" stroke="currentColor"/>{#each [0,500,1000] as v}<text x={8+320*v/1000} y="110" text-anchor={v===0?'start':v===1000?'end':'middle'}>{v}</text>{/each}
 </svg>
 <p><span class="legend fn"></span> {t('FN','FN')} · <span class="legend fp"></span> FP. {t('Échelle commune : 0–1 000.','Common scale: 0–1,000.')}</p>
 <p data-testid="decision-auc">AUC = {fmt(r.auc,4)} · Se = {fmt(100*point.se)}% · Sp = {fmt(100*point.sp)}%.</p>
 <p>{t('IC Wilson 95 % descriptifs au seuil testé','Descriptive Wilson 95% CIs at trial cutoff')}: Se [{fmt(seCI[0]*100)} ; {fmt(seCI[1]*100)}]% · Sp [{fmt(spCI[0]*100)} ; {fmt(spCI[1]*100)}]%.</p>
 <p>{t('La perte = FP + coût relatif × FN. Elle n’est pas un coût monétaire ni une utilité clinique mesurée. Les contraintes et coûts sont fictifs. L’optimum sous contrainte n’est pas nécessairement celui de perte minimale.','Loss = FP + relative cost × FN. It is not monetary cost or measured clinical utility. Constraints and costs are hypothetical. A constrained optimum need not minimize loss.')}</p>
 <p class="muted">{t('Les mesures de Se/Sp proviennent des mêmes 569 observations utilisées pour choisir le seuil. Les IC ne corrigent pas cette sélection. Les scénarios supposent Se/Sp transportables ; aucune validation externe, calibration ou recommandation diagnostique.','Sensitivity and specificity come from the same 569 observations used to select the cutoff. The intervals do not adjust for selection. Scenarios assume transportable accuracy; no external validation, calibration or diagnostic recommendation.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:4px;margin:.6rem 0;font-size:var(--text-sm)}input,select{min-height:44px;width:100%;max-width:100%;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}select{background:var(--bg-primary);border:1px solid var(--border-strong)}button{min-height:44px;white-space:normal}table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}caption{text-align:left;font-weight:600}th,td{text-align:left;padding:.3rem .2rem;overflow-wrap:break-word;border-bottom:1px solid var(--border-subtle)}th:first-child{width:46%}svg{width:100%;height:auto;color:var(--text-secondary)}svg text{fill:var(--text-primary);font:10px var(--font-mono)}.fn{fill:var(--accent-pd);background:var(--accent-pd)}.fp{fill:var(--accent-pk);background:var(--accent-pk)}.legend{display:inline-block;width:.8rem;height:.8rem;border:1px solid var(--text-secondary)}
</style>
