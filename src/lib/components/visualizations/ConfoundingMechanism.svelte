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

 import {confoundingScenario} from '$lib/content/biasLogistic.js';
 let coffee=.75,noCoffee=.125,ready=false;
 onMount(()=>{const s=readWorkshopState('confounding-mechanism');coffee=workshopNumber(s?.coffee,coffee,.05,.95);noCoffee=workshopNumber(s?.noCoffee,noCoffee,.05,.95);ready=true;});
 $: if(ready)rememberWorkshopState('confounding-mechanism',{coffee,noCoffee});
 $: result=confoundingScenario(coffee,noCoffee);
</script>
<div class="viz" data-testid="confounding-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Modèle fictif de risques · aucune donnée clinique','Fictional risk model · no clinical data')}</p>
 <h3>{t('Une différence de composition suffit','Composition alone can create an association')}</h3>
 <button onclick={()=>{coffee=.75;noCoffee=.125;}} data-testid="confounding-reset">{t('Exemple du cours','Course example')}</button>
 <button onclick={()=>{coffee=.5;noCoffee=.5;}} data-testid="confounding-balance">{t('Équilibrer le tabagisme','Balance smoking')}</button>
 <label>{t('Fumeurs chez les buveurs de café','Smokers among coffee drinkers')} : {fmt(100*coffee,1)} %<input type="range" min=".05" max=".95" step=".025" bind:value={coffee}/></label>
 <label>{t('Fumeurs chez les non-buveurs','Smokers among non-drinkers')} : {fmt(100*noCoffee,1)} %<input type="range" min=".05" max=".95" step=".025" bind:value={noCoffee}/></label>
 <svg viewBox="0 0 340 112" role="img" aria-label={t('Composition des groupes selon le tabagisme','Smoking composition by group')}>
  {#each [{w:coffee,label:t('Café','Coffee'),y:20},{w:noCoffee,label:t('Sans café','No coffee'),y:62}] as row}<text x="6" y={row.y+13}>{row.label}</text><rect x="95" y={row.y} width={225*row.w} height="20" class="a"/><rect x={95+225*row.w} y={row.y} width={225*(1-row.w)} height="20" class="b"/>{/each}
  <text x="95" y="106">0 %</text><text x="320" y="106" text-anchor="end">100 %</text>
 </svg>
 <p>{t('Terracotta : fumeurs ; gris : non-fumeurs. Dans chaque strate, risque identique avec et sans café.','Terracotta: smokers; grey: non-smokers. Within each stratum, risk is identical with and without coffee.')}</p>
 <table><caption>{t('Risques pour 1 000 (théoriques)','Risks per 1,000 (theoretical)')}</caption><thead><tr><th scope="col">{t('Strate','Stratum')}</th><th scope="col">{t('Café','Coffee')}</th><th scope="col">{t('Sans café','No coffee')}</th></tr></thead><tbody><tr><th scope="row">{t('Non-fumeurs','Non-smokers')}</th><td>2</td><td>2</td></tr><tr><th scope="row">{t('Fumeurs','Smokers')}</th><td>26</td><td>26</td></tr><tr><th scope="row">{t('Brut','Crude')}</th><td>{fmt(result.crude1*1000,1)}</td><td>{fmt(result.crude0*1000,1)}</td></tr><tr><th scope="row">{t('Standardisé','Standardized')}</th><td>{fmt(result.standard*1000,1)}</td><td>{fmt(result.standard*1000,1)}</td></tr></tbody></table>
 <p data-testid="confounding-rr">{t('RR brut','Crude RR')} = {fmt(result.crude.rr,3)} · {t('RR standardisé','Standardized RR')} = {fmt(result.adjusted.rr,3)}.</p>
 <p>{t('Standardisation : les deux groupes reçoivent les mêmes poids de strates (moyenne des compositions, groupes supposés de même taille). Part commune de fumeurs','Standardization: both groups receive the same stratum weights (mean composition, groups assumed equally large). Common smoking proportion')} = {fmt(100*result.weight,2)} %.</p>
 <p class="muted">{t('Le résultat découle des hypothèses imposées : tabagisme cause commune, risques conditionnels connus, absence de confusion résiduelle et de sélection. Une analyse réelle doit justifier échangeabilité, positivité et cohérence. Aucune conclusion sur le café réel.','The result follows from imposed assumptions: smoking as a common cause, known conditional risks, no residual confounding or selection. Real analyses must justify exchangeability, positivity and consistency. No conclusion about real coffee consumption.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.25rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .65rem;border-radius:var(--radius);margin:.15rem}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.a{fill:var(--accent-pk)}.b{fill:var(--text-secondary)}table{width:100%;font-size:var(--text-sm);border-collapse:collapse;table-layout:fixed}td,th{padding:.35rem .1rem;text-align:center;border-bottom:1px solid var(--border-subtle);overflow-wrap:anywhere}caption{text-align:left;font-weight:600;margin:.3rem 0}.muted{color:var(--text-secondary)}
</style>