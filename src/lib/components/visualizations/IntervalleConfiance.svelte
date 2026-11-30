<script>
  import {language} from '$lib/preferences.js';
  /** @param {string} locale */
  function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
  $: t=translator($language==='en'?'en':'fr');
  $: fmt=(/** @type {number} */ n,d=2)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});

  // @ts-nocheck
  // Intervalle de confiance à 95 %. On simule de nombreux échantillons ; pour chacun
  // on calcule l'IC f ± 1,96·√(f(1−f)/n). En moyenne 95 % de ces intervalles
  // contiennent la vraie valeur p — les autres la manquent (surlignés).
  let ptrue = 0.4;
  let n = 80;
  let seed = 7;
  const K = 25; // nombre d'échantillons affichés

  /** @param {number} s */
  function makeRng(s) {
    let a = s >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  $: samples = (() => {
    const rng = makeRng(seed * 1000 + n + Math.round(ptrue * 100));
    const out = [];
    for (let k = 0; k < K; k++) {
      let succ = 0;
      for (let i = 0; i < n; i++) if (rng() < ptrue) succ++;
      const f = succ / n;
      const se = Math.sqrt((f * (1 - f)) / n); // Exact Wald formula; degenerate at f=0 or 1.
      const lo = f - 1.96 * se, hi = f + 1.96 * se;
      out.push({ f, lo, hi, covers: lo <= ptrue && ptrue <= hi });
    }
    return out;
  })();
  $: nCover = samples.filter((s) => s.covers).length;

  const W = 460, H = 300, m = { top: 14, right: 14, bottom: 28, left: 14 };
  $: iW = W - m.left - m.right;
  $: iH = H - m.top - m.bottom;
  $: XMIN = Math.min(0,...samples.map(s=>s.lo));
  $: XMAX = Math.max(1,...samples.map(s=>s.hi));
  $: xOf = ((lo,hi,w)=>(/** @type {number} */ v)=>((v-lo)/(hi-lo))*w)(XMIN,XMAX,iW);
  $: rowY = (/** @type {number} */ k) => (k + 0.5) * (iH / K);
</script>

<div class="viz">
  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t("Intervalles de confiance de plusieurs échantillons","Confidence intervals from repeated samples")}>
    <g transform={`translate(${m.left},${m.top})`}>
      <line x1={xOf(ptrue)} x2={xOf(ptrue)} y1="0" y2={iH} class="truth" />
      <text x={xOf(ptrue)} y={iH+18} class="truthlbl">{t("vraie valeur","true value")} p = {fmt(ptrue)}</text>
      {#each samples as s, k}
        <line x1={xOf(s.lo)} x2={xOf(s.hi)} y1={rowY(k)} y2={rowY(k)} class="ci" class:miss={!s.covers} />
        <circle cx={xOf(s.f)} cy={rowY(k)} r="2.6" class="dot" class:miss={!s.covers} />
      {/each}
    </g>
  </svg>

  <div class="stats">
    <span class="pill cover">{nCover}/{K} {t("contiennent p","cover p")} ({Math.round(nCover/K*100)} %)</span>
    <span class="pill miss">{K-nCover} {t("manquent p","miss p")}</span>
    <button on:click={() => (seed += 1)}>{t("Rééchantillonner","Resample")} ↻</button>
  </div>

  <div class="controls">
    <label>{t("p (vraie valeur)","p (true value)")} <span>{fmt(ptrue)}</span>
      <input type="range" min="0.1" max="0.9" step="0.05" bind:value={ptrue} /></label>
    <label>{t("n (taille de chaque échantillon)","n (sample size)")} <span>{n}</span>
      <input type="range" min="20" max="400" step="10" bind:value={n} /></label>
  </div>
  <p class="hint">{t("L’IC de Wald vise une couverture de 95 % en répétant l’étude. La couverture réelle peut s’écarter de 95 %, surtout aux petits effectifs ou près de 0 et 1. Augmenter n réduit généralement la largeur des IC. Les bornes de Wald ne sont pas tronquées à [0,1] ; le graphique élargit son axe si nécessaire. Le résultat sur 25 tirages n’est pas une estimation précise de la couverture.","The Wald interval targets 95% coverage across repeated studies. Actual coverage can differ, especially at small sample sizes or near 0 and 1. Increasing n generally narrows intervals. Wald limits are not truncated to [0,1]; the plot expands its axis when needed. Coverage in just 25 samples is not a precise estimate.")}</p>
</div>

<style>
  .viz { border: 1px solid var(--border-subtle); border-radius: var(--radius); padding: var(--space-4); background: var(--bg-tertiary); }
  svg { width: 100%; height: auto; display: block; }
  .truth { stroke: var(--accent-pk); stroke-width: 2; stroke-dasharray: 4 3; }
  .truthlbl { font-size: 10px; fill: var(--accent-pk); text-anchor: middle; font-family: var(--font-mono); font-weight: 700; }
  .ci { stroke: var(--accent-ai); stroke-width: 2.4; }
  .ci.miss { stroke: #c0392b; }
  .dot { fill: var(--accent-ai); }
  .dot.miss { fill: #c0392b; }
  .stats { display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center; justify-content: center; margin: var(--space-3) 0 var(--space-2); }
  .pill { font-family: var(--font-mono); font-size: var(--text-xs); padding: 3px 10px; border-radius: 999px; font-weight: 700; }
  .pill.cover { background: color-mix(in srgb, var(--accent-ai) 16%, var(--bg-primary)); color: var(--accent-ai); }
  .pill.miss { background: color-mix(in srgb, #c0392b 14%, var(--bg-primary)); color: #c0392b; }
  button { font-family: var(--font-mono); font-size: var(--text-xs); padding: 4px 12px; border: 1px solid var(--accent-pk); background: var(--bg-primary); color: var(--accent-pk); border-radius: 999px; cursor: pointer; font-weight: 700; }
  button:hover { background: var(--accent-pk); color: #fff; }
  .controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-2) var(--space-4); margin-top: var(--space-2); }
  label { font-size: var(--text-xs); color: var(--text-secondary); display: flex; flex-direction: column; gap: 2px; font-family: var(--font-mono); }
  label span { color: var(--accent-pk); font-weight: 700; }
  input[type=range] { width: 100%; accent-color: var(--accent-pk); }
  .hint { font-size: var(--text-xs); color: var(--text-muted); margin: var(--space-3) 0 0; text-align: center; }
</style>
