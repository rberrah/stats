<script>
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 import {AUTHOR_URL,ORCID_URL,LICENSE_LABEL,LICENSE_URL} from '$lib/site';
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
</script>
<svelte:head><title>Stats Explain · {t('À propos','About')}</title></svelte:head>
<article class="about">
<p class="eyebrow">{t('À propos','About')}</p><h1>{t('La biostatistique, pour comprendre et non subir','Biostatistics for understanding and sound decisions')}</h1>
<p class="lede">{t('Stats Explain enseigne les méthodes statistiques utiles en médecine et biologie, de la question scientifique à l’interprétation des résultats.','Stats Explain teaches statistical methods for medicine and biology, from the scientific question to interpretation of results.')}</p>
<h2>{t('Organisation','Organization')}</h2>
<ul><li>{t('Cours : 45 chapitres en sept disciplines et neuf fiches méthodologiques.','Courses: 45 chapters across seven disciplines and nine methodological primers.')}</li>
<li>{t('Exercices : applications indépendantes et corrections.','Exercises: independent applications and feedback.')}</li>
<li>{t('Game : parcours guidés à partir d’études publiées, avec données réelles ou adaptations explicites.','Game: guided journeys based on published studies, with real data or explicitly labeled adaptations.')}</li>
<li>{t('Explore et Outils : simulations libres et méthodes de calcul.','Explore and Tools: free simulations and calculation methods.')}</li></ul>
<h2>{t('Démarche pédagogique','Teaching approach')}</h2>
<p>{t('Partir de l’estimand et du plan, justifier les méthodes, examiner les hypothèses puis interpréter effets et incertitude. Les exemples illustratifs sont distingués des données publiées.','Start from the estimand and design, justify methods, assess assumptions, then interpret effects and uncertainty. Illustrative examples are distinguished from published data.')}</p>
<h2>{t('Sources et limites','Sources and limitations')}</h2>
<p>{t('Les sources sont indiquées dans les cours et parcours. Les ressources et calculateurs servent à l’enseignement, pas à une décision clinique autonome. Les résultats peuvent nécessiter une vérification indépendante.','Sources are identified in courses and journeys. Resources and calculators are educational, not standalone clinical decision tools. Results may require independent verification.')}</p>
<p><a href={base+'/references/?lang='+$language}>{t('Consulter les références','View references')}</a></p>
<h2>{t('Auteur','Author')}</h2>
<p>{t('Écrit et maintenu par','Written and maintained by')} <a href={AUTHOR_URL}>Racym Berrah</a>, {t('PharmD, doctorant en pharmacologie','PharmD, PhD candidate in pharmacology')} (<a href={ORCID_URL} target="_blank" rel="noopener noreferrer me">ORCID 0009-0001-6432-2880</a>).</p>
<h2>{t('Licence et réutilisation','License and reuse')}</h2>
<p>{t('Les contenus pédagogiques originaux sont sous','Original educational content is licensed under')} <a href={LICENSE_URL} target="_blank" rel="license noopener noreferrer">{LICENSE_LABEL}</a>. {t('Citer l’auteur et la source, et partager les adaptations sous la même licence. Le code est sous MIT. Les données et ressources de tiers conservent leurs licences et conditions propres, indiquées dans les parcours concernés.','Credit the author and source, and share adaptations under the same license. Code is MIT licensed. Third-party data and resources retain their own licenses and terms, indicated in the relevant journeys.')}</p>
<p>{t('Les chapitres fournissent un bloc de citation et un lien de signalement.','Chapters provide a citation block and an issue-reporting link.')}</p>
<div class="cta"><a class="btn btn-primary" href={base+'/chapitres/?lang='+$language}>{t('Commencer le cours','Start learning')}</a></div>
</article>
<style>
  .about { max-width: 720px; }
  h1 { font-size: var(--text-3xl); margin: var(--space-2) 0 var(--space-4); }
  h2 { font-size: var(--text-xl); margin: var(--space-8) 0 var(--space-3); }
  .lede { color: var(--text-secondary); font-size: var(--text-lg); }
  ul { color: var(--text-secondary); padding-left: 1.2em; }
  li { margin-bottom: var(--space-2); }
  p { color: var(--text-secondary); }
  .cta { margin-top: var(--space-8); }
</style>
