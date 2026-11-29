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
<section class="card" id="external-resources">
  <p class="eyebrow">{t('Ressources externes · français','External resources · French')}</p>
  <h2>{t('Choisir et vérifier un test','Choose and cross-check a test')}</h2>
  <p><a href="https://biostatgv.sentiweb.fr/?module=tests" hreflang="fr">BiostaTGV</a> — {t('Sélection des tests selon les variables et l’appariement, calculs statistiques en ligne.','Test selection by variable type and pairing, with online statistical calculations.')}</p>
  <p><a href="https://www.anastats.fr/telechargements/" hreflang="fr">AnaStats</a> — {t('Fiches et utilitaires de choix des tests, calculs de contingence et valeurs prédictives.','Method-selection guides, contingency-table utilities and predictive-value calculations.')}</p>
  <p>{t('Ces ressources complètent les parcours, sans constituer une validation indépendante de tous nos calculs. Vérifiez la méthode, les options et les hypothèses avant de comparer.','These resources complement the journeys but do not independently validate all our calculations. Match the method, options and assumptions before comparing results.')}</p>
  <h3>{t('Exemple reproductible : RECOVERY','Reproducible example: RECOVERY')}</h3>
  <p>{t('Saisir les effectifs agrégés publiés dans un tableau 2 × 2 : lignes dexaméthasone (482, 1622) et soins usuels (1110, 3211) ; colonnes décès et absence de décès observé. Comparer le χ² de Pearson sans correction de continuité.','Enter published aggregate counts in a 2 × 2 table: rows dexamethasone (482, 1622) and usual care (1110, 3211); columns death and no observed death. Compare Pearson’s chi-square without continuity correction.')}</p>
  <p>{t('Résultat de Stats : χ² = 5,866 ; p ≈ 0,0154. Une correction de Yates ou un test exact de Fisher donnent d’autres valeurs.','Stats result: χ² = 5.866; p ≈ 0.0154. Yates correction or Fisher’s exact test produce different values.')}</p>
  <pre><code>chisq.test(matrix(c(482, 1622, 1110, 3211), nrow=2, byrow=TRUE), correct=FALSE)</code></pre>
  <p><a href="https://biostatgv.sentiweb.fr/?module=tests%2Fchideux" hreflang="fr">BiostaTGV · χ²</a> · <a href={base+'/game/?lang='+$language+'#interpret-results'}>{t('Revenir aux résultats RECOVERY','Return to RECOVERY results')}</a></p>
  <p class="muted">{t('Comparaison proposée, non exécutée sur les services externes. Utiliser uniquement des données publiques ou fictives.','Suggested cross-check, not executed on the external services. Use only public or fictional data.')}</p>
</section>
<p><a href="https://rberrah.github.io/tools/">{t('Catalogue des outils et projets de recherche','Research tools and projects catalog')}</a></p>
<style>.card{margin:1rem 0;max-width:850px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--bg-secondary);padding:var(--space-3);border-radius:var(--radius)}pre code{padding:0}</style>
