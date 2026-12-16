<script>
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import { language } from '$lib/preferences.js';
  import { effects } from '$lib/game/recovery.js';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
  let z=$state(1.959963984540054);
  let result=$derived(effects(z));
  const fmt=(/** @type {number} */ n)=>n.toLocaleString($language==='en'?'en-US':'fr-FR',{maximumFractionDigits:3});
</script>
<h1>{t('Illustrations interactives','Interactive explorations')}</h1>
<section class="card">
  <h2>{t('Précision et niveau de confiance','Precision and confidence level')}</h2>
  <p>{t('Données agrégées réelles de RECOVERY. Le RR brut reste identique lorsque le niveau de confiance change.','Real RECOVERY aggregate counts. The crude RR remains unchanged as confidence level changes.')}</p>
  <label>{t('Niveau de confiance','Confidence level')} <select aria-label={t('Niveau de confiance','Confidence level')} bind:value={z}><option value={1.644853626951}>90%</option><option value={1.959963984540054}>95%</option><option value={2.575829303549}>99%</option></select></label>
  <p>RR = {fmt(result.rr)} · {t('Intervalle','Interval')} [{result.rrCI.map(fmt).join(' ; ')}]</p>
  <div class="plot" aria-hidden="true"><i></i><span style:left={result.rrCI[0]*50+'%'} style:width={(result.rrCI[1]-result.rrCI[0])*50+'%'}></span><b style:left={result.rr*50+'%'}></b></div>
  <div class="axis"><span>0</span><span>1</span><span>2</span></div>
  <p>{t('IC approximatif sur l’échelle logarithmique du RR ; non ajusté, distinct du rapport de taux publié.','Approximate interval on the log RR scale; unadjusted, distinct from the published rate ratio.')}</p>
  <a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">PubMed · RECOVERY</a>
</section>
<section class="card"><h2>{t('Planifier une étude','Plan a study')}</h2><p>{t('Simulateur de puissance : comparer des hypothèses de risque, effet cible et pertes de suivi. Le parcours historique reste accessible à son adresse.','Power simulator: compare risk assumptions, target effect and attrition. The original route remains available.')}</p><a href={base+'/game/power/?lang='+$language}>{t('Explorer la taille d’échantillon','Explore sample size')}</a></section>
<p><a href={base+'/chapitres/e-3-normalite-henry/?lang='+$language}>{t("Graphique Q–Q normal","Normal Q–Q plot")}</a></p>
<p><a href={base+'/chapitres/?lang='+$language}>{t('Autres visualisations dans les cours existants','More visualizations within the courses')}</a></p>
<style>.card{max-width:850px}.plot{position:relative;height:36px;background:var(--bg-secondary);border-radius:5px}.plot i{position:absolute;left:50%;height:100%;border-left:2px dashed var(--text-secondary)}.plot span{position:absolute;height:4px;top:16px;background:var(--accent-pk)}.plot b{position:absolute;top:12px;width:12px;height:12px;background:var(--accent-pk);border-radius:50%;transform:translateX(-50%)}.axis{display:flex;justify-content:space-between}select{font:inherit;color:var(--text-primary);background:var(--bg-primary);padding:.5rem}</style>
