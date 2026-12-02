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

 import {pressureBefore,pressureAfter,signedRank} from '$lib/content/rankMechanisms.js';
 let d4=1,d7=0,direction=1,ready=false;
 onMount(()=>{const s=readWorkshopState('signed-rank-mechanism');d4=workshopNumber(s?.d4,d4,-16,16,true);d7=workshopNumber(s?.d7,d7,-16,16,true);direction=s?.direction===-1?-1:1;ready=true;});
 $: if(ready)rememberWorkshopState('signed-rank-mechanism',{d4,d7,direction});
 $: result=signedRank(pressureAfter.map((v,i)=>direction*(i===3?d4:i===6?d7:v-pressureBefore[i])));
</script>
<div class="viz" data-testid="signed-rank-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Pression systolique illustrative · huit paires','Illustrative systolic pressure · eight pairs')}</p>
 <h3>{t('Ranger les amplitudes, restaurer les signes','Rank magnitudes, restore signs')}</h3>
 <button data-testid="signed-rank-reset" onclick={()=>{d4=1;d7=0;direction=1;}}>{t('Exemple du cours','Course example')}</button>
 <button data-testid="signed-rank-tie" onclick={()=>{d4=16;d7=0;direction=1;}}>{t('Créer deux amplitudes de 16','Create two magnitudes of 16')}</button>
 <button data-testid="signed-rank-reverse" onclick={()=>direction=-direction}>{t('Inverser la soustraction','Reverse subtraction')}</button>
 <p>{direction===1?t('Après − avant','After − before'):t('Avant − après','Before − after')}</p>
 <label>{t('Changement après − avant, sujet 4 (mmHg)','After − before change, subject 4 (mmHg)')} : {d4}<input data-testid="signed-rank-d4" type="range" min="-16" max="16" step="1" bind:value={d4}/></label>
 <label>{t('Changement après − avant, sujet 7 (mmHg)','After − before change, subject 7 (mmHg)')} : {d7}<input type="range" min="-16" max="16" step="1" bind:value={d7}/></label>
 <table><caption>{t('Différences et rangs absolus','Differences and absolute ranks')}</caption><thead><tr><th scope="col">{t('Sujet','Subject')}</th><th scope="col">d</th><th scope="col">|d|</th><th scope="col">{t('Rang','Rank')}</th></tr></thead><tbody>{#each result.rows as row}<tr><td>{row.i+1}</td><td>{row.d}</td><td>{Math.abs(row.d)}</td><td>{row.rank?fmt(row.rank,row.rank%1?1:0):'—'}</td></tr>{/each}</tbody></table>
 <p data-testid="signed-rank-n">n = {result.n} · {t('zéros écartés du classement','zeros omitted from ranking')} : {result.zeros}.</p>
 <p data-testid="signed-rank-w">W+ = {fmt(result.wp,1)} · W− = {fmt(result.wm,1)} · T = {fmt(result.min,1)}.</p>
 <h3>{t('Attribuer tous les signes possibles','Assign every possible sign pattern')}</h3>
 <svg viewBox="0 0 340 142" role="img" aria-label={t('Distribution exacte de référence','Exact reference distribution')}>
 <line x1="30" x2="312" y1="110" y2="110" class="axis"/>
 {#each result.bins as b}<rect x={30+282*b.score/Math.max(1,result.max)-1.6} y={110-90*b.count/result.maxCount} width="3.2" height={90*b.count/result.maxCount} class={b.tail?'tail':'central'}/>{/each}
 <line x1={30+282*result.wp/Math.max(1,result.max)} x2={30+282*result.wp/Math.max(1,result.max)} y1="12" y2="110" class="observed"/>
 {#each [0,result.max/2,result.max] as v}<text x={30+282*v/Math.max(1,result.max)} y="125" text-anchor="middle">{fmt(v,v%1?1:0)}</text>{/each}
 <text x="171" y="140" text-anchor="middle">W+</text>
</svg>
<p>{t('Terracotta : permutations au moins aussi éloignées du centre que le résultat observé (trait pointillé).','Terracotta: permutations at least as far from the center as the observed result (dashed line).')}</p>
 <p data-testid="signed-rank-p">p = {result.p===null?'—':fmt(result.p,5)} ({result.extreme}/{result.total}) · {result.p===null?t('non défini','undefined'):result.p<=.05?t('rejet à 5 %','reject at 5%'):t('non-rejet à 5 %','do not reject at 5%')}.</p>
 <p data-testid="signed-rank-ties">{result.ties?t('Amplitudes liées : rangs moyens et permutation des signes, pas la table sans ex æquo.','Tied magnitudes: midranks and sign permutation, not the no-tie table.'):t('Pas d’amplitudes non nulles liées. Convention Wilcox pour les zéros.','No tied nonzero magnitudes. Wilcox zero convention.')}</p>
 <p class="muted">{t('Modifications hypothétiques de l’exemple, pas de nouvelles mesures. Sous H₀, paires indépendantes et différences symétriques autour de zéro : les signes sont équiprobables conditionnellement aux amplitudes. Pas de preuve causale.','Hypothetical changes to the example, not new measurements. Under H₀, independent pairs and differences symmetric about zero: signs are equally likely conditional on magnitudes. No causal proof.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.25rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .65rem;border-radius:var(--radius);margin:.15rem}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.axis{stroke:var(--text-secondary)}.tail{fill:var(--accent-pk)}.central{fill:var(--text-secondary);opacity:.55}.observed{stroke:var(--text-primary);stroke-width:1.5;stroke-dasharray:3 2}.muted{color:var(--text-secondary)}table{width:100%;font-size:var(--text-sm);border-collapse:collapse;table-layout:fixed}td,th{padding:.25rem .1rem;text-align:center;border-bottom:1px solid var(--border-subtle);overflow-wrap:anywhere}caption{text-align:left;font-weight:600;margin:.3rem 0}
</style>