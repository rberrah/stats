<script>
  // @ts-nocheck
  import {language} from '$lib/preferences.js';
  let se=.90,sp=.95,prev=.10;
  const N=1000;
  function expected(N,se,sp,prev){
    const malades=N*prev,sains=N-malades,VP=malades*se,FN=malades-VP,VN=sains*sp,FP=sains-VN;
    const VPP=VP+FP>0?VP/(VP+FP):null,VPN=VN+FN>0?VN/(VN+FN):null;
    return {malades,sains,VP,FN,VN,FP,VPP,VPN};
  }
  $: ({malades,sains,VP,FN,VN,FP,VPP,VPN}=expected(N,se,sp,prev));
  $: t=(fr,en)=>$language==='en'?en:fr;
  $: fmt=(x,d=2)=>x.toLocaleString($language==='en'?'en-US':'fr-FR',{maximumFractionDigits:d});
  $: pct=((format,na)=>(x)=>x===null?na:format(x*100,1)+' %')(fmt,t('Non estimable','Not estimable'));
</script>

<div class="viz">
  <div class="table-wrap" role="region" tabindex="0" aria-label={t("Effectifs attendus","Expected counts")}>
  <table class="tab">
    <caption>{t("Effectifs attendus sur 1 000 personnes simulées (pas des observations)","Expected counts per 1,000 simulated people (not observed data)")}</caption>
    <thead>
      <tr><th scope="col">{t('Résultat','Result')}</th><th scope="col" class="pos">{t('Malade','Condition present')}</th><th scope="col" class="neg">{t('Non-malade','Condition absent')}</th><th scope="col">{t('Total','Total')}</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Test +</th>
        <td class="vp">{fmt(VP)}<span>{t('vrais +','true +')}</span></td>
        <td class="fp">{fmt(FP)}<span>{t('faux +','false +')}</span></td>
        <td class="tot">{fmt(VP+FP)}</td>
      </tr>
      <tr>
        <th scope="row">Test −</th>
        <td class="fn">{fmt(FN)}<span>{t('faux −','false −')}</span></td>
        <td class="vn">{fmt(VN)}<span>{t('vrais −','true −')}</span></td>
        <td class="tot">{fmt(FN+VN)}</td>
      </tr>
      <tr class="totrow"><th scope="row">Total</th><td>{fmt(malades)}</td><td>{fmt(sains)}</td><td>{fmt(N)}</td></tr>
    </tbody>
  </table>
  </div>

  <div class="stats">
    <span class="pill">Se = {pct(se)}</span>
    <span class="pill">Sp = {pct(sp)}</span>
    <span class="pill vpp">{t('VPP','PPV')} = {pct(VPP)}</span>
    <span class="pill vpn">{t('VPN','NPV')} = {pct(VPN)}</span>
  </div>

  <div class="controls">
    <label>{t('Sensibilité (Se)','Sensitivity (Se)')} <span>{pct(se)}</span>
      <input type="range" min="0.5" max="1" step="0.01" bind:value={se} /></label>
    <label>{t('Spécificité (Sp)','Specificity (Sp)')} <span>{pct(sp)}</span>
      <input type="range" min="0.5" max="1" step="0.01" bind:value={sp} /></label>
    <label>{t('Prévalence','Prevalence')} <span>{pct(prev)}</span>
      <input type="range" min="0.005" max="0.6" step="0.005" bind:value={prev} /></label>
  </div>
  <p class="hint">{t('Scénario simulé : avec Se=90 % et Sp=95 %, passer de 10 % à 1 % de prévalence réduit la VPP de 66,7 % à 15,4 %. Les nombres fractionnaires sont des effectifs attendus, non des patients observés. Le transport des performances doit être justifié.','Simulated scenario: with Se=90% and Sp=95%, reducing prevalence from 10% to 1% reduces PPV from 66.7% to 15.4%. Fractional counts are expectations, not observed patients. Transport of accuracy must be justified.')}</p>
</div>

<style>
  .viz { border: 1px solid var(--border-subtle); border-radius: var(--radius); padding: var(--space-4); background: var(--bg-tertiary); }
  .table-wrap { max-width:100%; overflow-x:auto; }
  .tab caption { text-align:left; color:var(--text-secondary); font-size:var(--text-xs); padding:0 0 8px; }
  .tab { min-width:280px; width: 100%; border-collapse: collapse; font-size: var(--text-sm); }
  .tab th, .tab td { border: 1px solid var(--border-subtle); padding: var(--space-2); text-align: center; }
  .tab thead th { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-secondary); }
  .tab tbody th { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-secondary); text-align: left; }
  .tab td { font-weight: 700; font-size: var(--text-lg); position: relative; }
  .tab td span { display: block; font-weight: 400; font-size: 9px; color: var(--text-muted); font-family: var(--font-mono); }
  .vp { background: color-mix(in srgb, var(--accent-pk) 16%, transparent); }
  .vn { background: color-mix(in srgb, var(--accent-pk) 16%, transparent); }
  .fp { background: color-mix(in srgb, #c0392b 13%, transparent); }
  .fn { background: color-mix(in srgb, #c0392b 13%, transparent); }
  .tot, .totrow td, .totrow th { color: var(--text-muted); font-weight: 400; background: var(--bg-secondary); }
  .stats { display: flex; flex-wrap: wrap; gap: var(--space-2); justify-content: center; margin: var(--space-3) 0 var(--space-2); }
  .pill { font-family: var(--font-mono); font-size: var(--text-xs); padding: 3px 10px; border-radius: 999px; background: var(--bg-secondary); color: var(--text-secondary); }
  .pill.vpp { background: color-mix(in srgb, var(--accent-pk) 16%, var(--bg-primary)); color: var(--text-primary); font-weight: 700; }
  .pill.vpn { background: color-mix(in srgb, var(--accent-ai) 16%, var(--bg-primary)); color: var(--text-primary); font-weight: 700; }
  .controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%,160px), 1fr)); gap: var(--space-2) var(--space-4); margin-top: var(--space-2); }
  label { font-size: var(--text-xs); color: var(--text-secondary); display: flex; flex-direction: column; gap: 2px; font-family: var(--font-mono); }
  label span { color: var(--accent-pk); font-weight: 700; }
  input[type=range] { width: 100%; accent-color: var(--accent-pk); }
  .hint { font-size: var(--text-xs); color: var(--text-muted); margin: var(--space-3) 0 0; text-align: center; }
</style>
