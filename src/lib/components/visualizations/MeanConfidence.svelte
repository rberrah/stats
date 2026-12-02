<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {studentReference,meanIntervals} from '$lib/content/proportionCoverage.js';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 const sizes=Object.keys(studentReference).map(Number);
 const mean=5.2,reference=5;
 let n=25,sd=.6,ready=false;
 onMount(()=>{const saved=readWorkshopState('mean-confidence');if(typeof saved?.n==='number'&&sizes.includes(saved.n))n=saved.n;sd=workshopNumber(saved?.sd,sd,.2,1.5);ready=true;});
 $: if(ready)rememberWorkshopState('mean-confidence',{n,sd});
 $: result=meanIntervals(n,mean,sd);
 // Common fixed domain, wide enough for all permitted intervals.
 const x=(/** @type {number} */ v)=>32+(v-3)/4.4*288;
</script>
<div class="viz" data-testid="mean-confidence-workshop" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Résumé fictif de glycémie · moyenne fixée','Fictional glucose summary · fixed mean')}</p>
 <h3>{t('Même moyenne, incertitude différente','Same mean, different uncertainty')}</h3>
 <label>{t('Nombre de sujets','Sample size')}<select aria-label={t('Nombre de sujets','Sample size')} bind:value={n}>{#each sizes as v}<option value={v}>{v}</option>{/each}</select></label>
 <label>{t('Écart-type des mesures','SD of measurements')} : {fmt(sd)} mmol/L<input aria-label={t('Écart-type des mesures','SD of measurements')} type="range" min=".2" max="1.5" step=".1" bind:value={sd}/></label>
 <p>{t('Moyenne','Mean')} = {fmt(mean)} mmol/L · {t('erreur-standard','standard error')} = {fmt(result.se,3)} mmol/L · t = {fmt(result.t,3)}.</p>
 <svg viewBox="0 0 340 164" role="img" aria-label={t('Comparaison des intervalles de Student et normal','Comparison of Student and normal intervals')}>
   <line x1={x(reference)} x2={x(reference)} y1="14" y2="125" class="ref"/>
   <text x="8" y="12">{t('Référence','Reference')} 5,0</text>
   {#each [{label:'Student',bounds:result.student,cy:43},{label:t('Normal (s estimé)','Normal (estimated s)'),bounds:result.normal,cy:94}] as row}
      <text x="8" y={row.cy-11}>{row.label}</text><line x1={x(row.bounds[0])} x2={x(row.bounds[1])} y1={row.cy} y2={row.cy} class="interval"/><circle cx={x(mean)} cy={row.cy} r="4" class="center"/>
   {/each}
   {#each [3,4,5,6,7] as v}<line x1={x(v)} x2={x(v)} y1="126" y2="131" class="axis"/><text x={x(v)} y="144" text-anchor="middle">{fmt(v,0)}</text>{/each}
   <text x="176" y="161" text-anchor="middle">mmol/L</text>
 </svg>
 <p data-testid="mean-student">Student : [{fmt(result.student[0])} ; {fmt(result.student[1])}] mmol/L</p>
 <p data-testid="mean-normal">{t('Normal, s estimé','Normal, estimated s')} : [{fmt(result.normal[0])} ; {fmt(result.normal[1])}] mmol/L</p>
 <p data-testid="mean-decision">{result.student[0]>reference||result.student[1]<reference?t('Student : rejet de l’égalité à la référence à 5 %.','Student: reject equality to reference at 5%.'):t('Student : non-rejet de l’égalité à la référence à 5 %.','Student: do not reject equality to reference at 5%.')}</p>
 <p>{t('Sous échantillonnage normal indépendant et variance inconnue : couverture Student 95 %, approximation avec s et 1,96','Under independent normal sampling and unknown variance: Student coverage 95%, approximation with s and 1.96')} <strong data-testid="mean-normal-coverage">{fmt(100*result.normalCoverage)} %</strong>. {t('Le quantile de Student tient compte de l’incertitude sur s.','The Student critical value accounts for uncertainty in s.')}</p>
 <p class="muted">{t('Changer n ou s modifie un résumé hypothétique ; aucune nouvelle observation n’est créée. Le non-rejet ne prouve pas l’équivalence. Les IC portent sur la moyenne, pas sur le prochain patient.','Changing n or s modifies a hypothetical summary; no new observation is created. Non-rejection does not establish equivalence. CIs concern the mean, not the next patient.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.3rem;margin:.5rem 0;font-size:var(--text-sm)}select,input{width:100%;max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}select{background:var(--bg-primary);border:1px solid var(--border-strong)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.ref{stroke:var(--text-secondary);stroke-dasharray:3 3}.interval{stroke:var(--accent-pk);stroke-width:3}.center{fill:var(--accent-pk)}.axis{stroke:var(--text-secondary)}
</style>
