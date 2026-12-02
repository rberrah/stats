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

 import {independentSummary} from '$lib/content/adjustmentMechanisms.js';
 let n1=10,n2=10,s1=5,s2=4,ready=false;
 onMount(()=>{const s=readWorkshopState('welch-mechanism');n1=workshopNumber(s?.n1,n1,5,50,true);n2=workshopNumber(s?.n2,n2,5,50,true);s1=workshopNumber(s?.s1,s1,1,12);s2=workshopNumber(s?.s2,s2,1,12);ready=true;});
 $: if(ready)rememberWorkshopState('welch-mechanism',{n1,n2,s1,s2});
 $: result=independentSummary(n1,n2,s1,s2);
 $: extent=Math.ceil(Math.max(6,Math.abs(result.student.lo),result.student.hi,Math.abs(result.welch.lo),result.welch.hi)/5)*5;
 /** @param {number} v @param {number} e */
 const x=(v,e)=>25+(v+e)/(2*e)*290;
 function balanced(){n1=10;n2=10;s1=5;s2=4;}
 function unequal(){n1=5;n2=40;s1=10;s2=2;}
</script>
<div class="viz" data-testid="welch-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Résumés illustratifs · deux groupes indépendants','Illustrative summaries · two independent groups')}</p>
 <h3>{t('Même différence, deux estimations du bruit','Same difference, two estimates of uncertainty')}</h3>
 <p>{t('Moyennes fixées : A = 18, B = 12 mmHg. Différence A − B = 6 mmHg.','Fixed means: A = 18, B = 12 mmHg. Difference A − B = 6 mmHg.')}</p>
 <button data-testid="welch-balanced" onclick={balanced}>{t('Exemple du cours','Course example')}</button>
 <button data-testid="welch-unequal" onclick={unequal}>{t('Petit groupe très dispersé','Small, highly variable group')}</button>
 <div class="controls">
  <label>{t('Effectif A','Sample size A')} : {n1}<input data-testid="welch-n1" type="range" min="5" max="50" step="1" bind:value={n1}/></label>
  <label>{t('Effectif B','Sample size B')} : {n2}<input type="range" min="5" max="50" step="1" bind:value={n2}/></label>
  <label>{t('Écart-type A','SD A')} : {fmt(s1,1)}<input type="range" min="1" max="12" step=".5" bind:value={s1}/></label>
  <label>{t('Écart-type B','SD B')} : {fmt(s2,1)}<input type="range" min="1" max="12" step=".5" bind:value={s2}/></label>
 </div>
 <p>{t('Welch : contributions à la variance de la différence','Welch: contributions to the variance of the difference')}</p>
 <div class="bar" aria-hidden="true"><span style:width={100*result.u/(result.u+result.v)+'%'}></span><span style:width={100*result.v/(result.u+result.v)+'%'}></span></div>
 <p>A : s₁²/n₁ = {fmt(result.u,2)} · B : s₂²/n₂ = {fmt(result.v,2)} mmHg².</p>
 <p>{t('Student : variance commune pondérée par n − 1','Student: common variance weighted by n − 1')} = {fmt(result.pooled,2)} mmHg².</p>
 <svg viewBox="0 0 340 115" role="img" aria-label={t('Intervalles de Student et Welch sur une même échelle','Student and Welch intervals on a common scale')}>
  <line x1={x(0,extent)} x2={x(0,extent)} y1="12" y2="94" class="ref"/>
  {#each [{name:'Student',test:result.student,y:35},{name:'Welch',test:result.welch,y:73}] as row}<text x="8" y={row.y-12}>{row.name}</text><line x1={x(row.test.lo,extent)} x2={x(row.test.hi,extent)} y1={row.y} y2={row.y} class="interval"/><circle cx={x(6,extent)} cy={row.y} r="4" class="point"/>{/each}
  {#each [-extent,-extent/2,0,extent/2,extent] as v}<text x={x(v,extent)} y="106" text-anchor="middle">{fmt(v,1)}</text>{/each}
 </svg>
 <div class="results">
 {#each [{name:'Student',key:'student',test:result.student},{name:'Welch',key:'welch',test:result.welch}] as row}
  <section class="result" data-testid={'welch-result-'+row.key}><strong>{row.name}</strong>
   <p>{t('Erreur-standard','Standard error')} = {fmt(row.test.se,3)} · {t('ddl','df')} = {fmt(row.test.df,2)} · t = {fmt(row.test.t,3)}</p>
   <p>p = {fmt(row.test.p,4)} · IC/CI 95 % : [{fmt(row.test.lo)} ; {fmt(row.test.hi)}] mmHg.</p>
   <p>{row.test.lo>0?t('Rejet de l’égalité à 5 %.','Reject equality at 5%.'):t('Non-rejet de l’égalité à 5 %.','Do not reject equality at 5%.')}</p>
  </section>
 {/each}
 </div>
 <p class="muted">{t('Les résumés modifiés sont hypothétiques. Student suppose une variance de population commune ; Welch utilise une approximation de Satterthwaite. Préspécifier la méthode selon le plan, jamais selon le résultat significatif.','Modified summaries are hypothetical. Student assumes equal population variances; Welch uses the Satterthwaite approximation. Prespecify the method from the design, never from which result is significant.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.3rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .7rem;border-radius:var(--radius)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.ref{stroke:var(--text-secondary);stroke-dasharray:4 3;fill:none}.axis{stroke:var(--text-secondary)}.point{fill:var(--accent-pk)}.other{fill:none;stroke:var(--text-primary);stroke-width:1.6}.interval{stroke:var(--accent-pk);stroke-width:3}.muted{color:var(--text-secondary)}.controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}.results{display:grid;gap:.5rem}.result{padding:.5rem;border:1px solid var(--border-subtle);border-radius:var(--radius)}.result p{margin:.25rem 0}.bar{height:12px;display:flex;background:var(--bg-secondary);border:1px solid var(--border-strong)}.bar span:first-child{background:var(--accent-pk)}.bar span:last-child{background:var(--text-secondary)}@media(max-width:400px){.controls{grid-template-columns:minmax(0,1fr)}}
</style>