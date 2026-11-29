<script>
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  import { jsonLdScript, authorNode, COURSE_NAME, LICENSE_URL, SITE_URL } from '$lib/site';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
  const spaces=[
    ['/game/','Game','Game','Cinq parcours sur des études publiées : essais, survie, régression, diagnostic et puissance.','Five journeys using published studies: trials, survival, regression, diagnosis and power.'],
    ['/learn/','Apprendre','Learn','Les fondations, les tests, la régression, la survie, le diagnostic et la puissance.','Foundations, tests, regression, survival, diagnosis and power.'],
    ['/practice/','Exercices','Practice','Exercices et corrections pour appliquer les méthodes.','Practice problems and worked answers.'],
    ['/tools/','Outils','Tools','Choix du test, risque, ROC, puissance et ressources de calcul.','Test selection, risk, ROC, power and analysis resources.'],
    ['/explore/','Illustrations','Explore','Observer comment les hypothèses et l’incertitude changent les résultats.','Explore assumptions and uncertainty.']
  ];
  // Données structurées du cours — déclarées UNE SEULE FOIS, sur cette page d'accueil.
  // Les chapitres s'y rattachent par `isPartOf`.
  const courseJsonLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: COURSE_NAME,
    description:
      "Cours de biostatistique à l'usage des médecins et des biologistes : fluctuations d'échantillonnage, principe des tests, χ², comparaison de moyennes, analyse de la variance, corrélation et régression, tests non paramétriques, épidémiologie clinique et analyse de survie.",
    url: SITE_URL,
    inLanguage: 'fr',
    license: LICENSE_URL,
    author: authorNode(),
    provider: authorNode(),
    about: ['Biostatistique', 'Statistique médicale', 'Épidémiologie clinique'],
    educationalLevel: 'Enseignement supérieur — santé'
  });
</script>
<svelte:head>{@html courseJsonLd}</svelte:head>
<section class="hero"><a class="home-back" href={"https://rberrah.github.io/?lang="+$language}>{t("← Site personnel","← Personal website")}</a>
<p class="eyebrow">{t('Biostatistique · médecine & biologie','Biostatistics · medicine & biology')}</p>
<h1>{t('Comprendre les','Understand')} <span class="hl">{t('statistiques','statistics')}</span>{t(', puis les appliquer',', then apply them')}</h1>
<p class="lede">{t('Un parcours interactif pour choisir une méthode, comprendre ses conditions et interpréter les résultats. Explorez chaque espace indépendamment.','An interactive resource to choose methods, understand assumptions and interpret results. Explore each space independently.')}</p>
<div class="cta"><a class="btn btn-primary" href={base+'/game/?lang='+$language}>{t('Jouer à Stats Game','Play Stats Game')}</a><a class="btn btn-outline" href={base+'/learn/?lang='+$language}>{t('Commencer les cours','Start learning')}</a></div>
<p class="scope">{t('Première édition · 5 espaces, 9 fiches bilingues et 5 parcours. Les 45 chapitres détaillés restent disponibles en français.','First edition · 5 spaces, 9 bilingual primers and 5 journeys. The 45 detailed chapters remain available in French.')}</p></section>
<section class="spaces"><p class="eyebrow">{t('Choisir son objectif','Choose your objective')}</p><h2>{t('Cinq espaces pour apprendre','Five learning spaces')}</h2><div class="grid">
  {#each spaces as [path,fr,en,descFr,descEn]}
    <a class="card card-hover" href={base+path+'?lang='+$language}><h2>{t(fr,en)}</h2><p>{t(descFr,descEn)}</p><span>{t('Explorer','Open')} →</span></a>
  {/each}
</div></section>
<section class="card highlight">
  <h2>{t('Étude RECOVERY : interpréter les résultats','RECOVERY trial: interpret results')}</h2>
  <p>{t('Données agrégées publiées, effets bruts, intervalles de confiance et résultats ajustés.','Published aggregate data, crude effects, confidence intervals and adjusted results.')}</p>
  <a class="btn btn-primary" href={base+'/game/?lang='+$language+'#interpret-results'}>{t('Interpréter les résultats','Interpret results')}</a>
</section>
<style>
.hero{padding:var(--space-12) 0 var(--space-10);max-width:900px}
.home-back{color:var(--text-secondary);font-size:var(--text-sm);text-decoration:none}
.home-back:hover{text-decoration:underline;color:var(--accent-pk)}
h1{font-size:var(--text-4xl);font-weight:900;max-width:25ch;margin:var(--space-3) 0 var(--space-6)}
.hl{color:var(--accent-pk)}.lede{max-width:60ch;color:var(--text-secondary);font-size:var(--text-lg)}
.cta{display:flex;gap:var(--space-3);flex-wrap:wrap;margin-top:var(--space-8)}
.scope{font-family:var(--font-mono);font-size:var(--text-xs);color:var(--text-muted);max-width:var(--measure);margin-top:var(--space-4)}
.spaces{padding:var(--space-6) 0;border-block:1px solid var(--border-subtle)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:var(--space-5)}
.grid a{display:flex;flex-direction:column;text-decoration:none;color:var(--text-primary)}
.grid a h2{margin:0;font-size:var(--text-xl)}.grid a p{color:var(--text-secondary)}.grid span{margin-top:auto;color:var(--accent-pk);font-weight:600;font-size:var(--text-sm)}
.highlight{max-width:850px;margin:var(--space-10) 0;border-left:4px solid var(--accent-pk);border-radius:var(--radius-lg)}
@media(max-width:760px){.hero{padding:var(--space-6) 0 var(--space-8)}h1{font-size:var(--text-3xl)}}
</style>
