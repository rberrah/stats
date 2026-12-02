<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');

 import {before,after,observedPair,pairingScenario} from '$lib/content/regressionPairing.js';
 let rho=.5,ready=false;
 onMount(()=>{rho=workshopNumber(readWorkshopState('pairing-mechanism')?.rho,rho,-1,1);ready=true;});
 $: if(ready)rememberWorkshopState('pairing-mechanism',{rho});
 $: scenario=pairingScenario(rho);
 const Y=(/** @type {number} */ v)=>145-(v-1.6)/1.4*120;
 const X=(/** @type {number} */ v)=>30+(v+1.1)/2.2*280;
</script>
<div class="viz" data-testid="pairing-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Exemple illustratif du cours · six paires','Illustrative course example · six pairs')}</p>
 <h3>{t('Six sujets, six différences','Six subjects, six differences')}</h3>
 <svg viewBox="0 0 340 174" role="img" aria-label={t('Six mesures avant et après reliées par sujet','Six before and after measures connected by subject')}>
  {#each [1.6,2,2.4,2.8] as v}<text x="44" y={Y(v)+3} text-anchor="end">{fmt(v,1)}</text>{/each}
  {#each before as v,i}<line x1="92" x2="248" y1={Y(v)} y2={Y(after[i])} class="trial"/><circle cx="92" cy={Y(v)} r="3" class="point"/><circle cx="248" cy={Y(after[i])} r="3" class="point"/>{/each}
  <text x="92" y="162" text-anchor="middle">{t('Avant','Before')}</text><text x="248" y="162" text-anchor="middle">{t('Après','After')}</text><text x="8" y="12">g/L</text>
 </svg>
 <p>{t('Différences','Differences')} : {observedPair.differences.map(v=>fmt(v)).join(' ; ')} g/L</p>
 <p>{t('Moyenne','Mean')} = {fmt(observedPair.mean)} g/L · r = {fmt(observedPair.correlation,3)} · {t('ET des différences','SD of differences')} = {fmt(observedPair.sdDiff,3)} g/L · t = {fmt(observedPair.t,2)}</p>
 <h3>{t('Et si la corrélation changeait ?','What if correlation changed?')}</h3>
 <p>{t('Scénario de moments hypothétiques : même moyenne de changement, mêmes écarts-types marginaux et six paires ; aucune nouvelle observation.','Hypothetical moment scenario: fixed mean change, marginal SDs and six pairs; no new observations.')}</p>
 <label>{t('Corrélation intra-paire hypothétique','Hypothetical within-pair correlation')} : {fmt(rho,2)}<input data-testid="pairing-rho" type="range" min="-1" max="1" step=".05" bind:value={rho}/></label>
 <p>{t('ET avant / après','Before / after SD')} : {fmt(observedPair.sdBefore,3)} / {fmt(observedPair.sdAfter,3)} g/L</p>
 <p data-testid="pairing-se">{t('Erreur-standard','Standard error')} : <strong>{fmt(scenario.se,4)}</strong> g/L · t = {fmt(scenario.t)}</p>
 <svg viewBox="0 0 340 115" role="img" aria-label={t('Intervalles de confiance observé et hypothétique','Observed and hypothetical confidence intervals')}>
  <line x1={X(0)} x2={X(0)} y1="14" y2="94" class="ref"/>
  {#each [{name:t('Exemple','Example'),lo:observedPair.mean-2.5705818356363146*observedPair.se,hi:observedPair.mean+2.5705818356363146*observedPair.se,y:36},{name:t('Hypothèse','Scenario'),lo:scenario.lower,hi:scenario.upper,y:74}] as row}<text x="8" y={row.y-11}>{row.name}</text><line x1={X(row.lo)} x2={X(row.hi)} y1={row.y} y2={row.y} class="interval"/><circle cx={X(observedPair.mean)} cy={row.y} r="4" class="center"/>{/each}
  {#each [-1,-.5,0,.5,1] as v}<text x={X(v)} y="108" text-anchor="middle">{fmt(v,1)}</text>{/each}
 </svg>
 <p data-testid="pairing-ci">IC/CI 95 % : [{fmt(scenario.lower,3)} ; {fmt(scenario.upper,3)}] g/L.</p>
 <p data-testid="pairing-decision">{scenario.upper<0||scenario.lower>0?t('Dans ce scénario, l’intervalle exclut zéro.','In this scenario the interval excludes zero.'):t('Dans ce scénario, l’intervalle contient zéro.','In this scenario the interval contains zero.')}</p>
 <p class="muted">{t('La variance des différences vaut s₁² + s₂² − 2ρs₁s₂. Une corrélation positive peut réduire l’erreur-standard. L’inférence exige des différences normales et des paires indépendantes ; une baisse avant-après ne prouve pas un effet causal.','Difference variance is s₁² + s₂² − 2ρs₁s₂. Positive correlation can reduce standard error. Inference requires normal differences and independent pairs; a before/after decrease does not prove a causal effect.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.3rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .7rem;border-radius:var(--radius)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.ref{stroke:var(--text-secondary);stroke-dasharray:4 3;fill:none}.trial{stroke:var(--accent-pk);stroke-width:2;fill:none}.axis{stroke:var(--text-secondary)}.residual{stroke:var(--text-secondary);stroke-dasharray:3 2}.point{fill:var(--text-primary)}.interval{stroke:var(--accent-pk);stroke-width:3}.center{fill:var(--accent-pk)}.muted{color:var(--text-secondary)}.metrics{display:grid;gap:.25rem}.metrics p{margin:0}
</style>