<script>
 // @ts-nocheck
 import {language} from '$lib/preferences.js';
 $: t=(fr,en)=>$language==='en'?en:fr;
 $: fmt=(n,d=2)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{maximumFractionDigits:d});
 $: pf=n=>n<.0001?n.toExponential(2):fmt(n,4);
 import {hospitalTable} from '$lib/content/binaryLessons.js';
 let a=20,b=30,c=40;
 $: r=hospitalTable([a,b,c]);
</script>
<div class="viz">
 <p class="eyebrow">{t('Données fictives · trois centres','Fictional data · three centers')}</p>
 <h3>{t('Observer les écarts à l’indépendance','Explore departures from independence')}</h3>
 <label>{t('Infections centre 1 / 200','Center 1 infections / 200')} : {a}<input type="range" min="0" max="200" bind:value={a}/></label>
 <label>{t('Infections centre 2 / 200','Center 2 infections / 200')} : {b}<input type="range" min="0" max="200" bind:value={b}/></label>
 <label>{t('Infections centre 3 / 200','Center 3 infections / 200')} : {c}<input type="range" min="0" max="200" bind:value={c}/></label>
 {#if r}
 <table><caption>{t('Observé / attendu ; résidu signé ; contribution','Observed / expected; signed residual; contribution')}</caption><thead><tr><th scope="col">{t('Centre','Center')}</th><th scope="col">{t('Infection','Infection')}</th><th scope="col">{t('Sans infection','No infection')}</th></tr></thead><tbody>
 {#each r.rows as row,i}<tr><th scope="row">{i+1}</th>{#each row as cell}<td><strong>{cell.observed} / {fmt(cell.expected,1)}</strong><small>r = {fmt(cell.residual)}</small><small>χ² = {fmt(cell.contribution)}</small></td>{/each}</tr>{/each}
 </tbody></table>
 <svg viewBox="0 0 360 138" role="img" aria-label={t('Proportions d’infection et proportion commune','Infection proportions and pooled proportion')}>
 {#each [a,b,c] as n,i}<text x="12" y={15+i*36}>{t('Centre','Center')} {i+1} · {fmt(n/2,1)} %</text><rect x="12" y={20+i*36} width="336" height="14" class="track"/><rect x="12" y={20+i*36} width={336*n/200} height="14" class="bar"/>{/each}
 <line x1={12+336*r.events/600} x2={12+336*r.events/600} y1="18" y2="107" class="common"/><text x="12" y="126">{t('Pointillés : proportion commune','Dashed line: pooled proportion')} {fmt(100*r.events/600,1)} %</text>
 </svg>
 <p data-testid="hospital-stat"><strong>χ² = {fmt(r.chi2)} · {t('ddl','df')} = 2 · p = {pf(r.p)}</strong></p>
 {#if r.sparse}<p class="feedback">{t('Attendu inférieur à 5 : valeur p asymptotique à interpréter avec prudence ; envisager une approche exacte ou par simulation adaptée au plan.','Expected count below 5: interpret the asymptotic p-value cautiously; consider an exact or simulation approach appropriate to the design.')}</p>{/if}
 <p>{t('Les écarts signés ne sont pas des tests post-hoc. Des différences de recrutement, de suivi ou une dépendance intra-centre peuvent invalider une interprétation naïve.','Signed deviations are not post-hoc tests. Case mix, follow-up differences or within-center dependence can invalidate a naive interpretation.')}</p>
 {:else}<p class="feedback" role="status">{t('Une colonne est vide : aucun χ² défini pour cette table.','One column is empty: no chi-square defined for this table.')}</p>{/if}
 <button class="btn btn-outline" onclick={()=>{a=20;b=30;c=40}}>{t('Revenir à l’exemple','Reset example')}</button>
</div><style>
.viz{min-width:0}label{display:flex;flex-direction:column;gap:4px;margin:.45rem 0;font-size:var(--text-sm)}input,select{min-height:44px;width:100%;accent-color:var(--accent-pk);font:inherit}select{color:var(--text-primary);background:var(--bg-primary);border:1px solid var(--border-strong)}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:var(--text-sm)}caption{text-align:left;font-weight:600}th,td{text-align:left;border-bottom:1px solid var(--border-strong);padding:.35rem;overflow-wrap:anywhere}svg{width:100%;height:auto;display:block}text{fill:var(--text-primary);font:11px var(--font-mono)}.track{fill:var(--bg-secondary);stroke:var(--border-strong)}.bar{fill:var(--accent-pk)}.reference{fill:var(--text-secondary)}.included{fill:var(--accent-pk);stroke:var(--text-primary)}.common{stroke:var(--text-primary);stroke-width:2;stroke-dasharray:4 3}dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}dl div{padding:8px;background:var(--bg-secondary)}dt{font-size:var(--text-xs)}dd{margin:0;font-weight:600;overflow-wrap:anywhere}small{display:block;color:var(--text-secondary)}p{font-size:var(--text-sm)}.feedback{border-left:3px solid var(--accent-pk);padding:.5rem}
</style>