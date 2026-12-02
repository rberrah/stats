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

 import {healingA,healingB,rankSum} from '$lib/content/rankMechanisms.js';
 let shift=0,last=12,ready=false;
 onMount(()=>{const s=readWorkshopState('rank-sum-mechanism');shift=workshopNumber(s?.shift,shift,-3,8,true);last=workshopNumber(s?.last,last,4,18,true);ready=true;});
 $: if(ready)rememberWorkshopState('rank-sum-mechanism',{shift,last});
 $: result=rankSum(healingA.map((v,i)=>(i===5?last:v)+shift),healingB);
</script>
<div class="viz" data-testid="rank-sum-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Temps de cicatrisation illustratifs · six animaux par groupe','Illustrative healing times · six animals per group')}</p>
 <h3>{t('Classer, sommer, comparer','Rank, sum, compare')}</h3>
 <button data-testid="rank-sum-reset" onclick={()=>{shift=0;last=12;}}>{t('Exemple du cours','Course example')}</button>
 <button data-testid="rank-sum-tie" onclick={()=>{shift=0;last=11;}}>{t('Créer un ex æquo à 11 jours','Create a tie at 11 days')}</button>
 <label>{t('Décalage hypothétique de A (jours)','Hypothetical shift in A (days)')} : {shift}<input data-testid="rank-sum-shift" type="range" min="-3" max="8" step="1" bind:value={shift}/></label>
 <label>{t('Dernière valeur de A avant décalage','Last A value before shift')} : {last}<input type="range" min="4" max="18" step="1" bind:value={last}/></label>
 <table><caption>{t('Classement groupé et rangs moyens','Pooled ordering and midranks')}</caption><thead><tr><th scope="col">{t('Jours','Days')}</th><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('Rang','Rank')}</th></tr></thead><tbody>{#each result.rows as row}<tr><td>{row.value}</td><td>{row.group}</td><td>{fmt(row.rank,row.rank%1?1:0)}</td></tr>{/each}</tbody></table>
 <p data-testid="rank-sum-ranks">R_A = {fmt(result.ra,1)} · R_B = {fmt(result.rb,1)} · {t('somme','sum')} = 78.</p>
 <p data-testid="rank-sum-u">U_A = {fmt(result.ua,1)} · U_B = {fmt(result.ub,1)} · U_min = {fmt(result.min,1)}.</p>
 <p>{t('Supériorité A > B, avec demi-poids pour égalité','Superiority A > B, with half weight for ties')} : {fmt(100*result.superiority,1)} %.</p>
 <h3>{t('Réassigner toutes les étiquettes','Reassign every label')}</h3>
 <svg viewBox="0 0 340 142" role="img" aria-label={t('Distribution exacte de référence','Exact reference distribution')}>
 <line x1="30" x2="312" y1="110" y2="110" class="axis"/>
 {#each result.bins as b}<rect x={30+282*b.score/Math.max(1,36)-1.6} y={110-90*b.count/result.maxCount} width="3.2" height={90*b.count/result.maxCount} class={b.tail?'tail':'central'}/>{/each}
 <line x1={30+282*result.ua/Math.max(1,36)} x2={30+282*result.ua/Math.max(1,36)} y1="12" y2="110" class="observed"/>
 {#each [0,36/2,36] as v}<text x={30+282*v/Math.max(1,36)} y="125" text-anchor="middle">{fmt(v,v%1?1:0)}</text>{/each}
 <text x="171" y="140" text-anchor="middle">U_A</text>
</svg>
<p>{t('Terracotta : permutations au moins aussi éloignées du centre que le résultat observé (trait pointillé).','Terracotta: permutations at least as far from the center as the observed result (dashed line).')}</p>
 <p data-testid="rank-sum-p">p = {fmt(result.p,5)} ({result.extreme}/{result.total}) · {result.p<=.05?t('rejet à 5 %','reject at 5%'):t('non-rejet à 5 %','do not reject at 5%')}.</p>
 <p data-testid="rank-sum-ties">{result.ties?t('Ex æquo présents : rangs moyens, permutations des étiquettes sur les observations, pas la table sans ex æquo.','Ties present: midranks and label permutations over observations, not the no-tie table.'):t('Aucun ex æquo. La permutation retrouve la table exacte.','No ties. Permutation reproduces the exact table.')}</p>
 <p class="muted">{t('Données illustratives ; modifications hypothétiques. La référence exacte suppose des observations indépendantes et des étiquettes échangeables sous H₀. Ce n’est pas un test général d’égalité des médianes.','Illustrative data; hypothetical modifications. The exact reference assumes independent observations and exchangeable labels under H₀. This is not a general test of equal medians.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.25rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .65rem;border-radius:var(--radius);margin:.15rem}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.axis{stroke:var(--text-secondary)}.tail{fill:var(--accent-pk)}.central{fill:var(--text-secondary);opacity:.55}.observed{stroke:var(--text-primary);stroke-width:1.5;stroke-dasharray:3 2}.muted{color:var(--text-secondary)}table{width:100%;font-size:var(--text-sm);border-collapse:collapse;table-layout:fixed}td,th{padding:.25rem .1rem;text-align:center;border-bottom:1px solid var(--border-subtle);overflow-wrap:anywhere}caption{text-align:left;font-weight:600;margin:.3rem 0}
</style>