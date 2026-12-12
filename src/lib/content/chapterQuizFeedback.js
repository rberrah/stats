// Authored option-specific feedback for a bounded set of full chapter quizzes.
// Original prompts, options and keys act as a fail-closed guard against stale feedback.
/** @typedef {{prompt:string,options:string[],correct:number,feedback?:string[]}} QuizQuestion */
/** @type {Record<string,Record<'fr'|'en',Array<QuizQuestion & {feedback:string[]}>>>} */
export const chapterQuizFeedback = {
  "g-8-survie-kaplan-meier": {
    "fr": [
      {
        "prompt": "Qu'est-ce que la censure à droite ?",
        "options": [
          "Exclure un sujet sorti avant l'événement.",
          "Savoir que le délai jusqu'à l'événement dépasse le dernier temps observé sans événement.",
          "Compter un perdu de vue comme un événement."
        ],
        "correct": 1,
        "feedback": [
          "Supprimer le sujet perd son temps de suivi valide.",
          "La censure conserve son suivi jusqu'au dernier temps sans événement observé.",
          "La perte de vue ne prouve pas la survenue de l'événement."
        ]
      },
      {
        "prompt": "Pourquoi une proportion brute de survivants peut-elle être inadaptée ?",
        "options": [
          "Le suivi peut s'arrêter avant l'horizon cible chez certains sujets.",
          "Une proportion ignore nécessairement toute date même avec suivi complet à horizon fixe.",
          "Elle ne distingue pas les causes de décès."
        ],
        "correct": 0,
        "feedback": [
          "Un sujet censuré avant l'horizon a un statut à cet horizon inconnu.",
          "Avec un suivi complet à horizon fixe, la proportion estime la survie à cet horizon.",
          "La cause du décès relève d'un autre estimand et n'explique pas le suivi incomplet."
        ]
      },
      {
        "prompt": "Que teste le log-rank ?",
        "options": [
          "La survie à un seul instant fixé.",
          "Une différence globale des risques instantanés au fil des ensembles à risque, sous ses hypothèses.",
          "Uniquement les médianes de survie estimées."
        ],
        "correct": 1,
        "feedback": [
          "Le log-rank cumule les écarts observés-attendus à plusieurs temps d'événement.",
          "Le log-rank compare les événements observés et attendus dans les ensembles à risque, sur le suivi.",
          "Deux courbes peuvent avoir la même médiane mais différer sur d'autres périodes."
        ]
      }
    ],
    "en": [
      {
        "prompt": "What is right censoring?",
        "options": [
          "Excluding a participant who leaves before the event.",
          "Knowing that the event time exceeds the last observed event-free time.",
          "Counting a participant lost to follow-up as an event."
        ],
        "correct": 1,
        "feedback": [
          "Deleting the participant discards valid observed follow-up.",
          "Censoring retains follow-up up to the last observed event-free time.",
          "Loss to follow-up does not establish that the event occurred."
        ]
      },
      {
        "prompt": "Why may a crude proportion of survivors be inadequate?",
        "options": [
          "Follow-up may end before the target horizon for some participants.",
          "A proportion necessarily ignores all event dates even with complete fixed-horizon follow-up.",
          "It cannot distinguish causes of death."
        ],
        "correct": 0,
        "feedback": [
          "A participant censored before the horizon has unknown status at that horizon.",
          "With complete fixed-horizon follow-up, the proportion estimates survival at that horizon.",
          "Cause of death concerns a different estimand and does not explain incomplete follow-up."
        ]
      },
      {
        "prompt": "What does the log-rank test assess?",
        "options": [
          "Survival at only one fixed instant.",
          "A global difference in event hazards over observed risk sets under its assumptions.",
          "Only the estimated survival medians."
        ],
        "correct": 1,
        "feedback": [
          "Log-rank accumulates observed-minus-expected events across event times.",
          "Log-rank compares observed and expected events in risk sets over follow-up.",
          "Two curves may share a median but differ over other periods."
        ]
      }
    ]
  },
  "g-9-modele-cox": {
    "fr": [
      {
        "prompt": "Sous un modèle à risques proportionnels, un HR=0,70 pour une exposition binaire signifie :",
        "options": [
          "Un risque instantané conditionnel inférieur de 30 % à la référence à un temps donné.",
          "Une survie cumulée égale à 70 % de la référence.",
          "Un risque instantané inférieur de 70 %."
        ],
        "correct": 0,
        "feedback": [
          "1 − 0,70 = 0,30 : le hazard conditionnel est inférieur de 30 % sous le modèle.",
          "La survie cumulée dépend aussi du hazard de base et du temps ; elle n'est pas multipliée par le HR.",
          "Une baisse de 70 % correspondrait à un HR de 0,30."
        ]
      },
      {
        "prompt": "Que signifie la proportionnalité pour des covariables fixes ?",
        "options": [
          "Le rapport des risques instantanés est constant dans le temps.",
          "Le risque de base est constant dans le temps.",
          "Les effets s'ajoutent au risque de base."
        ],
        "correct": 0,
        "feedback": [
          "Pour deux profils fixes, le rapport des hazards reste constant même si leur niveau change.",
          "Le hazard de base peut varier au cours du temps.",
          "Cox multiplie le hazard de base par exp(Xβ) ; ce n'est pas un modèle additif."
        ]
      },
      {
        "prompt": "Qu'apporte Cox au-delà d'un log-rank non ajusté ?",
        "options": [
          "Il traite la censure contrairement au log-rank.",
          "Il estime des HR conditionnels avec covariables.",
          "Il résout automatiquement non-proportionnalité et confusion."
        ],
        "correct": 1,
        "feedback": [
          "Les deux méthodes exploitent les ensembles à risque et prennent en compte la censure sous leurs hypothèses.",
          "Cox estime des contrastes conditionnels entre profils de covariables.",
          "Il faut vérifier la proportionnalité et justifier l'ajustement ; un HR ajusté n'est pas automatiquement causal."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Under a proportional-hazards model, HR=0.70 for a binary exposure means:",
        "options": [
          "A 30% lower conditional hazard than the reference at a given time.",
          "Cumulative survival is 70% of reference survival.",
          "A 70% lower hazard."
        ],
        "correct": 0,
        "feedback": [
          "1 − 0.70 = 0.30: conditional hazard is 30% lower under the model.",
          "Cumulative survival also depends on baseline hazard and time; it is not multiplied by the HR.",
          "A 70% reduction would correspond to HR 0.30."
        ]
      },
      {
        "prompt": "What is proportional hazards for fixed covariates?",
        "options": [
          "The hazard ratio is constant over time.",
          "The baseline hazard is constant over time.",
          "Covariate effects add to the baseline hazard."
        ],
        "correct": 0,
        "feedback": [
          "For two fixed profiles, the hazard ratio stays constant even if hazard levels change.",
          "Baseline hazard may vary over time.",
          "Cox multiplies baseline hazard by exp(Xβ); it is not an additive model."
        ]
      },
      {
        "prompt": "What does Cox regression add to a standard unadjusted log-rank comparison?",
        "options": [
          "It can handle censoring, whereas log-rank cannot.",
          "It estimates conditional hazard ratios with covariates.",
          "It automatically resolves nonproportionality and confounding."
        ],
        "correct": 1,
        "feedback": [
          "Both methods use risk sets and account for censoring under their assumptions.",
          "Cox estimates conditional contrasts between covariate profiles.",
          "Proportionality and adjustment require justification; an adjusted HR is not automatically causal."
        ]
      }
    ]
  },
  "g-3-test-diagnostique": {
    "fr": [
      {
        "prompt": "La sensibilité d'un test est la probabilité que :",
        "options": [
          "un sujet réellement malade ait un test positif",
          "un sujet ayant un test positif soit réellement malade",
          "un sujet réellement sain ait un test négatif"
        ],
        "correct": 0,
        "feedback": [
          "La sensibilité est P(test positif | maladie). Le dénominateur est constitué des malades.",
          "Cette probabilité inverse est la valeur prédictive positive, dépendante de la prévalence.",
          "Cette probabilité est la spécificité : P(test négatif | absence de maladie)."
        ]
      },
      {
        "prompt": "À sensibilité et spécificité informatives non dégénérées fixées, si la prévalence de la maladie diminue, la valeur prédictive positive (VPP) :",
        "options": [
          "augmente",
          "reste identique",
          "diminue"
        ],
        "correct": 2,
        "feedback": [
          "À Se et Sp fixes, les vrais positifs deviennent moins fréquents relativement aux faux positifs.",
          "La VPP dépend de la prévalence via le théorème de Bayes ; elle n'est pas constante.",
          "À Se et Sp fixes non dégénérées, une prévalence plus faible diminue la VPP."
        ]
      },
      {
        "prompt": "Un rapport de vraisemblance positif (LR+) élevé indique qu'un test positif :",
        "options": [
          "ne modifie quasiment pas la probabilité de maladie",
          "multiplie fortement la cote pré-test de maladie",
          "dépend surtout de la prévalence de la maladie testée"
        ],
        "correct": 1,
        "feedback": [
          "Un LR+ proche de 1, et non élevé, modifie peu la cote pré-test.",
          "Cote post-test = cote pré-test × LR+ ; un LR+ élevé augmente fortement cette cote.",
          "À Se et Sp fixes, LR+ = Se/(1−Sp) ; c'est la cote pré-test qui dépend de la prévalence."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Sensitivity is the probability that:",
        "options": [
          "A person with the condition has a positive test.",
          "A person with a positive test has the condition.",
          "A person without the condition has a negative test."
        ],
        "correct": 0,
        "feedback": [
          "Sensitivity is P(positive test | disease); the denominator is people with disease.",
          "This reversed conditional probability is PPV, which depends on prevalence.",
          "This probability is specificity: P(negative test | no disease)."
        ]
      },
      {
        "prompt": "With sensitivity and specificity fixed at informative nondegenerate values, decreasing prevalence makes PPV:",
        "options": [
          "Increase.",
          "Stay the same.",
          "Decrease."
        ],
        "correct": 2,
        "feedback": [
          "With fixed sensitivity and specificity, true positives become less frequent relative to false positives.",
          "PPV depends on prevalence through Bayes' theorem; it is not constant.",
          "With fixed nondegenerate sensitivity and specificity, lower prevalence decreases PPV."
        ]
      },
      {
        "prompt": "A large positive likelihood ratio means that a positive result:",
        "options": [
          "Has almost no effect on disease odds.",
          "Multiplies pre-test disease odds substantially.",
          "Is determined principally by prevalence."
        ],
        "correct": 1,
        "feedback": [
          "An LR+ close to 1, rather than a large one, barely changes pre-test odds.",
          "Post-test odds = pre-test odds × LR+; a large LR+ strongly increases these odds.",
          "At fixed sensitivity and specificity, LR+ = Se/(1−Sp); pre-test odds depend on prevalence."
        ]
      }
    ]
  },
  "g-4-courbe-roc": {
    "fr": [
      {
        "prompt": "Pour un score positif à partir du seuil, abaisser le seuil de positivité a pour effet de :",
        "options": [
          "augmenter ou conserver la sensibilité et diminuer ou conserver la spécificité",
          "augmenter à la fois la sensibilité et la spécificité",
          "diminuer la sensibilité et augmenter la spécificité"
        ],
        "correct": 0,
        "feedback": [
          "Abaisser le seuil élargit l'ensemble des positifs : davantage ou autant de vrais et faux positifs.",
          "Les faux positifs peuvent augmenter en même temps que les vrais positifs ; la spécificité ne peut donc augmenter.",
          "C'est la direction attendue quand on relève le seuil, pas quand on l'abaisse."
        ]
      },
      {
        "prompt": "Une aire sous la courbe ROC (AUC) de 0,5 correspond à :",
        "options": [
          "un test de discrimination moyenne, acceptable en clinique",
          "un classement moyen par paires équivalent au hasard, avec demi-poids des égalités",
          "un test dont la sensibilité atteint 50 % à chaque seuil"
        ],
        "correct": 1,
        "feedback": [
          "Une AUC de 0,5 ne démontre ni utilité clinique ni adéquation à un seuil particulier.",
          "L'AUC est la probabilité de mieux classer un malade qu'un non-malade, plus la moitié de la probabilité d'égalité.",
          "L'AUC résume le classement ; une valeur de 0,5 ne fixe pas la sensibilité de chaque seuil."
        ]
      },
      {
        "prompt": "Pour un dépistage visant surtout à limiter les cas manqués, si les investigations supplémentaires sont acceptables, on privilégie :",
        "options": [
          "la spécificité, pour limiter les faux positifs",
          "la sensibilité, en tenant compte des conséquences des faux positifs",
          "un équilibre Se/Sp obtenu via l'indice de Youden"
        ],
        "correct": 1,
        "feedback": [
          "Privilégier la spécificité seule risque d'accroître les cas manqués.",
          "Une sensibilité élevée limite les faux négatifs ; vérifier aussi les conséquences des faux positifs.",
          "Youden pondère également sensibilité et spécificité ; il ne représente pas nécessairement les conséquences cliniques."
        ]
      }
    ],
    "en": [
      {
        "prompt": "For a marker classified positive at or above the threshold, lowering that threshold:",
        "options": [
          "Cannot decrease sensitivity or increase specificity.",
          "Always increases both sensitivity and specificity.",
          "Cannot increase sensitivity or decrease specificity."
        ],
        "correct": 0,
        "feedback": [
          "Lowering the cutoff expands the positive set: true and false positives cannot decrease.",
          "False positives may increase alongside true positives, so specificity cannot increase.",
          "This is the expected direction when raising, not lowering, the cutoff."
        ]
      },
      {
        "prompt": "An ROC AUC of 0.5 means:",
        "options": [
          "The test is necessarily clinically acceptable.",
          "The average pairwise ranking is equivalent to chance, counting half of ties.",
          "Sensitivity is 50% at every threshold."
        ],
        "correct": 1,
        "feedback": [
          "AUC 0.5 establishes neither clinical utility nor suitability of any particular cutoff.",
          "AUC is the probability of ranking a diseased case above a nondiseased case, plus half the probability of a tie.",
          "AUC summarizes ranking; 0.5 does not fix sensitivity at each cutoff."
        ]
      },
      {
        "prompt": "If the main purpose of screening is to minimize missed cases, and additional investigations are acceptable, which property should be prioritized?",
        "options": [
          "Specificity alone.",
          "Sensitivity, subject to the consequences of false positives.",
          "Youden's index regardless of clinical consequences."
        ],
        "correct": 1,
        "feedback": [
          "Prioritizing specificity alone risks increasing missed cases.",
          "High sensitivity limits false negatives; also consider consequences of false positives.",
          "Youden weights sensitivity and specificity equally; it need not reflect clinical consequences."
        ]
      }
    ]
  }
};

/** @param {string} slug @param {'fr'|'en'} lang @param {QuizQuestion[]} quiz */
export function withChapterQuizFeedback(slug,lang,quiz){
 const entries=chapterQuizFeedback[slug]?.[lang];
 if(!entries)return quiz;
 if(entries.length!==quiz.length||entries.some((entry,i)=>entry.prompt!==quiz[i].prompt||entry.correct!==quiz[i].correct||JSON.stringify(entry.options)!==JSON.stringify(quiz[i].options)))throw Error('Stale chapter quiz feedback '+slug+' '+lang);
 return quiz.map((q,i)=>({...q,feedback:entries[i].feedback}));
}
