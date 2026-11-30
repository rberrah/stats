<script>
 // @ts-nocheck
 import {language} from '$lib/preferences.js';
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale, {maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
 $: pf=((/** @type {(n:number,d?:number)=>string} */ format)=>(/** @type {number} */ n)=>n<.0001?n.toExponential(2):format(n,4))(fmt);
 import {contingency} from '$lib/tools/contingency.js';
 import {recoveryCounts} from '$lib/content/binaryLessons.js';
 let preset='fiction',a=60,c=36,mult=1;
 $: cells=preset==='recovery'?[...recoveryCounts]:[a*mult,(200-a)*mult,c*mult,(200-c)*mult];
 $: r=contingency(cells);
 $: pooled=(cells[0]+cells[2])/r.N;
 $: se=Math.sqrt(pooled*(1-pooled)*(1/(cells[0]+cells[1])+1/(cells[2]+cells[3])));
 $: z=r.rd/se;
 function reset(){preset='fiction';a=60;c=36;mult=1;}
</script>
<div class="viz">
 <p class="eyebrow">{t('Expérience guidée','Guided experiment')}</p>
 <h3>{t('Comparer deux proportions indépendantes','Compare two independent proportions')}</h3>
 <label>{t('Données','Data')}<select bind:value={preset}><option value="fiction">{t('Essai fictif de guérison','Fictional recovery trial')}</option><option value="recovery">RECOVERY · NEJM 2021</option></select></label>
 {#if preset==='fiction'}
 <label>{t('Guérisons groupe 1 sur 200','Group 1 recoveries out of 200')} : {a}<input type="range" min="1" max="199" bind:value={a}/></label>
 <label>{t('Guérisons groupe 2 sur 200','Group 2 recoveries out of 200')} : {c}<input type="range" min="1" max="199" bind:value={c}/></label>
 <label>{t('Multiplicateur d’effectif fictif','Fictional sample size multiplier')} : ×{mult}<input type="range" min="1" max="10" bind:value={mult}/></label>
 <p>{t('Chaque scénario représente de nouveaux sujets indépendants, non la duplication des mêmes observations.','Each scenario represents new independent subjects, not duplicates of the same observations.')}</p>
 {:else}<p>{t('Décès observés à 28 jours : dexaméthasone vs soins usuels. Effectifs publiés fixes ; pas de reconstruction du suivi.','Observed deaths by day 28: dexamethasone vs usual care. Fixed published counts; no reconstruction of follow-up.')} <a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">PMID 32678530</a>.</p>{/if}
 <table><caption>{t('Observés / attendus sous H₀','Observed / expected under H₀')}</caption><thead><tr><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('Événement','Event')}</th><th scope="col">{t('Sans événement','No event')}</th></tr></thead><tbody>
 {#each [0,1] as i}<tr><th scope="row">{i+1}</th>{#each [0,1] as j}<td>{cells[2*i+j]} / {fmt(r.expected[2*i+j],1)}</td>{/each}</tr>{/each}
 </tbody></table>
 <svg viewBox="0 0 360 112" role="img" aria-label={t('Proportions observées sur une échelle commune','Observed proportions on a common scale')}>
 {#each [r.risk1,r.risk2] as value,i}<text x="12" y={14+i*42}>{t('Groupe','Group')} {i+1} · {fmt(value*100,1)} %</text><rect x="12" y={20+i*42} width="336" height="14" class="track"/><rect x="12" y={20+i*42} width={336*value} height="14" class="bar" class:reference={i===1}/>{/each}<text x="12" y="106">0 %</text><text x="348" y="106" text-anchor="end">100 %</text>
 </svg>
 <dl><div><dt>{t('Différence G1 − G2','Difference G1 − G2')}</dt><dd data-testid="binary-rd">{fmt(100*r.rd)} {t('points','pp')}</dd></div><div><dt>{t('IC 95 % de Wald','95% Wald CI')}</dt><dd>{r.rdCI?'['+r.rdCI.map(x=>fmt(100*x)).join(' ; ')+']':'—'}</dd></div><div><dt>{t('Proportion commune','Pooled proportion')}</dt><dd>{fmt(100*pooled)} %</dd></div><div><dt>z / χ²</dt><dd>{fmt(z)} / {fmt(r.chi2)}</dd></div><div><dt>p · Pearson</dt><dd data-testid="binary-p">{pf(r.pearsonP)}</dd></div><div><dt>p · Fisher</dt><dd>{pf(r.fisherP)}</dd></div></dl>
 {#if r.sparse}<p class="feedback">{t('Au moins un attendu est inférieur à 5. Les approximations peuvent être fragiles ; Fisher est une option pour ce plan indépendant.','At least one expected count is below 5. Approximations may be unreliable; Fisher is an option for this independent design.')}</p>{/if}
 <p>{t('Comparez ×1 et ×5 : différence identique, incertitude différente. Le test et l’IC utilisent des erreurs-standard différentes. Les calculs bruts ne garantissent pas la causalité.','Compare ×1 and ×5: same difference, different uncertainty. The test and CI use different standard errors. Crude calculations do not establish causality.')}</p>
 <button class="btn btn-outline" onclick={reset}>{t('Revenir à l’exemple','Reset example')}</button>
</div><style>
.viz{min-width:0}label{display:flex;flex-direction:column;gap:4px;margin:.45rem 0;font-size:var(--text-sm)}input,select{min-height:44px;width:100%;accent-color:var(--accent-pk);font:inherit}select{color:var(--text-primary);background:var(--bg-primary);border:1px solid var(--border-strong)}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:var(--text-sm)}caption{text-align:left;font-weight:600}th,td{text-align:left;border-bottom:1px solid var(--border-strong);padding:.35rem;overflow-wrap:anywhere}svg{width:100%;height:auto;display:block}text{fill:var(--text-primary);font:11px var(--font-mono)}.track{fill:var(--bg-secondary);stroke:var(--border-strong)}.bar{fill:var(--accent-pk)}.reference{fill:var(--text-secondary)}dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}dl div{padding:8px;background:var(--bg-secondary)}dt{font-size:var(--text-xs)}dd{margin:0;font-weight:600;overflow-wrap:anywhere}p{font-size:var(--text-sm)}.feedback{border-left:3px solid var(--accent-pk);padding:.5rem}
</style>