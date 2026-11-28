<script>
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
  const spaces=[
    ['/game/','Game','Game','Analyser un véritable essai clinique, de la question aux résultats.','Analyze a real clinical trial, from question to results.'],
    ['/chapitres/','Apprendre','Learn','Les fondations, les tests, la régression et la survie.','Foundations, tests, regression and survival. Course in French.'],
    ['/exercices/','Exercices','Practice','Exercices et corrections pour appliquer les méthodes.','Practice problems and explanations in French.'],
    ['/tools/','Outils','Tools','Arbre de décision et ressources de calcul.','Test-selection tree and analysis resources.'],
    ['/explore/','Illustrations','Explore','Observer comment les hypothèses et l’incertitude changent les résultats.','Explore assumptions and uncertainty.']
  ];
</script>
<p class="eyebrow">{t('Biostatistique · médecine & biologie','Biostatistics · medicine & biology')}</p>
<h1>{t('Comprendre les statistiques, puis les appliquer','Understand statistics, then apply them')}</h1>
<p class="lede">{t('Un parcours interactif pour choisir une méthode, comprendre ses conditions et interpréter les résultats. Explorez chaque espace indépendamment.','An interactive resource to choose methods, understand assumptions and interpret results. Explore each space independently.')}</p>
<div class="grid">
  {#each spaces as [path,fr,en,descFr,descEn]}
    <a class="card card-hover" href={base+path+'?lang='+$language}><h2>{t(fr,en)}</h2><p>{t(descFr,descEn)}</p><span>{t('Explorer','Open')} →</span></a>
  {/each}
</div>
<section class="card highlight">
  <h2>{t('Étude RECOVERY : interpréter les résultats','RECOVERY trial: interpret results')}</h2>
  <p>{t('Données agrégées publiées, effets bruts, intervalles de confiance et résultats ajustés.','Published aggregate data, crude effects, confidence intervals and adjusted results.')}</p>
  <a class="btn btn-primary" href={base+'/game/?lang='+$language+'#interpret-results'}>{t('Interpréter les résultats','Interpret results')}</a>
</section>
<style>
  h1{max-width:25ch;font-size:clamp(2rem,4vw,3rem)}.lede{max-width:70ch;color:var(--text-secondary)}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:1rem;margin:2rem 0}
  .grid a{text-decoration:none;color:var(--text-primary)}.grid a h2{margin-top:0}.grid span{color:var(--accent-pk);font-weight:600}
  .highlight{max-width:850px;margin:2rem 0}
</style>
