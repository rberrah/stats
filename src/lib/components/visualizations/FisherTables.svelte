<script>
 // @ts-nocheck
 import {language} from '$lib/preferences.js';
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale, {maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 import {pilotFisher} from '$lib/content/binaryLessons.js';
 let a=5,alternative='two';
 $: r=pilotFisher(a,alternative);
 $: current=r.tables.find(x=>x.observed);
</script>
<div class="viz">
 <p class="eyebrow">{t('Essai pilote fictif · marges fixes','Fictional pilot · fixed margins')}</p>
 <h3>{t('Quelles tables comptent dans la valeur p ?','Which tables contribute to the p-value?')}</h3>
 <label>{t('Guérisons groupe A','Group A recoveries')} : {a}<input type="range" min="1" max="6" bind:value={a}/></label>
 <label>{t('Alternative (à prédéfinir)','Alternative (prespecify)')}<select bind:value={alternative}><option value="two">{t('Bilatérale · ordre des probabilités','Two-sided · probability ordering')}</option><option value="greater">A &gt; B</option><option value="less">A &lt; B</option></select></label>
 <p>{t('Table observée','Observed table')} : A ({current.cells[0]}, {current.cells[1]}) · B ({current.cells[2]}, {current.cells[3]}). {t('Marges','Margins')} : 6/6, 7/5.</p>
 <svg viewBox="0 0 360 185" role="img" aria-label={t('Probabilités conditionnelles des six tables possibles','Conditional probabilities of the six possible tables')}>
 <line x1="25" x2="350" y1="144" y2="144" stroke="currentColor"/>
 {#each r.tables as row,i}{@const x=35+i*52}{@const h=120*row.probability/.4}
 <rect x={x} y={144-h} width="36" height={h} class="reference" class:included={row.included}/><text x={x+18} y={Math.max(10,140-h)} text-anchor="middle">{fmt(100*row.probability,1)}%</text><text x={x+18} y="160" text-anchor="middle">{row.x}{row.observed?' *':''}</text>{/each}
 <text x="180" y="178" text-anchor="middle">{t('Guérisons groupe A','Group A recoveries')}</text>
 </svg>
 <p>{t('Barres accentuées = tables incluses ; * = table observée. Les hauteurs représentent les probabilités sous H₀ à marges fixées.','Accent bars = included tables; * = observed table. Heights are conditional probabilities under H₀.')}</p>
 <table><caption>{t('Détail des tables','Table details')}</caption><thead><tr><th scope="col">a</th><th scope="col">P(a)</th><th scope="col">{t('Incluse','Included')}</th></tr></thead><tbody>{#each r.tables as row}<tr><th scope="row">{row.x}{row.observed?' *':''}</th><td>{fmt(row.probability,4)}</td><td>{row.included?t('Oui','Yes'):t('Non','No')}</td></tr>{/each}</tbody></table>
 <p><strong>P(a) = {fmt(r.observedProbability,4)} · <span data-testid="fisher-lesson-p">p = {fmt(r.p,4)}</span></strong></p>
 <p>{t('La valeur p est la somme des probabilités sélectionnées, et non la probabilité que H₀ soit vraie. Ne choisissez pas l’alternative après avoir vu les résultats.','The p-value sums selected probabilities; it is not the probability that H₀ is true. Do not select the alternative after seeing the results.')}</p>
 <button class="btn btn-outline" onclick={()=>{a=5;alternative='two'}}>{t('Revenir à l’exemple','Reset example')}</button>
</div><style>
.viz{min-width:0}label{display:flex;flex-direction:column;gap:4px;margin:.45rem 0;font-size:var(--text-sm)}input,select{min-height:44px;width:100%;accent-color:var(--accent-pk);font:inherit}select{color:var(--text-primary);background:var(--bg-primary);border:1px solid var(--border-strong)}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:var(--text-sm)}caption{text-align:left;font-weight:600}th,td{text-align:left;border-bottom:1px solid var(--border-strong);padding:.35rem;overflow-wrap:anywhere}svg{width:100%;height:auto;display:block}text{fill:var(--text-primary);font:11px var(--font-mono)}.reference{fill:var(--text-secondary)}.included{fill:var(--accent-pk);stroke:var(--text-primary)}p{font-size:var(--text-sm)}
</style>