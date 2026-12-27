<script>
  // @ts-nocheck
  import {nntScenarios,reciprocalInterval} from '$lib/game/nnt-interval.js';
  let {lang='fr'}=$props();
  const t=(fr,en)=>lang==='en'?en:fr;
  const scenarios=nntScenarios();
  let selected=$state('observed');
  let s=$derived(scenarios.find(x=>x.id===selected));
  let r=$derived(reciprocalInterval(s));
  const fmt=(n,d=2)=>n.toLocaleString(lang==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const label=id=>id==='observed'?t('RECOVERY : IC observé','RECOVERY: observed CI'):id==='near'?t('IC proche de zéro (fictif)','CI near zero (hypothetical)'):t('IC traversant zéro (fictif)','CI crossing zero (hypothetical)');
  let arrMin=$derived(-1);
  let arrMax=$derived(7);
  const arrPct=n=>100*(n-arrMin)/(arrMax-arrMin);
  let maxN=$derived(Math.max(100,...[r.benefit,r.harm].filter(Boolean).map(b=>b.max??b.min*1.4),r.point?.value??0)*1.12);
  const nPct=n=>100*n/maxN;
  let branches=$derived([{id:'benefit',range:r.benefit,name:t('Bénéfice (NNT)','Benefit (NNT)')},{id:'harm',range:r.harm,name:t('Préjudice (NNH)','Harm (NNH)')}]);
</script>
<figure id="nnt-reciprocal" class="reciprocal" aria-labelledby="nnt-visual-title">
  <h3 id="nnt-visual-title">{t('Visualiser l’inverse : du risque absolu au NNT','Visualise reciprocation: from absolute risk to NNT')}</h3>
  <p>{t('Même réduction de risque ponctuelle, trois intervalles. Changez l’incertitude, pas l’effet estimé. Seul le premier scénario utilise les effectifs publiés ; les deux autres sont fictifs.','Same point risk reduction, three intervals. Change uncertainty, not the estimated effect. Only the first scenario uses published counts; the other two are hypothetical.')}</p>
  <div class="choices" role="group" aria-label={t('Choisir un intervalle','Choose an interval')}>
    {#each scenarios as scenario}
      <button type="button" class:active={selected===scenario.id} aria-pressed={selected===scenario.id} data-testid={'nnt-scenario-'+scenario.id} onclick={()=>selected=scenario.id}>{label(scenario.id)}</button>
    {/each}
  </div>
  <div class="plot">
    <strong>{t('1. Réduction absolue du risque (points de pourcentage)','1. Absolute risk reduction (percentage points)')}</strong>
    <p data-testid="nnt-arr-range">{t('Estimation','Estimate')} {fmt(s.point)} · {t('IC','CI')} [{fmt(s.lo)} ; {fmt(s.hi)}]</p>
    <div class="track arr-track" aria-hidden="true">
      <span class="zero" style:left={arrPct(0)+'%'}></span>
      <span class="interval arr" style:left={arrPct(s.lo)+'%'} style:width={arrPct(s.hi)-arrPct(s.lo)+'%'}></span>
      <span class="dot" style:left={arrPct(s.point)+'%'}></span>
    </div>
    <div class="ticks" aria-hidden="true"><span>{fmt(arrMin,0)}</span><span class="tick-zero" style:left={arrPct(0)+'%'}>0</span><span>{fmt(arrMax,0)}</span></div>
    <p class="legend">{t('Trait vertical : effet nul · segment : intervalle · point : estimation','Vertical line: null effect · segment: interval · dot: estimate')}</p>
  </div>
  <div class="transform">{t('↓ Inverse : 100 / réduction absolue en points','↓ Reciprocal: 100 / absolute risk reduction in pp')}</div>
  <div class="plot">
    <strong>{t('2. NNT ou NNH (nombre de personnes)','2. NNT or NNH (number of people)')}</strong>
    {#if r.point}<p>{t('Estimation ponctuelle','Point estimate')} : {r.point.kind==='benefit'?'NNT':'NNH'} {fmt(r.point.value)}</p>{/if}
    {#each branches as branch}
      <div class="branch" data-testid={'nnt-branch-'+branch.id} data-present={String(branch.range!==null)}>
        <strong>{branch.name}</strong>
        {#if branch.range}
          <span class="range">[{fmt(branch.range.min)} ; {branch.range.max===null?'∞':fmt(branch.range.max)}{branch.range.max===null?'[':']'}</span>
          <div class="track" aria-hidden="true">
            <span class="interval" class:harm={branch.id==='harm'} class:unbounded={branch.range.max===null} style:left={nPct(branch.range.min)+'%'} style:width={(branch.range.max===null?100:nPct(branch.range.max))-nPct(branch.range.min)+'%'}></span>
            {#if r.point?.kind===branch.id}<span class="dot" style:left={nPct(r.point.value)+'%'}></span>{/if}
          </div>
        {:else}
          <span class="range">{t('Pas de valeur dans cette direction','No value in this direction')}</span>
        {/if}
      </div>
    {/each}
    <div class="ticks" aria-hidden="true"><span>0</span><span>{fmt(maxN,0)}</span></div>
    <p class="legend">{t('Échelle linéaire commune aux deux branches, adaptée au scénario. Une flèche indique une branche sans borne supérieure finie.','Linear scale shared by both branches, adapted to the scenario. An arrow indicates a branch without a finite upper bound.')}</p>
  </div>
  <figcaption data-testid="nnt-visual-feedback" aria-live="polite">
    {#if selected==='observed'}
      {t('Le NNT brut ponctuel est proche de 36 ; l’inversion des bornes produit environ 20 à 178. Le résultat moyen n’est pas une garantie individuelle.','The crude point NNT is close to 36; reversing and reciprocating the endpoints gives about 20 to 178. The average result is not an individual guarantee.')}
    {:else if selected==='near'}
      {t('La borne inférieure de RRA s’approche de zéro : la borne supérieure du NNT explose, malgré la même estimation ponctuelle.','The lower ARR endpoint approaches zero: the upper NNT endpoint grows dramatically, despite the identical point estimate.')}
    {:else}
      {t('L’intervalle contient zéro. L’inverse n’est pas défini à zéro : deux branches non bornées apparaissent, l’une compatible avec un bénéfice, l’autre avec un préjudice. Un seul intervalle fini serait incorrect.','The interval contains zero. The reciprocal is undefined at zero: two unbounded branches appear, one compatible with benefit, the other with harm. A single finite interval would be incorrect.')}
    {/if}
  </figcaption>
</figure>
<style>
  .reciprocal{margin:1rem 0;padding:clamp(.65rem,2vw,1.1rem);border:1px solid currentColor;border-radius:.65rem;min-width:0}
  h3{margin-top:0}.choices{display:flex;flex-wrap:wrap;gap:.45rem;margin:.75rem 0}
  button{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:.4rem;padding:.45rem .65rem;text-align:left;max-width:100%;overflow-wrap:normal;cursor:pointer}
  button.active{border:2px solid currentColor;font-weight:700;box-shadow:inset 0 -3px 0 #0891b2}
  .plot{padding:.75rem 0}.plot p{margin:.4rem 0}.track{height:1.75rem;position:relative;margin:.35rem .3rem 0;border-bottom:1px solid currentColor;box-sizing:border-box}
  .interval{height:.45rem;position:absolute;top:.62rem;background:#0e7490;border:1px solid currentColor;border-radius:4px;box-sizing:border-box;min-width:1px}
  .interval.harm{background:#b45309}.interval.unbounded{border-radius:4px 0 0 4px}
  .interval.unbounded::after{content:'';position:absolute;right:0;top:50%;width:.65rem;height:.65rem;border-right:2px solid currentColor;border-top:2px solid currentColor;transform:translateY(-50%) rotate(45deg)}
  .zero{position:absolute;height:100%;border-left:2px dashed currentColor;top:0;z-index:1}
  .dot{position:absolute;top:.42rem;width:.8rem;height:.8rem;border:2px solid currentColor;border-radius:50%;background:#f8fafc;transform:translateX(-50%);z-index:2;box-sizing:border-box}
  .ticks{display:flex;justify-content:space-between;font-size:.8rem;position:relative;margin:0 .3rem}.tick-zero{position:absolute;transform:translateX(-50%)}
  .branch{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.2rem .7rem;margin:.8rem 0}.branch .track{flex:0 0 calc(100% - .6rem)}
  .range{font-variant-numeric:tabular-nums}.legend{font-size:.84rem}.transform{font-weight:600;padding:.5rem 0;border-top:1px dashed currentColor;border-bottom:1px dashed currentColor}
  figcaption{line-height:1.5;border-inline-start:3px solid #0891b2;padding:.4rem .7rem;margin-top:.7rem}
</style>
