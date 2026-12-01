<script>
  import {language} from '$lib/preferences.js';
  import {onMount} from 'svelte';
  import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
  import {proportionInterval,coverageComparison} from '$lib/content/proportionCoverage.js';
  /** @param {string} locale */
  function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
  $: t=translator($language==='en'?'en':'fr');
  /** @param {string} locale */
  function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
  $: fmt=formatter($language==='en'?'en-US':'fr-FR');

  // @ts-nocheck
  // Same simulated counts for both nominal 95% methods; actual coverage separately enumerated.
  let ptrue = 0.4;
  let n = 80;
  let seed = 7;
  /** @type {'wald'|'wilson'} */
  let method='wald',ready=false;
  onMount(()=>{const saved=readWorkshopState('proportion-coverage');ptrue=workshopNumber(saved?.ptrue,ptrue,.01,.99);n=workshopNumber(saved?.n,n,10,400,true);seed=workshopNumber(saved?.seed,seed,0,100000000,true);if(saved?.method==='wald'||saved?.method==='wilson')method=saved.method;ready=true;});
  $: if(ready)rememberWorkshopState('proportion-coverage',{ptrue,n,seed,method});
  $: coverage=coverageComparison(n,ptrue);
  $: zeroWald=proportionInterval(0,n,'wald');
  $: zeroWilson=proportionInterval(0,n,'wilson');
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
      const wald=proportionInterval(succ,n,'wald'),wilson=proportionInterval(succ,n,'wilson');
      const [lo,hi]=method==='wald'?wald:wilson;
      out.push({ f, lo, hi, wald, wilson, covers: lo <= ptrue+1e-14 && ptrue-1e-14 <= hi });
    }
    return out;
  })();
  $: nCover = samples.filter((s) => s.covers).length;

  const W = 460, H = 300, m = { top: 14, right: 14, bottom: 28, left: 14 };
  $: iW = W - m.left - m.right;
  $: iH = H - m.top - m.bottom;
  $: XMIN = Math.min(0,...samples.map(s=>Math.min(s.wald[0],s.wilson[0])));
  $: XMAX = Math.max(1,...samples.map(s=>Math.max(s.wald[1],s.wilson[1])));
  $: xOf = ((lo,hi,w)=>(/** @type {number} */ v)=>((v-lo)/(hi-lo))*w)(XMIN,XMAX,iW);
  $: rowY = (/** @type {number} */ k) => (k + 0.5) * (iH / K);
</script>

