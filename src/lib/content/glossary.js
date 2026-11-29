// Bilingual statistical definitions; original French term keys are stable.
const entries=[
  {
    "term": "Population",
    "def": "Population cible définie par la question, les critères d'éligibilité, le lieu et la période. Elle peut être finie ou conceptuelle.",
    "tags": [
      "fondations"
    ],
    "en": "Population",
    "definitionEn": "Target population defined by the question, eligibility, place and time. It may be finite or conceptual."
  },
  {
    "term": "Échantillon",
    "def": "Sous-ensemble observé. Un plan probabiliste soutient l'inférence mais ne garantit pas la représentativité de chaque échantillon.",
    "tags": [
      "fondations"
    ],
    "en": "Sample",
    "definitionEn": "Observed subset. Probability sampling supports inference but does not guarantee representativeness of each realized sample."
  },
  {
    "term": "Paramètre",
    "def": "Quantité caractérisant une population ou un modèle, fixe mais inconnue en inférence fréquentiste.",
    "tags": [
      "fondations"
    ],
    "en": "Parameter",
    "definitionEn": "Quantity characterizing a population or model, fixed but unknown in frequentist inference."
  },
  {
    "term": "Estimation",
    "def": "Réalisation numérique d'un estimateur calculée sur l'échantillon ; l'estimateur est la règle de calcul qui varie entre échantillons.",
    "tags": [
      "fondations"
    ],
    "en": "Estimate",
    "definitionEn": "Observed numerical value of an estimator; the estimator is the calculation rule that varies across samples."
  },
  {
    "term": "Fluctuations d'échantillonnage",
    "def": "Variation d'un estimateur entre échantillons répétés sous un plan ou modèle spécifié.",
    "tags": [
      "fondations"
    ],
    "en": "Sampling variability",
    "definitionEn": "Variation of an estimator across repeated samples under a specified design or model."
  },
  {
    "term": "Schéma de l'urne",
    "def": "Modèle de tirages de boules ; avec remise et probabilité constante, le nombre de succès suit une loi binomiale.",
    "tags": [
      "fondations",
      "qualitatif"
    ],
    "en": "Urn model",
    "definitionEn": "Model of ball draws; independent draws with replacement and constant probability give a binomial success count."
  },
  {
    "term": "Hypothèse nulle (H0)",
    "def": "Hypothèse de référence portant sur l'estimand ou le modèle. Elle peut inclure une marge ou plusieurs paramètres.",
    "tags": [
      "tests"
    ],
    "en": "Null hypothesis (H0)",
    "definitionEn": "Reference hypothesis about the estimand or model. It may include a margin or multiple parameter values."
  },
  {
    "term": "Hypothèse alternative (H1)",
    "def": "Ensemble de valeurs alternatives spécifiées, par exemple un contraste non nul ou supérieur à une marge.",
    "tags": [
      "tests"
    ],
    "en": "Alternative hypothesis (H1)",
    "definitionEn": "Specified alternative parameter values, for example a nonzero contrast or one exceeding a margin."
  },
  {
    "term": "Test de signification",
    "def": "Règle de décision calibrée sous H0 et les hypothèses du test ; le non-rejet ne prouve pas H0.",
    "tags": [
      "tests"
    ],
    "en": "Significance test",
    "definitionEn": "Decision rule calibrated under H0 and the test assumptions; non-rejection does not prove H0."
  },
  {
    "term": "Risque α (première espèce)",
    "def": "Probabilité de rejet sous H0, bornée par le niveau nominal pour une procédure valide.",
    "tags": [
      "tests"
    ],
    "en": "Type I error (alpha)",
    "definitionEn": "Probability of rejection under H0, bounded by the nominal level for a valid procedure."
  },
  {
    "term": "Risque β (deuxième espèce)",
    "def": "Probabilité de non-rejet à une alternative spécifiée, dépendant de l'effet, du plan et du seuil.",
    "tags": [
      "tests"
    ],
    "en": "Type II error (beta)",
    "definitionEn": "Probability of non-rejection at a specified alternative, depending on effect, design and threshold."
  },
  {
    "term": "Puissance",
    "def": "1 − β : probabilité de rejet à une alternative spécifiée, sous le plan et le modèle retenus.",
    "tags": [
      "tests"
    ],
    "en": "Power",
    "definitionEn": "1 − β: probability of rejection at a specified alternative under the chosen design and model."
  },
  {
    "term": "Seuil de signification",
    "def": "Niveau α préspécifié ; la règle usuelle rejette si p ≤ α. Tenir compte de la multiplicité.",
    "tags": [
      "tests"
    ],
    "en": "Significance level",
    "definitionEn": "Prespecified level α; the usual rule rejects when p ≤ α. Account for multiplicity."
  },
  {
    "term": "Degré de signification (p)",
    "def": "Probabilité sous le modèle nul d'une statistique au moins aussi extrême selon la règle du test, non probabilité que H0 soit vraie.",
    "tags": [
      "tests"
    ],
    "en": "P-value",
    "definitionEn": "Probability under the null model of a statistic at least as extreme according to the test ordering, not the probability that H0 is true."
  },
  {
    "term": "Écart-réduit (z)",
    "def": "Écart à la référence divisé par son erreur standard. Sous conditions adaptées, une loi normale standard sert de référence.",
    "tags": [
      "qualitatif",
      "tests"
    ],
    "en": "Standardized statistic (z)",
    "definitionEn": "Difference from the reference divided by its standard error. Under suitable conditions a standard normal reference applies."
  },
  {
    "term": "Intervalle de confiance",
    "def": "Intervalle construit par une procédure couvrant le paramètre dans une proportion nominale des répétitions sous hypothèses. Ce n'est pas une probabilité a posteriori du paramètre.",
    "tags": [
      "estimation"
    ],
    "en": "Confidence interval",
    "definitionEn": "Interval from a procedure with nominal repeated-sampling coverage under assumptions. It is not a posterior probability for the fixed parameter."
  },
  {
    "term": "Loi normale",
    "def": "Distribution symétrique définie par moyenne et variance. Le théorème central limite concerne des sommes ou moyennes standardisées sous conditions, pas nécessairement les observations.",
    "tags": [
      "quantitatif"
    ],
    "en": "Normal distribution",
    "definitionEn": "Symmetric distribution defined by mean and variance. The central limit theorem concerns standardized sums or means under conditions, not necessarily raw observations."
  },
  {
    "term": "Moyenne",
    "def": "Somme des valeurs divisée par leur nombre ; mesure de position sensible aux valeurs extrêmes.",
    "tags": [
      "quantitatif"
    ],
    "en": "Mean",
    "definitionEn": "Sum of observations divided by their number; a location measure sensitive to extreme values."
  },
  {
    "term": "Variance",
    "def": "Espérance du carré de l'écart à la moyenne ; l'estimateur empirique usuel utilise n−1 sous échantillonnage indépendant.",
    "tags": [
      "quantitatif"
    ],
    "en": "Variance",
    "definitionEn": "Expected squared deviation from the mean; the usual sample estimator uses n−1 under independent sampling."
  },
  {
    "term": "Écart-type",
    "def": "Racine de la variance, dans l'unité des données. À distinguer de l'erreur standard d'un estimateur.",
    "tags": [
      "quantitatif"
    ],
    "en": "Standard deviation",
    "definitionEn": "Square root of variance, in the data units. Distinct from an estimator's standard error."
  },
  {
    "term": "Degrés de liberté (ddl)",
    "def": "Paramètre lié aux contraintes ou à la loi de référence ; les degrés de liberté de Welch peuvent être non entiers.",
    "tags": [
      "tests"
    ],
    "en": "Degrees of freedom (df)",
    "definitionEn": "Parameter related to constraints or a reference distribution; Welch degrees of freedom can be fractional."
  },
  {
    "term": "Test du χ²",
    "def": "Compare des effectifs observés et attendus sous un modèle. L'indépendance et une approximation adaptée aux effectifs sont nécessaires pour Pearson.",
    "tags": [
      "qualitatif"
    ],
    "en": "Chi-square test",
    "definitionEn": "Compares observed and expected counts under a model. Independence and an adequate reference approximation are needed for Pearson."
  },
  {
    "term": "Tableau de contingence",
    "def": "Tableau d'effectifs croisant des catégories. Adapter l'inférence au plan, à l'appariement et aux effectifs attendus.",
    "tags": [
      "qualitatif"
    ],
    "en": "Contingency table",
    "definitionEn": "Count table crossing categories. Adapt inference to design, pairing and expected counts."
  },
  {
    "term": "Test t de Student",
    "def": "Test de contraste de moyennes ; la version indépendante poolée suppose une variance commune. Welch ne l'exige pas. Le t apparié porte sur les différences.",
    "tags": [
      "quantitatif"
    ],
    "en": "Student t-test",
    "definitionEn": "Mean-contrast test; the pooled independent version assumes common variance. Welch does not. Paired t analyzes within-pair differences."
  },
  {
    "term": "Séries appariées",
    "def": "Observations liées par sujet ou appariement. Les différences peuvent retirer une composante additive stable ; les paires doivent être indépendantes pour le t apparié classique.",
    "tags": [
      "quantitatif"
    ],
    "en": "Paired observations",
    "definitionEn": "Observations linked by subject or matching. Differences can remove stable additive variation; pairs must be independent for classical paired t inference."
  },
  {
    "term": "Test F",
    "def": "Test utilisant une statistique F, par exemple rapport de variances ou de carrés moyens. Les hypothèses dépendent du modèle.",
    "tags": [
      "quantitatif"
    ],
    "en": "F-test",
    "definitionEn": "Test using an F statistic, such as a ratio of variances or mean squares. Assumptions depend on the model."
  },
  {
    "term": "Analyse de la variance (ANOVA)",
    "def": "Test de contrastes de moyennes via décomposition des carrés. L'ANOVA classique suppose des erreurs indépendantes, normales et de variance commune pour l'inférence exacte.",
    "tags": [
      "quantitatif"
    ],
    "en": "Analysis of variance (ANOVA)",
    "definitionEn": "Mean-contrast test using a sum-of-squares decomposition. Classical ANOVA assumes independent normal errors with common variance for exact inference."
  },
  {
    "term": "Corrélation",
    "def": "Résumé symétrique d'association ; Pearson mesure l'association linéaire et Spearman celle des rangs. Ne démontre pas la causalité.",
    "tags": [
      "liaison"
    ],
    "en": "Correlation",
    "definitionEn": "Symmetric association summary; Pearson measures linear association and Spearman rank association. Does not establish causality."
  },
  {
    "term": "Régression",
    "def": "Modélisation d'une réponse conditionnelle à des prédicteurs, observés ou assignés, avec une forme adaptée. Prédiction et causalité ont des exigences distinctes.",
    "tags": [
      "liaison"
    ],
    "en": "Regression",
    "definitionEn": "Modeling a response conditional on observed or assigned predictors with an appropriate functional form. Prediction and causality have distinct requirements."
  },
  {
    "term": "Coefficient r",
    "def": "Coefficient d'association linéaire entre −1 et 1 pour variables non constantes. En régression simple avec constante, r² égale R².",
    "tags": [
      "liaison"
    ],
    "en": "Pearson correlation (r)",
    "definitionEn": "Linear association coefficient from −1 to 1 for nonconstant variables. In simple OLS with an intercept, r² equals R²."
  },
  {
    "term": "Tests non paramétriques",
    "def": "Procédures ne spécifiant pas une famille paramétrique fixe ; les tests de rangs ont des hypothèses et estimands propres.",
    "tags": [
      "non-parametrique"
    ],
    "en": "Nonparametric tests",
    "definitionEn": "Procedures not specifying a fixed parametric family; rank tests have their own assumptions and estimands."
  },
  {
    "term": "Rang",
    "def": "Position dans la série ordonnée ; les ex æquo reçoivent généralement des rangs moyens. Les rangs conservent l'ordre, non les distances.",
    "tags": [
      "non-parametrique"
    ],
    "en": "Rank",
    "definitionEn": "Position in an ordered series; ties typically receive midranks. Ranks retain order, not distances."
  },
  {
    "term": "Estimand",
    "def": "Quantité cible définie avant l'analyse : population, issue, contraste, horizon et traitement des événements intercurrents si pertinents.",
    "en": "Estimand",
    "definitionEn": "Target quantity defined before analysis: population, outcome, contrast, horizon and handling of intercurrent events where relevant.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Facteur de confusion",
    "def": "Variable ou structure causale ouvrant un chemin non causal entre exposition et issue. Le choix d'ajustement requiert des hypothèses causales.",
    "en": "Confounding",
    "definitionEn": "Variable or causal structure opening a noncausal path between exposure and outcome. Adjustment requires causal assumptions.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Risque relatif (RR)",
    "def": "Rapport de deux probabilités d'événement à un horizon défini.",
    "en": "Risk ratio (RR)",
    "definitionEn": "Ratio of two event probabilities at a specified horizon.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Odds ratio (OR)",
    "def": "Rapport de deux cotes p/(1−p). Diffère généralement du risque relatif ; non collapsible.",
    "en": "Odds ratio (OR)",
    "definitionEn": "Ratio of two odds p/(1−p). Generally differs from risk ratio; noncollapsible.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Hazard ratio (HR)",
    "def": "Rapport de taux instantanés conditionnels à l'ensemble à risque. Sous risques proportionnels, constant pour profils fixes.",
    "en": "Hazard ratio (HR)",
    "definitionEn": "Ratio of instantaneous rates conditional on the risk set. Under proportional hazards, constant for fixed profiles.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Censure à droite",
    "def": "Le délai d'événement dépasse le dernier temps observé sans événement. L'inférence requiert des hypothèses de censure adaptées.",
    "en": "Right censoring",
    "definitionEn": "Event time exceeds the last observed event-free time. Inference requires appropriate censoring assumptions.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Sensibilité",
    "def": "Probabilité de test positif conditionnellement à la présence de la maladie selon la référence.",
    "en": "Sensitivity",
    "definitionEn": "Probability of a positive test conditional on disease presence according to the reference standard.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Spécificité",
    "def": "Probabilité de test négatif conditionnellement à l'absence de maladie selon la référence.",
    "en": "Specificity",
    "definitionEn": "Probability of a negative test conditional on disease absence according to the reference standard.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Valeur prédictive positive (VPP)",
    "def": "Probabilité de maladie conditionnellement au test positif ; dépend du contexte, de la prévalence et des performances.",
    "en": "Positive predictive value (PPV)",
    "definitionEn": "Probability of disease conditional on a positive result; depends on context, prevalence and accuracy.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Valeur prédictive négative (VPN)",
    "def": "Probabilité d'absence de maladie conditionnellement au test négatif.",
    "en": "Negative predictive value (NPV)",
    "definitionEn": "Probability of no disease conditional on a negative result.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "AUC ROC",
    "def": "Probabilité qu'un score de malade dépasse un score de non-malade, avec demi-poids pour égalité, pour tirages indépendants et sens du score défini.",
    "en": "ROC AUC",
    "definitionEn": "Probability that a diseased score exceeds a nondiseased score, with half credit for ties, for independent draws and a specified score direction.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Temps immortel",
    "def": "Temps sans événement imposé par une appartenance à un groupe définie via une information future.",
    "en": "Immortal time",
    "definitionEn": "Event-free time imposed by group membership defined using future information.",
    "tags": [
      "epidemiologie"
    ]
  },
  {
    "term": "Non-collapsibilité",
    "def": "Propriété selon laquelle un contraste conditionnel et marginal peuvent différer même sans confusion (notamment OR et HR).",
    "en": "Noncollapsibility",
    "definitionEn": "Property whereby conditional and marginal contrasts can differ even without confounding (notably OR and HR).",
    "tags": [
      "epidemiologie"
    ]
  }
];
export const glossary=entries.map(({term,def,tags})=>({term,def,tags}));
/** @param {unknown} value */
export const normalizeTerm=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
/** @param {string} lang */
export function localizedGlossary(lang){return entries.map(e=>({key:e.term,term:lang==='en'?e.en:e.term,def:lang==='en'?e.definitionEn:e.def,aliases:[e.term,e.en],tags:e.tags}));}
/** @param {string} term
 * @param {string} lang */
export function glossaryLabel(term,lang){return localizedGlossary(lang).find(e=>e.aliases.some(a=>normalizeTerm(a)===normalizeTerm(term)))?.term??term;}
/** @param {string} query
 * @param {string} lang */
export function searchGlossary(query,lang){const q=normalizeTerm(query);return localizedGlossary(lang).filter(e=>!q||[e.term,e.def,...e.aliases].some(v=>normalizeTerm(v).includes(q))).sort((a,b)=>a.term.localeCompare(b.term,lang==='en'?'en':'fr'));}
