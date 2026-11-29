<script>
  // @ts-nocheck
  import {language} from '$lib/preferences.js';
  import {qqData} from '$lib/content/qq.js';
  /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
  /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n)=>n.toLocaleString(locale, {maximumFractionDigits:2});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
  let shape='normal', mu=0, sigma=1;
  $: result=qqData(shape,mu,sigma);
  $: low=Math.min(result.points[0].y,...result.line);
  $: high=Math.max(result.points[24].y,...result.line);
  $: pad=(high-low)*.08;
  $: y=((lo,hi,padding)=>(/** @type {number} */ v)=>210-(v-lo+padding)/(hi-lo+2*padding)*190)(low,high,pad);
  const x=(v)=>58+(v+2.2)/4.4*332;
</script>
<div class="viz">
  <h3>{t('Graphique Q–Q normal','Normal Q–Q plot')}</h3>
  <svg viewBox="0 0 420 268" role="img" aria-label={t('Quantiles normaux théoriques et observations ordonnées','Theoretical normal quantiles and ordered observations')}>
    <line x1="58" x2="390" y1="210" y2="210" class="axis"/>
    <line x1="58" x2="58" y1="20" y2="210" class="axis"/>
    {#each [-2,-1,0,1,2] as z}
      <text x={x(z)} y="226" text-anchor="middle">{z}</text>
    {/each}
    {#each [low,(low+high)/2,high] as v}
      <text x="52" y={y(v)+4} text-anchor="end">{fmt(v)}</text>
    {/each}
    <line x1={x(result.points[0].x)} y1={y(result.line[0])} x2={x(result.points[24].x)} y2={y(result.line[1])} class="reference"/>
    {#each result.points as p}<circle cx={x(p.x)} cy={y(p.y)} r="3.3" class="point"/>{/each}
    <text x="224" y="249" text-anchor="middle">{t('Quantiles normaux théoriques','Theoretical normal quantiles')}</text>
    <text transform="translate(12 115) rotate(-90)" text-anchor="middle">{t('Observations ordonnées','Ordered observations')}</text>
  </svg>
  <label>{t('Forme des données simulées','Shape of simulated data')}
    <select bind:value={shape}>
      <option value="normal">{t('Tirage gaussien','Gaussian draw')}</option>
      <option value="skew">{t('Asymétrie à droite','Right skew')}</option>
      <option value="tails">{t('Queues accentuées (cube)','Emphasized tails (cube)')}</option>
      <option value="outlier">{t('Valeur extrême ajoutée','Added extreme value')}</option>
    </select>
  </label>
  <div class="controls">
    <label>{t('Décalage','Location shift')} : {fmt(mu)}<input type="range" min="-3" max="3" step=".1" bind:value={mu}/></label>
    <label>{t('Facteur d’échelle','Scale factor')} : {fmt(sigma)}<input type="range" min=".5" max="2.5" step=".1" bind:value={sigma}/></label>
  </div>
  <p>{t('Droite pointillée : moyenne + écart-type × quantile théorique.','Dashed line: mean + standard deviation × theoretical quantile.')} {t('Moyenne','Mean')} = {fmt(result.mean)} · {t('Écart-type','SD')} = {fmt(result.sd)}.</p>
  <p>{t('25 observations fictives : même tirage transformé. Comparez les formes plutôt que de rechercher un alignement parfait. Les axes s’adaptent aux données. Ni test formel ni enveloppe de confiance.','25 fictional observations: transformations of the same draw. Compare patterns rather than expecting perfect alignment. Axes adapt to the data. Neither a formal test nor a confidence envelope.')}</p>
</div>
<style>
.viz{border:1px solid var(--border-subtle);border-radius:var(--radius);padding:var(--space-4);background:var(--bg-tertiary)}
svg{width:100%;height:auto;display:block}text{fill:var(--text-secondary);font:10px var(--font-mono)}.axis{stroke:var(--border-strong)}.reference{stroke:var(--text-secondary);stroke-width:1.6;stroke-dasharray:5 3}.point{fill:var(--accent-pk);stroke:var(--bg-primary);stroke-width:.7}
.controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:var(--space-3)}
label{display:flex;flex-direction:column;gap:4px;font-size:var(--text-sm);color:var(--text-secondary);min-width:0}select{font:inherit;min-height:44px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);max-width:100%}input{width:100%;min-height:44px;accent-color:var(--accent-pk)}p{font-size:var(--text-sm);color:var(--text-secondary)}
</style>