<div class="viz" data-testid="coverage-workshop" data-workshop-ready={ready}>
  <p class="hint">{t('Expérience binomiale fictive · mêmes 25 tirages pour les deux méthodes','Fictional binomial experiment · same 25 samples for both methods')}</p>
  <label>{t('Méthode affichée','Displayed method')}<select aria-label={t('Méthode affichée','Displayed method')} bind:value={method}><option value="wald">Wald</option><option value="wilson">Wilson</option></select></label>
  <div class="coverage-results">
    <strong>{t('Couverture calculée sur tous les nombres de succès possibles','Coverage calculated over all possible success counts')}</strong>
    <div>{t('Wald','Wald')} <span data-testid="coverage-wald">{fmt(100*coverage.wald,2)} %</span></div>
    <div class="coverage-track"><span style:width={100*coverage.wald+'%'}></span></div>
    <div>Wilson <span data-testid="coverage-wilson">{fmt(100*coverage.wilson,2)} %</span></div>
    <div class="coverage-track"><span style:width={100*coverage.wilson+'%'}></span></div>
    <p>{t('Cible : 95 %. Somme des probabilités binomiales des résultats dont l’IC contient p. Aucun bruit Monte-Carlo ; Wilson aussi peut s’écarter de 95 %.','Target: 95%. Sum of binomial probabilities of outcomes whose CI contains p. No Monte Carlo noise; Wilson can also differ from 95%.')}</p>
  </div>
  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t("Intervalles de confiance de plusieurs échantillons","Confidence intervals from repeated samples")}>
    <g transform={`translate(${m.left},${m.top})`}>
      <line x1={xOf(ptrue)} x2={xOf(ptrue)} y1="0" y2={iH} class="truth" />
      <text x={Math.max(58,Math.min(iW-58,xOf(ptrue)))} y={-3} class="truthlbl">{t("vraie valeur","true value")} p = {fmt(ptrue)}</text>
      {#each [0,.25,.5,.75,1] as v}<line x1={xOf(v)} x2={xOf(v)} y1="0" y2={iH} class="grid"/><text x={xOf(v)} y={iH+15} class="axis">{fmt(100*v,0)}%</text>{/each}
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
      <input type="range" min="0.01" max="0.99" step="0.01" bind:value={ptrue} /></label>
    <label>{t("n (taille de chaque échantillon)","n (sample size)")} <span>{n}</span>
      <input type="range" min="10" max="400" step="10" bind:value={n} /></label>
  </div>
  <p data-testid="coverage-zero">{t('Si aucun événement n’est observé :','If no events are observed:')} Wald [{fmt(100*zeroWald[0])} ; {fmt(100*zeroWald[1])}] %, Wilson [{fmt(100*zeroWilson[0])} ; {fmt(100*zeroWilson[1])}] %. {t('Probabilité de zéro événement dans ce scénario','Probability of zero events in this scenario')} : {fmt(100*coverage.zero,2)} %.</p>
  <p class="hint">{t("L’IC de Wald vise une couverture de 95 % en répétant l’étude. La couverture réelle peut s’écarter de 95 %, surtout aux petits effectifs ou près de 0 et 1. Augmenter n réduit généralement la largeur des IC. Les bornes de Wald ne sont pas tronquées à [0,1] ; le graphique élargit son axe si nécessaire. Le résultat sur 25 tirages n’est pas une estimation précise de la couverture.","The Wald interval targets 95% coverage across repeated studies. Actual coverage can differ, especially at small sample sizes or near 0 and 1. Increasing n generally narrows intervals. Wald limits are not truncated to [0,1]; the plot expands its axis when needed. Coverage in just 25 samples is not a precise estimate.")}</p>
</div>

<style>
  .viz { border: 1px solid var(--border-subtle); border-radius: var(--radius); padding: var(--space-4); background: var(--bg-tertiary); }
  svg { width: 100%; height: auto; display: block; }
  .truth { stroke: var(--accent-pk); stroke-width: 2; stroke-dasharray: 4 3; }
  .truthlbl { font-size: 10px; fill: var(--accent-pk); text-anchor: middle; font-family: var(--font-mono); font-weight: 700; }
  .axis{fill:var(--text-secondary);font:10px var(--font-mono);text-anchor:middle}.grid{stroke:var(--border-subtle);stroke-width:1} .ci { stroke: var(--accent-ai); stroke-width: 2.4; }
  .ci.miss { stroke: #c0392b; stroke-dasharray: 4 2; }
  .dot { fill: var(--accent-ai); }
  .dot.miss { fill: #c0392b; }
  .stats { display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center; justify-content: center; margin: var(--space-3) 0 var(--space-2); }
  .pill { font-family: var(--font-mono); font-size: var(--text-xs); padding: 3px 10px; border-radius: 999px; font-weight: 700; }
  .pill.cover { background: color-mix(in srgb, var(--accent-ai) 16%, var(--bg-primary)); color: var(--accent-ai); }
  .pill.miss { background: color-mix(in srgb, #c0392b 14%, var(--bg-primary)); color: #c0392b; }
  button { font-family: var(--font-mono); font-size: var(--text-xs); padding: 4px 12px; border: 1px solid var(--accent-pk); background: var(--bg-primary); color: var(--accent-pk); border-radius: 999px; cursor: pointer; font-weight: 700; }
  button:hover { background: var(--accent-pk); color: #fff; }
  .controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%,200px), 1fr)); gap: var(--space-2) var(--space-4); margin-top: var(--space-2); }
  label { font-size: var(--text-xs); color: var(--text-secondary); display: flex; flex-direction: column; gap: 2px; font-family: var(--font-mono); }
  label span { color: var(--accent-pk); font-weight: 700; }
  input[type=range] { width: 100%; accent-color: var(--accent-pk); }
  select{width:100%;min-height:44px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);font:inherit} .coverage-results{margin:.65rem 0;font-size:var(--text-sm)}.coverage-results>div:not(.coverage-track){display:flex;justify-content:space-between;gap:.5rem}.coverage-track{height:8px;position:relative;background:var(--bg-primary);border:1px solid var(--border-strong);margin:.3rem 0 .6rem}.coverage-track span{height:100%;display:block;background:var(--accent-pk)}.coverage-track::after{content:'';position:absolute;left:95%;top:-2px;bottom:-2px;border-left:2px solid var(--text-primary)}button,input[type=range]{min-height:44px}.viz{min-width:0;max-width:100%} .hint { font-size: var(--text-xs); color: var(--text-muted); margin: var(--space-3) 0 0; text-align: center; }
</style>
