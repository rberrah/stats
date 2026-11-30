<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 import {piecewiseSurvival} from '$lib/game/survivalMethods.js';
 /** @param {'fr'|'en'|undefined} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 let early=1.8,late=1.8,day=365,ready=false;
 onMount(()=>{
  const saved=readWorkshopState('hazard-mechanism');
  early=workshopNumber(saved?.early,early,.5,3);
  late=workshopNumber(saved?.late,late,.5,3);
  day=workshopNumber(saved?.day,day,0,730,true);
  ready=true;
 });
 $: if(ready)rememberWorkshopState('hazard-mechanism',{early,late,day});
 const days=Array.from({length:74},(_,i)=>i*10);
 const x= (/** @type {number} */ d)=>35+d/730*288;
 const y= (/** @type {number} */ s)=>12+(1-s)*136;
 $: points=days.map(d=>piecewiseSurvival(d,early,late));
 $: refPath=points.map((p,i)=>(i?'L':'M')+x(days[i])+' '+y(p.s0)).join(' ');
 $: expPath=points.map((p,i)=>(i?'L':'M')+x(days[i])+' '+y(p.s1)).join(' ');
 $: selected=piecewiseSurvival(day,early,late);
</script>
<div class="viz" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Expérience mécanistique fictive · pas NCCTG','Fictional mechanistic experiment · not NCCTG')}</p>
 <h3>{t('Quand le rapport des hazards varie dans le temps','When the hazard ratio changes over time')}</h3>
 <label>{t('HR avant 180 jours','HR before day 180')} : {fmt(early)}<input type="range" min="0.5" max="3" step="0.1" bind:value={early}/></label>
 <label>{t('HR à partir de 180 jours','HR from day 180')} : {fmt(late)}<input type="range" min="0.5" max="3" step="0.1" bind:value={late}/></label>
 <button class="btn btn-outline" on:click={()=>late=early}>{t('Rendre les hazards proportionnels','Make hazards proportional')}</button>
 <svg viewBox="0 0 340 179" role="img" aria-label={t('Courbes théoriques de survie et changement de hazard à 180 jours','Theoretical survival curves and hazard change at day 180')}>
  {#each [0,.5,1] as s}<line x1="35" x2="323" y1={y(s)} y2={y(s)} class="grid"/><text x="30" y={y(s)+3} text-anchor="end">{100*s}%</text>{/each}
  <path d={refPath} class="ref"/><path d={expPath} class="exp"/>
  <line x1={x(180)} x2={x(180)} y1="12" y2="148" class="guide"/>
  <line x1={x(day)} x2={x(day)} y1="12" y2="148" class="cursor"/>
  {#each [0,180,365,730] as d}<text x={x(d)} y="163" text-anchor={d===730?'end':'middle'}>{d}</text>{/each}<text x="180" y="176" text-anchor="middle">{t('Jours','Days')}</text>
 </svg>
 <p>{t('Trait plein : référence (hazard constant 0,002/j) ; tirets : autre profil.','Solid: reference (constant hazard 0.002/day); dashed: other profile.')}</p>
 <label>{t('Horizon','Horizon')} : {day} {t('jours','days')}<input type="range" min="0" max="730" bind:value={day}/></label>
 <p data-testid="ph-state"><strong>{early===late?t('PH : rapport constant','PH: constant ratio'):t('Non-PH : rapport variable','Non-PH: varying ratio')}</strong> · HR(t) = {fmt(selected.hr)} · S₀ = {fmt(100*selected.s0,1)}% · S₁ = {fmt(100*selected.s1,1)}%.</p>
 <p>{t('La survie dépend de l’intégrale du hazard passé. Avec un HR constant, S₁ = S₀ puissance HR ; après un changement, le HR courant ne suffit plus. Essayez HR précoce 2 et tardif 0,5 : un coefficient unique masque le changement.','Survival depends on the integrated past hazard. With constant HR, S₁ = S₀ raised to HR; after a change, the current HR is insufficient. Try early HR 2 and late HR 0.5: a single coefficient hides the change.')}</p>
 <p class="muted">{t('Courbes théoriques sans échantillonnage, censure ni IC. Ce n’est ni un ajustement de Cox ni un diagnostic sur les données NCCTG.','Theoretical curves without sampling, censoring or CIs. This is neither a Cox fit nor a diagnostic on NCCTG data.')}</p>
</div>
<style>
.viz{min-width:0;padding:var(--space-4);border:1px solid var(--border-subtle);background:var(--bg-tertiary);border-radius:var(--radius)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:4px;margin:.6rem 0;font-size:var(--text-sm)}input{width:100%;min-height:44px;accent-color:var(--accent-pk)}button{min-height:44px;white-space:normal}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.grid{stroke:var(--border-subtle)}.ref,.exp{fill:none;stroke-width:2.5}.ref{stroke:var(--text-secondary)}.exp{stroke:var(--accent-pk);stroke-dasharray:6 3}.guide{stroke:var(--text-muted);stroke-dasharray:2 4}.cursor{stroke:var(--text-primary);stroke-dasharray:3 2}
</style>
