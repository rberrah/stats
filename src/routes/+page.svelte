<script>
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import { language } from '$lib/preferences.js';
  import {homeSections} from '$lib/mirror-content.js';
  import topics from '$lib/content/bilingual-basics.json';
  import {SITE_PATH} from '$lib/site';
  let blocks=$derived(homeSections(SITE_PATH+'/',$language));
  import { jsonLdScript, authorNode, COURSE_NAME, LICENSE_URL, SITE_URL } from '$lib/site';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
  // Données structurées du cours — déclarées UNE SEULE FOIS, sur cette page d'accueil.
  // Les chapitres s'y rattachent par `isPartOf`.
  const courseJsonLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: COURSE_NAME,
    description:
      "Cours de biostatistique à l'usage des médecins et des biologistes : fluctuations d'échantillonnage, principe des tests, χ², comparaison de moyennes, analyse de la variance, corrélation et régression, tests non paramétriques, épidémiologie clinique et analyse de survie.",
    url: SITE_URL,
    inLanguage: ['fr','en'],
    license: LICENSE_URL,
    author: authorNode(),
    provider: authorNode(),
    about: ['Biostatistique', 'Statistique médicale', 'Épidémiologie clinique'],
    educationalLevel: 'Enseignement supérieur — santé'
  });
</script>
<svelte:head>{@html courseJsonLd}</svelte:head>
{@html blocks.intro}
<p class="mirror-feature-details"><a href={base+'/game/?lang='+$language+'#interpret-results'}>{t('Interpréter directement les résultats de RECOVERY','Go directly to RECOVERY results')} →</a></p>
<section class="mirror-feature" aria-labelledby="beginner-title" data-mirror="beginner">
  <div><p class="mirror-eyebrow">{t('COMMENCER ICI · PARCOURS DÉBUTANT','START HERE · BEGINNER TRACK')}</p>
    <h2 id="beginner-title">{t('De la question au choix du test','From question to test selection')}</h2>
    <p>{t('Trois fiches, trois exercices et un cas publié : plan d’étude, description et choix du test.','Three primers, three exercises and a published case: study design, description and test selection.')}</p>
    <div class="mirror-feature-details"><span>{t('3 fiches guidées','3 guided primers')}</span><span>{t('Exercices associés','Related exercises')}</span><span>RECOVERY</span></div>
  </div>
  <a class="mirror-btn mirror-primary" href={base+'/parcours/debutant/?lang='+$language}>{t('Découvrir le parcours débutant','Explore the beginner track')} →</a>
</section>
{@html blocks.objectives}
<section class="mirror-resource-band" data-mirror="teaching-resources">
  <div><h2>{t('Ressources pédagogiques','Teaching resources')}</h2><p>{t('Comparer les méthodes avec AnaStats et BiostaTGV, reproduire les calculs avec R et SciPy.','Compare methods using AnaStats and BiostaTGV, reproduce calculations with R and SciPy.')}</p></div>
  <a class="mirror-btn" href={base+'/outils/?lang='+$language+'#external-resources'}>{t('Consulter les ressources','Browse resources')}</a>
</section>
{@html blocks.map}
<section class="mirror-chapter-outline" data-mirror="featured-chapters">
  <details><summary>{t('Sommaire des neuf fiches bilingues','Outline of the nine bilingual primers')}</summary>
  <ol>{#each topics as topic}<li><a href={base+'/chapitres/methode/'+topic.id+'/?lang='+$language}>{topic[$language==='en'?'en':'fr'][0]}</a></li>{/each}</ol>
  <p><a href={base+'/chapitres/?lang='+$language+'#catalogue-fr'}>{t('45 chapitres détaillés','45 full chapters')}</a></p></details>
</section>
