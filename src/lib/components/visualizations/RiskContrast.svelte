<script>
  // @ts-nocheck
  import {language} from '$lib/preferences.js';
  /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
  /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=1)=>n.toLocaleString(locale, {minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');
  let baseline=12, rr=0.67;
  $: control=baseline/100;
  $: treated=control*rr;
  $: arr=control-treated;
  $: or=treated/(1-treated)/(control/(1-control));
</script>
<div class="viz">
  <p class="eyebrow">{t('Expérience fictive · pas des données RECOVERY','Fictional experiment · not RECOVERY data')}</p>
  <h3>{t('Même effet relatif, bénéfice absolu différent','Same relative effect, different absolute benefit')}</h3>
  <label>{t('Risque de référence','Reference risk')} : {fmt(baseline,0)} %<input type="range" min="2" max="60" step="1" bind:value={baseline}/></label>
  <label>{t('Rapport de risques supposé','Assumed risk ratio')} : {fmt(rr,2)}<input type="range" min=".25" max="1.5" step=".01" bind:value={rr}/></label>
  <svg viewBox="0 0 360 128" role="img" aria-label={t('Comparaison des risques sur la même échelle de 0 à 100 %','Risk comparison on a common 0–100% scale')}>
    <rect x="14" y="23" width="332" height="19" class="track"/><rect x="14" y="23" width={332*control} height="19" class="control"/>
    <text x="14" y="17">{t('Référence','Reference')} · {fmt(control*100)} %</text>
    <rect x="14" y="73" width="332" height="19" class="track"/><rect x="14" y="73" width={332*treated} height="19" class="treated"/>
    <text x="14" y="67">{t('Traitement','Treatment')} · {fmt(treated*100)} %</text>
    <text x="14" y="112">0 %</text><text x="346" y="112" text-anchor="end">100 %</text>
  </svg>
  <dl><div><dt>RR</dt><dd>{fmt(rr,2)}</dd></div><div><dt>OR</dt><dd>{fmt(or,2)}</dd></div><div><dt>{t('Réduction absolue','Absolute reduction')}</dt><dd>{fmt(100*arr)} {t('points','pp')}</dd></div><div><dt>{arr>0?'NNT':arr<0?'NNH':'NNT / NNH'}</dt><dd>{Math.abs(arr)<1e-12?'—':Math.ceil(1/Math.abs(arr)-1e-12)}</dd></div></dl>
  <p>{t('Fixez RR à 0,50. Comparez un risque de référence de 2 % puis de 40 %. Le bénéfice relatif reste identique ; combien d’événements sont évités pour 100 personnes ?','Set RR to 0.50. Compare reference risks of 2% and 40%. Relative benefit stays the same; how many events are avoided per 100 people?')}</p>
  <p class="muted">{t('Contrastes déterministes supposés à horizon fixe, sans échantillonnage ni IC. Aucune extrapolation clinique ; l’effet relatif n’est pas garanti constant entre populations.','Assumed deterministic fixed-horizon contrasts, without sampling or CIs. No clinical extrapolation; relative effects need not be constant across populations.')}</p>
</div>
<style>
.viz{background:var(--bg-tertiary);border:1px solid var(--border-subtle);border-radius:var(--radius);padding:var(--space-4)}label{display:flex;flex-direction:column;gap:4px;margin:.6rem 0;font-size:var(--text-sm)}input{width:100%;min-height:44px;accent-color:var(--accent-pk)}svg{width:100%;height:auto}text{fill:var(--text-primary);font:11px var(--font-mono)}.track{fill:var(--bg-secondary);stroke:var(--border-strong)}.control{fill:var(--text-secondary)}.treated{fill:var(--accent-pk)}dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}dl div{padding:8px;background:var(--bg-secondary)}dt{font-size:var(--text-xs)}dd{margin:0;font-weight:700}p{font-size:var(--text-sm)}
</style>
