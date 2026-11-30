<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 import data from '$lib/game/ncctg-aggregate.json';
 import {logrankTrace,analysisWindow} from '$lib/game/survivalMethods.js';
 /** @param {'fr'|'en'|undefined} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 /** @type {'full'|'180'|'365'|'730'} */
 export let cutoff='full';
 /** @type {(value:'full'|'180'|'365'|'730')=>void} */
 export let onWindowChange=()=>{};
 export let rememberState=true;
 let index=0,ready=false;
 onMount(()=>{
  if(rememberState){
   const saved=readWorkshopState('logrank');
   cutoff=analysisWindow(saved?.cutoff??cutoff);
   const max=logrankTrace(data.groups[0].counts,data.groups[1].counts,cutoff).rows.length-1;
   index=workshopNumber(saved?.index,index,0,max,true);
  }
  ready=true;
 });
 $: if(ready&&rememberState)rememberWorkshopState('logrank',{index,cutoff});
 $: trace=logrankTrace(data.groups[0].counts,data.groups[1].counts,cutoff);
 $: if(index>=trace.rows.length)index=Math.max(0,trace.rows.length-1);
 $: point=trace.rows[Math.min(index,trace.rows.length-1)];
 $: scale=Math.max(1,point?.d1??0,point?.e??0);
</script>
<div class="viz" data-testid="logrank-workshop" data-workshop-ready={ready}>
 <p class="eyebrow">{t('NCCTG · données agrégées réelles','NCCTG · real aggregate data')}</p>
 <h3>{t('Construire le log-rank, événement par événement','Build the log-rank, event by event')}</h3>
 <label>{t('Fenêtre d’analyse du log-rank','Log-rank analysis window')}<select bind:value={cutoff} on:change={e=>{index=0;onWindowChange(analysisWindow(e.currentTarget.value));}}><option value="full">{t('Suivi complet','Full follow-up')}</option><option value="180">180 {t('jours','days')}</option><option value="365">365 {t('jours','days')}</option><option value="730">730 {t('jours','days')}</option></select></label>
 <p>{t('Dans une analyse tronquée, les patients encore suivis après la borne sont censurés administrativement à cette borne. Les événements à la borne sont inclus. Comparer les fenêtres est une sensibilité exploratoire, pas une recherche de la plus petite valeur p.','In a truncated analysis, participants followed beyond the cutoff are administratively censored at it. Events at the cutoff are included. Comparing windows is exploratory sensitivity analysis, not a search for the smallest p-value.')}</p>
 {#if point}
 <label>{t('Temps d’événement','Event time')} : {point.day} {t('jours','days')}<input type="range" min="0" max={trace.rows.length-1} bind:value={index}/></label>
 <table><caption>{t('Effectifs juste avant le jour sélectionné','Risk sets just before the selected day')}</caption><thead><tr><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('À risque','At risk')}</th><th scope="col">{t('Décès','Deaths')}</th></tr></thead><tbody><tr><th scope="row">ECOG 0–1</th><td>{point.n1}</td><td>{point.d1}</td></tr><tr><th scope="row">ECOG 2–3</th><td>{point.n2}</td><td>{point.d2}</td></tr></tbody></table>
 <svg viewBox="0 0 340 108" role="img" aria-label={t('Décès observés et attendus dans ECOG 0–1','Observed and expected deaths in ECOG 0–1')}>
  <text x="8" y="16">{t('Observés','Observed')} : {fmt(point.d1)}</text><rect x="8" y="23" width={310*point.d1/scale} height="18" class="obs"/>
  <text x="8" y="64">{t('Attendus sous H₀','Expected under H₀')} : {fmt(point.e)}</text><rect x="8" y="71" width={310*point.e/scale} height="18" class="exp"/>
  <text x="8" y="104">0</text><text x="318" y="104" text-anchor="end">{fmt(scale)}</text>
 </svg>
 <p>{t('Attendu = total des décès × part du groupe parmi les sujets à risque.','Expected = total deaths × group share of the risk set.')} {fmt(point.d1+point.d2,0)} × {point.n1}/{point.n1+point.n2} = {fmt(point.e,3)}.</p>
 <p>{t('Cumul jusqu’à ce jour','Cumulative through this day')} : O − E = {fmt(point.oe,3)} ; V = {fmt(point.v,3)}.</p>
 {/if}
 <div class="result"><p>{t('Résultat sur toute la fenêtre choisie','Result over the selected analysis window')}</p><p data-testid="logrank-result">χ²(1) = {trace.chi2===null?'—':fmt(trace.chi2,3)} · p = {trace.p===null?'—':fmt(trace.p,5)}</p><p>O − E = {fmt(trace.oe,3)} ; V = {fmt(trace.v,3)}</p></div>
 <p class="muted">{t('Valeur p approximative obtenue avec la loi du χ² à un degré de liberté. Le test combine les écarts signés et leurs variances, puis élève la somme au carré. Il ne teste pas S(t) à un seul jour, ne donne pas une taille d’effet et ne prouve pas une causalité.','Approximate p-value from the chi-square distribution with one degree of freedom. The test combines signed deviations and their variances, then squares the sum. It does not test S(t) at a single day, quantify an effect size or establish causality.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:4px;margin:.6rem 0;font-size:var(--text-sm)}input,select{min-height:44px;width:100%;max-width:100%;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}select{background:var(--bg-primary);border:1px solid var(--border-strong)}table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--text-sm)}caption{text-align:left;font-weight:600}th,td{text-align:left;padding:.3rem;overflow-wrap:break-word;border-bottom:1px solid var(--border-subtle)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:11px var(--font-mono)}.obs{fill:var(--accent-pk)}.exp{fill:var(--text-secondary)}.result{padding:.5rem;background:var(--bg-secondary)}.result p{margin:.3rem 0}.result p[data-testid]{font-weight:700}
</style>
