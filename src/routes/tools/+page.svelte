<script>
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
</script>
<h1>{t('Outils statistiques','Statistical tools')}</h1>
<p>{t('Aide à la sélection des méthodes et à leur compréhension. Vérifiez toujours les hypothèses et le protocole.','Support for method selection and understanding. Always check assumptions and the protocol.')}</p>
<section class="card"><h2>{t('Quel test choisir ?','Which statistical test?')}</h2><p>{t('Arbre de décision interactif existant : objectif, nature des variables et structure des groupes.','Existing interactive decision tree (French): objective, variable types and group structure.')}</p><a class="btn btn-primary" href={base+'/resume/?lang='+$language}>{t('Ouvrir l’arbre de décision','Open test-selection tree (FR)')}</a></section>
<section class="card"><h2>{t('Mesures de risque','Risk measures')}</h2><p>{t('Calcul et lecture d’effets bruts à partir d’un essai publié.','Calculate and read crude effects from a published trial.')}</p><a href={base+'/game/?lang='+$language+'#interpret-results'}>{t('Explorer les intervalles','Explore confidence intervals')}</a></section>
<section class="card"><h2>{t('Puissance et effectif','Power and sample size')}</h2><p>{t('Deux proportions indépendantes, alpha bilatéral, taille d’effet et pertes prévues.','Two independent proportions, two-sided alpha, target effect and expected loss.')}</p><a href={base+'/game/power/?lang='+$language+'#interpret-results'}>{t('Ouvrir le calculateur','Open calculator')}</a></section>
<section class="card"><h2>{t('Diagnostic et ROC','Diagnostic tests and ROC')}</h2><p>{t('Explorer la matrice de confusion, les seuils et la prévalence.','Explore the confusion matrix, cutoffs and prevalence.')}</p><a href={base+'/game/roc/?lang='+$language+'#interpret-results'}>{t('Ouvrir l’explorateur ROC','Open ROC explorer')}</a></section>
<section class="card"><h2>{t('Logiciels et ressources','Software and resources')}</h2><p><a href="https://www.jamovi.org/">jamovi</a> — {t('logiciel de statistique avec interface graphique.','statistical software with a graphical interface.')}</p><p><a href="https://www.r-project.org/">R</a> — {t('environnement libre de calcul statistique.','free statistical computing environment.')}</p><p>{t('Les exemples pédagogiques doivent utiliser des données publiques ou fictives.','Teaching examples should use public or fictional data.')}</p></section>
<p><a href="https://rberrah.github.io/tools/">{t('Catalogue des outils et projets de recherche','Research tools and projects catalog')}</a></p>
<style>.card{margin:1rem 0;max-width:850px}</style>
