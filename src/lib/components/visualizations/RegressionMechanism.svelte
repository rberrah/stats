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

 import {ages,sbp,regressionFit,regressionTrial,regressionPrediction} from '$lib/content/regressionPairing.js';
 let slope=.2,level=137,age=45,ready=false;
 onMount(()=>{const s=readWorkshopState('regression-mechanism');slope=workshopNumber(s?.slope,slope,0,1.5);level=workshopNumber(s?.level,level,125,149);age=workshopNumber(s?.age,age,20,90);ready=true;});
 $: if(ready)rememberWorkshopState('regression-mechanism',{slope,level,age});
 $: trial=regressionTrial(slope,level);
 $: pred=regressionPrediction(age);
 const X=(/** @type {number} */ v)=>36+(v-30)/40*268;
 const Y=(/** @type {number} */ v)=>158-(v-90)/100*140;
 const P=(/** @type {number} */ v)=>30+(v-80)/130*280;
</script>
<div class="viz" data-testid="regression-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Cinq observations illustratives · âge et PAS','Five illustrative observations · age and SBP')}</p>
 <h3>{t('Construire la droite, pas seulement la regarder','Construct the line, not just observe it')}</h3>
 <label>{t('Pente d’essai','Trial slope')} : {fmt(slope)} mmHg/{t('an','year')}<input data-testid="regression-slope" type="range" min="0" max="1.5" step=".05" bind:value={slope}/></label>
 <label>{t('PAS ajustée à 50 ans','Fitted SBP at age 50')} : {fmt(level,0)} mmHg<input type="range" min="125" max="149" step="1" bind:value={level}/></label>
 <svg viewBox="0 0 340 187" role="img" aria-label={t('Nuage fixe, droite d’essai et résidus verticaux','Fixed scatter, trial line and vertical residuals')}>
  <line x1="36" x2="304" y1="158" y2="158" class="axis"/>
  {#each [100,120,140,160,180] as v}<text x="30" y={Y(v)+3} text-anchor="end">{v}</text>{/each}
  {#each ages as x}<text x={X(x)} y="172" text-anchor="middle">{x}</text>{/each}
  <text x="170" y="185" text-anchor="middle">{t('Âge (ans)','Age (years)')}</text><text x="36" y="12">mmHg</text>
  <line x1={X(30)} x2={X(70)} y1={Y(121)} y2={Y(153)} class="ref"/>
  <line x1={X(30)} x2={X(70)} y1={Y(level-20*slope)} y2={Y(level+20*slope)} class="trial"/>
  {#each ages as x,i}<line x1={X(x)} x2={X(x)} y1={Y(sbp[i])} y2={Y(level+slope*(x-50))} class="residual"/><circle cx={X(x)} cy={Y(sbp[i])} r="4" class="point"/>{/each}
 </svg>
 <p>{t('Trait plein : droite d’essai ; tirets : droite optimale ou résidus verticaux.','Solid: trial line; dashed: optimal line or vertical residuals.')}</p>
 <div class="metrics"><p data-testid="regression-sse">{t('Somme des carrés résiduels','Residual sum of squares')} : <strong>{fmt(trial.sse,1)}</strong> mmHg²</p><p>{t('Minimum','Minimum')} : {fmt(regressionFit.sse,1)} mmHg² · {t('Excès','Excess')} : {fmt(Math.max(0,trial.sse-regressionFit.sse),1)} mmHg²</p><p>{t('Résidus (mmHg)','Residuals (mmHg)')} : {trial.residuals.map(v=>fmt(v,1)).join(' ; ')}</p></div>
 <button data-testid="regression-optimum" onclick={()=>{slope=regressionFit.slope;level=regressionFit.center;}}>{t('Ajuster par moindres carrés','Fit by least squares')}</button>
 <h3>{t('Prédire avec la droite optimale','Predict with the optimal line')}</h3>
 <label>{t('Âge à prédire','Prediction age')} : {age} {t('ans','years')}<input data-testid="regression-age" type="range" min="20" max="90" step="1" bind:value={age}/></label>
 <p data-testid="regression-prediction">{t('Moyenne ajustée','Fitted mean')} : {fmt(pred.prediction,2)} mmHg</p>
 <svg viewBox="0 0 340 108" role="img" aria-label={t('IC de la moyenne et intervalle de prédiction','Mean confidence interval and individual prediction interval')}>
  {#each [{name:t('Moyenne','Mean'),half:pred.meanHalf,y:35},{name:t('Individu','Individual'),half:pred.individualHalf,y:72}] as item}<text x="6" y={item.y-12}>{item.name}</text><line x1={P(pred.prediction-item.half)} x2={P(pred.prediction+item.half)} y1={item.y} y2={item.y} class="interval"/><circle cx={P(pred.prediction)} cy={item.y} r="4" class="center"/>{/each}
  {#each [80,110,140,170,200] as v}<text x={P(v)} y="100" text-anchor="middle">{v}</text>{/each}
 </svg>
 <p data-testid="regression-mean-ci">IC/CI 95 % : [{fmt(pred.prediction-pred.meanHalf)} ; {fmt(pred.prediction+pred.meanHalf)}] mmHg</p>
 <p data-testid="regression-pi">{t('Prédiction individuelle','Individual prediction')} 95 % : [{fmt(pred.prediction-pred.individualHalf)} ; {fmt(pred.prediction+pred.individualHalf)}] mmHg</p>
 <p data-testid="regression-range"><strong>{pred.extrapolation?t('Extrapolation : aucune observation à cet âge dans le jeu de données.','Extrapolation: no observation at this age in the dataset.'):t('Dans la plage observée : 30–70 ans.','Within the observed range: 30–70 years.')}</strong></p>
 <p class="muted">{t('IC et prédiction calculés sur l’ajustement optimal, sous erreurs indépendantes normales de variance commune. Un bon ajustement ne valide pas une prédiction clinique.','Intervals use the optimal fit under independent normal errors with common variance. Good fit does not validate clinical prediction.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.3rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .7rem;border-radius:var(--radius)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.ref{stroke:var(--text-secondary);stroke-dasharray:4 3;fill:none}.trial{stroke:var(--accent-pk);stroke-width:2;fill:none}.axis{stroke:var(--text-secondary)}.residual{stroke:var(--text-secondary);stroke-dasharray:3 2}.point{fill:var(--text-primary)}.interval{stroke:var(--accent-pk);stroke-width:3}.center{fill:var(--accent-pk)}.muted{color:var(--text-secondary)}.metrics{display:grid;gap:.25rem}.metrics p{margin:0}
</style>