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

 import {partialScenario} from '$lib/content/adjustmentMechanisms.js';
 let rho=.02,ready=false;
 onMount(()=>{rho=workshopNumber(readWorkshopState('partial-mechanism')?.rho,rho,-.9,.9);ready=true;});
 $: if(ready)rememberWorkshopState('partial-mechanism',{rho});
 $: result=partialScenario(rho);
 const x=(/** @type {number} */ v)=>36+(v+1.8)/3.6*268;
 const y=(/** @type {number} */ v)=>160-(v+1.8)/3.6*144;
</script>
<div class="viz" data-testid="partial-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Huit points construits · variables standardisées fictives','Eight constructed points · fictional standardized variables')}</p>
 <h3>{t('Du nuage brut aux résidus','From raw scatter to residuals')}</h3>
 <label>{t('Association résiduelle construite','Constructed residual association')} : {fmt(rho,2)}<input data-testid="partial-rho" type="range" min="-.9" max=".9" step=".01" bind:value={rho}/></label>
 <p>{t('Les deux associations avec z restent fixées à 0,70. On modifie uniquement le lien résiduel.','Both associations with z stay fixed at 0.70. Only the residual association changes.')}</p>
 {#each [{name:t('Avant ajustement : x et y','Before adjustment: x and y'),a:result.x,b:result.y},{name:t('Après ajustement : résidus de x et y','After adjustment: residuals of x and y'),a:result.rx,b:result.ry}] as plot}
  <p><strong>{plot.name}</strong></p>
  <svg viewBox="0 0 340 186" role="img" aria-label={plot.name}>
   <line x1="36" x2="304" y1={y(0)} y2={y(0)} class="axis"/><line x1={x(0)} x2={x(0)} y1="16" y2="160" class="axis"/>
   {#each [-1,0,1] as v}<text x={x(v)} y="174" text-anchor="middle">{v}</text><text x="26" y={y(v)+3} text-anchor="end">{v}</text>{/each}
   {#each plot.a as v,i}{#if result.z[i]<0}<circle cx={x(v)} cy={y(plot.b[i])} r="4" class="point"/>{:else}<rect x={x(v)-5} y={y(plot.b[i])-5} width="10" height="10" class="other"/>{/if}{/each}
   <text x="322" y="185" text-anchor="end">x</text><text x="16" y="12">y</text>
  </svg>
 {/each}
 <p>{t('Cercles : z = −1 ; carrés : z = +1. Après soustraction des composantes ajustées, les groupes se superposent (points coïncidents).','Circles: z = −1; squares: z = +1. After subtracting fitted components, the groups overlap (coincident points).')}</p>
 <p data-testid="partial-marginal">r(x,y) = <strong>{fmt(result.rxy,3)}</strong> · r(x,z) = {fmt(result.rxz,2)} · r(y,z) = {fmt(result.ryz,2)}</p>
 <p data-testid="partial-adjusted">{t('Corrélation des résidus','Residual correlation')} = <strong>{fmt(result.partial,3)}</strong> · {t('formule','formula')} = {fmt(result.formula,3)}.</p>
 <p>{t('On ajuste séparément x et y sur z avec une constante ; on corrèle ensuite les deux séries de résidus. La corrélation brute peut changer de signe après ajustement.','Fit x and y separately on z with intercepts; then correlate their residuals. The marginal association may differ in sign from the adjusted association.')}</p>
 <p class="muted">{t('Construction algébrique déterministe, non étude clinique. Une diminution de r ne démontre ni confusion ni absence d’effet causal ; ajuster sur un collider ou médiateur peut biaiser l’estimation.','Deterministic algebraic construction, not a clinical study. A decrease in r proves neither confounding nor absence of causal effect; adjusting for a collider or mediator may bias estimation.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.3rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .7rem;border-radius:var(--radius)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.ref{stroke:var(--text-secondary);stroke-dasharray:4 3;fill:none}.axis{stroke:var(--text-secondary)}.point{fill:var(--accent-pk)}.other{fill:none;stroke:var(--text-primary);stroke-width:1.6}.interval{stroke:var(--accent-pk);stroke-width:3}.muted{color:var(--text-secondary)}.controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}.results{display:grid;gap:.5rem}.result{padding:.5rem;border:1px solid var(--border-subtle);border-radius:var(--radius)}.result p{margin:.25rem 0}.bar{height:12px;display:flex;background:var(--bg-secondary);border:1px solid var(--border-strong)}.bar span:first-child{background:var(--accent-pk)}.bar span:last-child{background:var(--text-secondary)}@media(max-width:400px){.controls{grid-template-columns:minmax(0,1fr)}}
</style>