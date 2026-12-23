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
  },
  "g-1-interpreter-sondage": {
    "fr": [
      {
        "prompt": "Un sondage donne 52 % sur 1 000 personnes, avec marge approximative à 95 % de ± 3 points. Cela signifie que :",
        "options": [
          "l'IC approximatif est [49 % ; 55 %], avec couverture nominale de 95 % sous les hypothèses",
          "il y a environ 3 % de risque que le résultat du sondage soit faux",
          "les 3 points mesurent l'écart-type des réponses individuelles"
        ],
        "correct": 0,
        "feedback": [
          "52 ± 3 points donne 49–55 %. La couverture de 95 % concerne la répétition de la procédure sous ses hypothèses.",
          "Trois points expriment une largeur d'incertitude d'échantillonnage, pas une probabilité que le sondage soit faux.",
          "La dispersion individuelle des réponses binaires est distincte de l'erreur standard de la proportion."
        ]
      },
      {
        "prompt": "Pour diviser par deux la marge d'erreur d'un sondage, il faut environ :",
        "options": [
          "doubler le nombre de personnes interrogées",
          "quadrupler le nombre de personnes interrogées",
          "interroger deux fois moins de personnes"
        ],
        "correct": 1,
        "feedback": [
          "Doubler n multiplie la marge par 1/√2, soit environ 0,71, et non par 0,5.",
          "À plan et proportion comparables, la marge varie comme 1/√n : quadrupler n la divise par deux.",
          "Diviser n par deux augmente la marge approximativement d'un facteur √2."
        ]
      },
      {
        "prompt": "Un sondage en ligne recueille 50 000 réponses spontanées. Sa principale faiblesse est :",
        "options": [
          "une marge d'erreur bien trop grande malgré l'effectif",
          "un risque d'autosélection et de non-représentativité",
          "un effectif encore trop faible pour être fiable"
        ],
        "correct": 1,
        "feedback": [
          "Un effectif élevé réduit l'erreur aléatoire sous un plan valide, mais ne garantit pas la représentativité.",
          "Les volontaires peuvent différer systématiquement de la population cible ; l'effectif ne corrige pas ce biais.",
          "Même 50 000 réponses peuvent être biaisées ; la qualité du recrutement prime sur un seuil d'effectif."
        ]
      }
    ],
    "en": [
      {
        "prompt": "A survey reports 52% among 1,000 people, with an approximate 95% margin of ±3 percentage points. What does this mean?",
        "options": [
          "The approximate interval is 49–55%; the procedure targets 95% coverage under its sampling assumptions.",
          "There is a 3% probability that the survey result is wrong.",
          "Three points is the standard deviation of individual responses."
        ],
        "correct": 0,
        "feedback": [
          "52 ± 3 points gives 49–55%. The 95% coverage describes repeated use of the procedure under its assumptions.",
          "Three points describe sampling uncertainty, not the probability that the survey is wrong.",
          "Individual binary-response variability is distinct from the standard error of the proportion."
        ]
      },
      {
        "prompt": "To halve the sampling margin of error, other assumptions unchanged, approximately:",
        "options": [
          "Double the sample size.",
          "Quadruple the sample size.",
          "Halve the sample size."
        ],
        "correct": 1,
        "feedback": [
          "Doubling n multiplies the margin by 1/√2, about 0.71, not 0.5.",
          "With comparable design and proportion, the margin scales as 1/√n; four times n halves it.",
          "Halving n increases the margin by roughly a factor of √2."
        ]
      },
      {
        "prompt": "An online survey receives 50,000 voluntary responses. What is the main concern?",
        "options": [
          "A very large random sampling margin despite the sample size.",
          "Self-selection may make the sample unrepresentative of the target population.",
          "The sample is necessarily too small."
        ],
        "correct": 1,
        "feedback": [
          "A large sample reduces random error under a valid design but does not guarantee representativeness.",
          "Volunteers may systematically differ from the target population; sample size does not remove that bias.",
          "Even 50,000 responses can be biased; recruitment quality matters more than a size threshold."
        ]
      }
    ]
  },
  "g-2-risque-relatif-odds-ratio": {
    "fr": [
      {
        "prompt": "Un traitement fait passer le risque d'événement de 12 % à 8 %. La réduction relative du risque (RRR) est de :",
        "options": [
          "4 %",
          "33 %",
          "50 %"
        ],
        "correct": 1,
        "feedback": [
          "12 − 8 = 4 points de pourcentage est la réduction absolue, pas la réduction relative.",
          "(0,12 − 0,08)/0,12 = 1/3, soit environ 33 % de réduction relative.",
          "Diviser l'écart de 4 points par le risque traité de 8 % donne 50 %, mais le risque de référence est 12 %."
        ]
      },
      {
        "prompt": "Pour une réduction absolue du risque positive, le NNT se calcule comme :",
        "options": [
          "1 divisé par la réduction absolue du risque",
          "1 divisé par la réduction relative du risque",
          "1 divisé par le risque relatif du traitement"
        ],
        "correct": 0,
        "feedback": [
          "Le NNT est l'inverse de la réduction absolue exprimée en proportion, ici 1/0,04 = 25 sur le même horizon.",
          "Une réduction relative de 33 % ne suffit pas pour le NNT : il faut aussi connaître le risque initial.",
          "Le risque relatif compare deux risques, mais son inverse ne représente pas un nombre de patients à traiter."
        ]
      },
      {
        "prompt": "L'odds ratio est une bonne approximation du risque relatif surtout quand :",
        "options": [
          "l'échantillon total est très grand dans les deux groupes",
          "l'événement étudié est rare dans les deux groupes",
          "les deux groupes comparés ont exactement la même taille"
        ],
        "correct": 1,
        "feedback": [
          "Un grand effectif améliore la précision sans rapprocher nécessairement odds ratio et risque relatif.",
          "Si les deux risques sont faibles, les odds p/(1−p) sont proches de p ; leurs rapports sont donc proches.",
          "Des groupes de même taille peuvent avoir des événements fréquents ; l'approximation dépend des risques."
        ]
      }
    ],
    "en": [
      {
        "prompt": "A treatment changes the event risk from 12% to 8%. What is the relative risk reduction?",
        "options": [
          "4%",
          "33%",
          "50%"
        ],
        "correct": 1,
        "feedback": [
          "12 − 8 = 4 percentage points is the absolute reduction, not the relative reduction.",
          "(0.12 − 0.08)/0.12 = 1/3, or approximately 33% relative risk reduction.",
          "Dividing the 4-point difference by the treated risk of 8% gives 50%, but the reference risk is 12%."
        ]
      },
      {
        "prompt": "For a positive absolute risk reduction, NNT is calculated as:",
        "options": [
          "The reciprocal of the absolute risk reduction.",
          "The reciprocal of the relative risk reduction.",
          "The reciprocal of the treatment risk ratio."
        ],
        "correct": 0,
        "feedback": [
          "NNT is the reciprocal of the absolute reduction expressed as a proportion, here 1/0.04 = 25 over the same horizon.",
          "A 33% relative reduction alone is insufficient for NNT; the baseline risk is also needed.",
          "A risk ratio compares two risks; its reciprocal is not a number needed to treat."
        ]
      },
      {
        "prompt": "When is a crude odds ratio usually close to the crude risk ratio?",
        "options": [
          "When the total sample is very large.",
          "When the event is rare in both groups.",
          "When the two groups are the same size."
        ],
        "correct": 1,
        "feedback": [
          "A large sample improves precision without necessarily bringing the odds ratio closer to the risk ratio.",
          "When both risks are small, odds p/(1−p) approximate p, so their ratios are close.",
          "Equal group sizes can still have common events; the approximation depends on the risks."
        ]
      }
    ]
  },
  "g-5-schemas-etude": {
    "fr": [
      {
        "prompt": "Dans une étude cas-témoins classique, le recrutement est fondé sur :",
        "options": [
          "L'exposition puis la maladie ultérieure.",
          "Le statut de maladie, avec mesure de l'exposition dans la population source.",
          "Le tirage au sort du traitement."
        ],
        "correct": 1,
        "feedback": [
          "Un recrutement selon l'exposition suivi de l'issue correspond à un schéma de cohorte, pas au cas-témoins classique.",
          "Les cas et témoins sont sélectionnés selon l'issue ; l'exposition est ensuite comparée avec des témoins issus de la population source.",
          "Le tirage au sort de l'intervention caractérise un essai randomisé, pas une étude cas-témoins."
        ]
      },
      {
        "prompt": "Dans une cohorte avec suivi complet à horizon défini, quelle mesure est directement estimable ?",
        "options": [
          "L'odds ratio seul.",
          "Le risque relatif entre exposés et non-exposés.",
          "L'incidence seule."
        ],
        "correct": 1,
        "feedback": [
          "L'odds ratio est calculable, mais le suivi complet permet aussi d'estimer directement les risques.",
          "Les risques cumulés à un horizon commun sont estimables dans les deux groupes ; leur rapport donne le risque relatif.",
          "Les risques et leurs contrastes sont accessibles ; l'incidence n'est pas la seule mesure estimable."
        ]
      },
      {
        "prompt": "Qu'est-ce qui distingue un essai randomisé ?",
        "options": [
          "L'ajustement de tous les facteurs de confusion.",
          "L'assignation aléatoire de l'intervention, favorisant l'échangeabilité initiale.",
          "L'aveugle qui supprime toute confusion."
        ],
        "correct": 1,
        "feedback": [
          "L'ajustement statistique n'est ni la définition de l'essai randomisé ni la garantie d'un contrôle de tous les facteurs.",
          "L'assignation aléatoire favorise l'équilibre initial en espérance ; le hasard peut laisser des déséquilibres dans un essai fini.",
          "L'aveugle réduit certains biais de mesure et de conduite, mais ne remplace pas l'assignation aléatoire."
        ]
      }
    ],
    "en": [
      {
        "prompt": "In a conventional case-control study, selection is based on:",
        "options": [
          "Exposure status, then subsequent disease.",
          "Outcome status, with exposure assessed in the source population.",
          "Random allocation to treatment."
        ],
        "correct": 1,
        "feedback": [
          "Selection by exposure followed by outcome observation describes a cohort rather than a conventional case-control design.",
          "Cases and controls are selected by outcome; exposure is compared using controls sampled from the source population.",
          "Random allocation of the intervention defines a randomized trial, not a case-control study."
        ]
      },
      {
        "prompt": "In a cohort with adequate complete fixed-horizon follow-up, which contrast is directly estimable?",
        "options": [
          "Only an odds ratio.",
          "Risk ratio between exposed and unexposed groups.",
          "Incidence only."
        ],
        "correct": 1,
        "feedback": [
          "The odds ratio is estimable, but complete follow-up also allows direct estimation of risks.",
          "Cumulative risks at a common horizon can be estimated in both groups; their ratio is the risk ratio.",
          "Risks and their contrasts are available; incidence is not the only estimable measure."
        ]
      },
      {
        "prompt": "What distinguishes a randomized trial?",
        "options": [
          "Adjustment for every confounder.",
          "Random assignment of the intervention, supporting exchangeability at baseline.",
          "Blinding that removes all confounding."
        ],
        "correct": 1,
        "feedback": [
          "Statistical adjustment neither defines a randomized trial nor guarantees control of every confounder.",
          "Random assignment supports baseline balance in expectation; chance imbalances may remain in a finite trial.",
          "Blinding reduces some measurement and conduct biases but does not replace random assignment."
        ]
      }
    ]
  },
  "g-6-biais": {
    "fr": [
      {
        "prompt": "Quelle différence entre biais et faible puissance ?",
        "options": [
          "Le biais est un écart systématique à la cible ; la puissance concerne la probabilité de rejet à une alternative spécifiée.",
          "La faible puissance est une erreur systématique et le biais une fluctuation.",
          "Le biais élargit seulement les IC."
        ],
        "correct": 0,
        "feedback": [
          "Le biais concerne la cible systématiquement manquée ; la puissance est 1−β pour une alternative et une procédure données.",
          "Une faible puissance n'implique pas un biais systématique ; le biais n'est pas simplement le bruit d'échantillonnage.",
          "Un intervalle étroit peut entourer une estimation biaisée ; élargir l'IC ne corrige pas le biais."
        ]
      },
      {
        "prompt": "Dans l'exemple fictif café–cancer du poumon où le tabac confond la comparaison, le tabac est :",
        "options": [
          "Un biais de classement.",
          "Un facteur de confusion.",
          "Un biais de sélection."
        ],
        "correct": 1,
        "feedback": [
          "Un biais de classement concerne la mesure erronée d'une variable, pas le rôle causal du tabac dans cet exemple.",
          "Le tabac peut être une cause commune de la consommation de café et du cancer du poumon ; il fausse alors la comparaison non ajustée.",
          "Un biais de sélection implique le mécanisme de participation ou de conditionnement ; ici le problème posé est la confusion."
        ]
      },
      {
        "prompt": "Quel dispositif favorise l'indépendance en espérance entre assignation et facteurs pronostiques initiaux mesurés ou non ?",
        "options": [
          "L'appariement seul.",
          "L'ajustement seul.",
          "La randomisation."
        ],
        "correct": 2,
        "feedback": [
          "L'appariement agit sur des caractéristiques choisies et mesurées, pas sur tous les facteurs non mesurés.",
          "L'ajustement dépend de la mesure et des hypothèses du modèle ; il ne rend pas automatiquement l'assignation indépendante.",
          "La randomisation rend l'assignation indépendante des caractéristiques initiales en espérance, sous une mise en œuvre correcte."
        ]
      }
    ],
    "en": [
      {
        "prompt": "How do bias and low power differ?",
        "options": [
          "Bias is systematic deviation from the target; low power concerns rejection probability at a specified alternative.",
          "Low power is systematic error and bias is sampling noise.",
          "Bias only widens confidence intervals."
        ],
        "correct": 0,
        "feedback": [
          "Bias concerns systematic deviation from the target; power is 1−β for a specified alternative and procedure.",
          "Low power does not imply systematic bias; bias is not merely sampling noise.",
          "A narrow interval can surround a biased estimate; widening it does not correct bias."
        ]
      },
      {
        "prompt": "In a hypothetical coffee–lung cancer example where smoking confounds the comparison, smoking is:",
        "options": [
          "An information bias.",
          "A confounding variable.",
          "A selection bias."
        ],
        "correct": 1,
        "feedback": [
          "Information bias involves mismeasurement of a variable, not smoking's causal role in this example.",
          "Smoking may be a common cause of coffee consumption and lung cancer, distorting the unadjusted comparison.",
          "Selection bias concerns participation or conditioning mechanisms; the stated problem here is confounding."
        ]
      },
      {
        "prompt": "Which design feature supports independence of assignment from measured and unmeasured baseline prognostic factors in expectation?",
        "options": [
          "Matching alone.",
          "Statistical adjustment alone.",
          "Randomization."
        ],
        "correct": 2,
        "feedback": [
          "Matching acts on selected measured characteristics, not on all unmeasured prognostic factors.",
          "Adjustment depends on measurement and model assumptions; it does not automatically make assignment independent.",
          "With correct implementation, randomization makes assignment independent of baseline characteristics in expectation."
        ]
      }
    ]
  },
  "g-7-biais-temps-immortel": {
    "fr": [
      {
        "prompt": "Qu'est-ce que le temps immortel en analyse de survie ?",
        "options": [
          "Une survie moyenne plus longue chez les traités.",
          "Un intervalle où l'issue ne peut survenir pour appartenir à un groupe défini par une information future.",
          "Le suivi perdu lors d'une sortie d'étude."
        ],
        "correct": 1,
        "feedback": [
          "Une survie moyenne plus longue est un résultat possible, mais ne définit pas la période immortelle.",
          "Pour être classé dans un groupe selon un traitement futur, le patient doit rester vivant jusqu'à ce traitement : cet intervalle est garanti sans décès.",
          "La censure correspond à la fin de l'observation ; elle ne crée pas par définition une période garantie sans événement."
        ]
      },
      {
        "prompt": "Dans l'analyse classique des patients un jour traités classés traités dès l'inclusion, pour le décès, quel biais attend-on ?",
        "options": [
          "Protection apparente par mauvaise attribution du temps sans événement et des décès précoces.",
          "Sous-estimation nécessaire du bénéfice.",
          "Aucune distorsion."
        ],
        "correct": 0,
        "feedback": [
          "Le temps précédant le traitement est attribué au groupe traité bien que ces patients aient dû survivre jusque-là ; les décès précoces sont attribués aux non-traités.",
          "Dans ce schéma classique, la distorsion favorise typiquement le traitement, plutôt que de masquer nécessairement un bénéfice.",
          "Le classement futur modifie l'attribution du temps à risque ; l'absence de distorsion ne peut pas être supposée."
        ]
      },
      {
        "prompt": "Quelle approche peut corriger la mauvaise attribution du personne-temps d'exposition ?",
        "options": [
          "Augmenter l'effectif.",
          "Modéliser l'exposition dépendante du temps depuis un temps zéro commun.",
          "Exclure les décès précoces seulement chez les non-traités."
        ],
        "correct": 1,
        "feedback": [
          "Augmenter n rend éventuellement l'estimation biaisée plus précise sans corriger l'attribution du personne-temps.",
          "Le statut non traité s'applique avant initiation puis traité après ; un temps zéro commun évite cette erreur, sans résoudre à lui seul la confusion temporelle.",
          "Retirer sélectivement les décès précoces change les groupes et peut ajouter un biais de sélection au lieu d'aligner le suivi."
        ]
      }
    ],
    "en": [
      {
        "prompt": "What is immortal time in a survival analysis?",
        "options": [
          "Longer observed mean life in treated patients.",
          "An interval during which the outcome cannot occur for subjects to qualify for a future-defined group.",
          "Follow-up lost when patients leave the study."
        ],
        "correct": 1,
        "feedback": [
          "Longer mean survival is a possible result, not the definition of an immortal period.",
          "To qualify for a group defined by future treatment, a patient must survive until treatment; this interval is guaranteed death-free.",
          "Censoring ends observation; by definition it does not create guaranteed event-free time."
        ]
      },
      {
        "prompt": "In the typical ever-treated-from-baseline analysis of death, what is the expected distortion?",
        "options": [
          "Apparent protection from misassigned event-free time and early deaths.",
          "A necessary underestimate of benefit.",
          "No distortion."
        ],
        "correct": 0,
        "feedback": [
          "Pre-treatment time is assigned to the treated group despite required survival to initiation; early deaths are assigned to the untreated group.",
          "In this typical design, distortion tends to favor treatment rather than necessarily underestimate its benefit.",
          "Future-based classification changes allocation of time at risk; absence of distortion cannot be assumed."
        ]
      },
      {
        "prompt": "Which approach can address the misclassification of exposure person-time?",
        "options": [
          "Increase sample size.",
          "Model exposure status as time-varying from a common time zero.",
          "Exclude early deaths only in the untreated group."
        ],
        "correct": 1,
        "feedback": [
          "Increasing n may make a biased estimate more precise without correcting person-time allocation.",
          "Untreated status applies before initiation and treated status after; a common time zero addresses this error but not time-varying confounding by itself.",
          "Selectively removing early deaths changes the groups and can introduce selection bias instead of aligning follow-up."
        ]
      }
    ]
  },
  "g-10-regression-logistique": {
    "fr": [
      {
        "prompt": "Quelle limite de la régression linéaire ordinaire pour prédire une probabilité binaire ?",
        "options": [
          "Les valeurs prédites peuvent sortir de [0,1].",
          "Une droite ne peut être ajustée à des observations binaires.",
          "Les observations binaires doivent être normales pour estimer les moindres carrés."
        ],
        "correct": 0,
        "feedback": [
          "Une droite non contrainte peut produire des prédictions négatives ou supérieures à 1, incompatibles avec une probabilité.",
          "Les moindres carrés peuvent ajuster une droite à des réponses 0/1 ; le problème concerne les propriétés du modèle, pas la possibilité du calcul.",
          "La normalité des réponses binaires n'est pas nécessaire au calcul des moindres carrés ; les hypothèses d'inférence et la variance doivent être considérées."
        ]
      },
      {
        "prompt": "Dans un modèle logistique additif sans interaction pertinente, exponentier une pente donne :",
        "options": [
          "Un risque relatif.",
          "Un odds ratio conditionnel par unité supplémentaire.",
          "Une différence de moyennes."
        ],
        "correct": 1,
        "feedback": [
          "Une pente logistique concerne le log des odds, pas directement le risque ; le risque relatif dépend aussi du risque de référence.",
          "À autres covariables fixées, exp(β) multiplie les odds pour une unité supplémentaire de la covariable, sous le modèle spécifié.",
          "Le modèle logistique ne paramètre pas une différence de moyennes constante sur l'échelle des probabilités."
        ]
      },
      {
        "prompt": "Que vaut le logit de p ?",
        "options": [
          "ln(p)",
          "ln[p/(1−p)]",
          "p/(1−p)"
        ],
        "correct": 1,
        "feedback": [
          "ln(p) est le log du risque, non le log du rapport p/(1−p).",
          "Le logit est le logarithme naturel des odds p/(1−p), qui transforme 0 < p < 1 vers les réels.",
          "p/(1−p) définit les odds ; il faut encore prendre leur logarithme pour obtenir le logit."
        ]
      }
    ],
    "en": [
      {
        "prompt": "What is a limitation of ordinary linear regression for predicting a binary probability?",
        "options": [
          "Predicted values can fall outside 0–1.",
          "A line cannot be fitted to binary observations.",
          "Binary observations must themselves be normal for OLS estimation."
        ],
        "correct": 0,
        "feedback": [
          "An unconstrained line can predict negative values or values above 1, which cannot be probabilities.",
          "Least squares can fit a line to 0/1 responses; the issue is the model's properties, not whether calculation is possible.",
          "Normality of binary responses is not required to compute OLS; inferential assumptions and variance must still be considered."
        ]
      },
      {
        "prompt": "In an additive logistic model without relevant interaction, exponentiating a slope gives:",
        "options": [
          "A risk ratio.",
          "A conditional odds ratio per unit increase.",
          "A mean difference."
        ],
        "correct": 1,
        "feedback": [
          "A logistic slope concerns log odds, not risk directly; the risk ratio also depends on the reference risk.",
          "Holding other covariates fixed, exp(β) multiplies the odds per unit increase in the covariate under the specified model.",
          "Logistic regression does not parameterize a constant mean difference on the probability scale."
        ]
      },
      {
        "prompt": "What is the logit of probability p?",
        "options": [
          "ln(p)",
          "ln[p/(1−p)]",
          "p/(1−p)"
        ],
        "correct": 1,
        "feedback": [
          "ln(p) is the log of risk, not the log of the ratio p/(1−p).",
          "The logit is the natural logarithm of odds p/(1−p), mapping 0 < p < 1 to the real line.",
          "p/(1−p) defines odds; taking their logarithm gives the logit."
        ]
      }
    ]
  },
  "f-1-variabilite": {
    "fr": [
      {
        "prompt": "Vous dosez deux fois de suite le même tube de sérum et trouvez 4,9 puis 5,1 mmol/L. À quelle source de variabilité attribuez-vous surtout cet écart ?",
        "options": [
          "La variabilité de mesure (imprécision de la technique)",
          "La variabilité biologique (vraie différence entre sujets)",
          "La variabilité d'échantillonnage (hasard du groupe tiré)"
        ],
        "correct": 0,
        "feedback": [
          "Le même tube est mesuré deux fois : l'écart reflète surtout l'imprécision analytique dans ces conditions.",
          "La variation entre personnes ne peut expliquer deux mesures du même échantillon.",
          "Le recrutement de personnes différentes n'intervient pas dans ces deux répétitions."
        ]
      },
      {
        "prompt": "Quelle phrase décrit le mieux le rôle de la statistique en biologie ?",
        "options": [
          "Décider sous incertitude en quantifiant le risque de se tromper",
          "Supprimer la variabilité pour rendre les mesures identiques",
          "Prouver avec une totale certitude qu'une hypothèse est vraie"
        ],
        "correct": 0,
        "feedback": [
          "La statistique quantifie l'incertitude et aide à prendre des décisions sous des hypothèses explicites.",
          "La variabilité est une propriété des observations ; l'analyse ne rend pas les mesures identiques.",
          "Un résultat statistique apporte des éléments de preuve, jamais une certitude scientifique absolue."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Two consecutive measurements of the same serum tube are 4.9 and 5.1 mmol/L. What is the principal source of this discrepancy?",
        "options": [
          "Measurement variability under the assay conditions.",
          "Biological differences between subjects.",
          "Sampling variability from selecting different people."
        ],
        "correct": 0,
        "feedback": [
          "The same tube is measured twice: the difference mainly reflects analytical imprecision under these conditions.",
          "Between-person variability cannot explain two measurements of the same sample.",
          "Selection of different people is not involved in these repeated measurements."
        ]
      },
      {
        "prompt": "Which statement best describes the role of statistics in biology?",
        "options": [
          "Quantify uncertainty and support decisions under explicit assumptions.",
          "Remove variability to make all measurements identical.",
          "Prove a scientific hypothesis with absolute certainty."
        ],
        "correct": 0,
        "feedback": [
          "Statistics quantifies uncertainty and supports decisions under explicit assumptions.",
          "Variability is a property of observations; analysis does not make measurements identical.",
          "Statistical results contribute evidence rather than absolute scientific certainty."
        ]
      }
    ]
  },
  "f-2-population-echantillon": {
    "fr": [
      {
        "prompt": "Dans le vocabulaire statistique, la vraie proportion de porteurs d'un gène dans toute la population française est :",
        "options": [
          "Un paramètre : une valeur fixe mais inconnue",
          "Une estimation : elle change à chaque échantillon",
          "Une variable aléatoire sans valeur définie"
        ],
        "correct": 0,
        "feedback": [
          "Pour une population et une période définies, la proportion est un paramètre fixe, généralement inconnu.",
          "C'est la proportion calculée dans un échantillon qui varie selon les personnes sélectionnées.",
          "Dans le cadre fréquentiste, le paramètre de cette population définie a une valeur, même inconnue."
        ]
      },
      {
        "prompt": "Pourquoi le tirage au sort de l'échantillon est-il si important ?",
        "options": [
          "Les probabilités d'inclusion connues permettent une inférence adaptée au plan et de quantifier l'incertitude",
          "Il garantit à l'échantillon une taille largement suffisante",
          "Il supprime la variabilité biologique entre les individus"
        ],
        "correct": 0,
        "feedback": [
          "Des probabilités d'inclusion connues permettent d'adapter l'estimation et son incertitude au plan de sondage.",
          "Un tirage probabiliste ne fixe pas à lui seul un effectif suffisant pour la précision recherchée.",
          "L'échantillonnage probabiliste représente la variabilité biologique plutôt que de la supprimer."
        ]
      }
    ],
    "en": [
      {
        "prompt": "For a defined population and time period, the true prevalence of a genetic variant is:",
        "options": [
          "A fixed but unknown population parameter.",
          "An estimate that changes with each sample.",
          "A random variable without a defined value."
        ],
        "correct": 0,
        "feedback": [
          "For a defined population and period, prevalence is a fixed, usually unknown parameter.",
          "The proportion computed in a sample varies with the individuals selected.",
          "In the frequentist framework the defined population parameter has a value, even if unknown."
        ]
      },
      {
        "prompt": "Why is probability sampling useful?",
        "options": [
          "Known selection probabilities support design-based inference and quantification of sampling uncertainty.",
          "It guarantees an adequate sample size.",
          "It removes biological variability."
        ],
        "correct": 0,
        "feedback": [
          "Known inclusion probabilities support estimation and uncertainty calculations appropriate to the sampling design.",
          "Probability sampling alone does not ensure a sample size sufficient for the required precision.",
          "Probability sampling represents biological variability rather than removing it."
        ]
      }
    ]
  },
  "f-3-pari-risque": {
    "fr": [
      {
        "prompt": "Dans un test de supériorité bilatéral classique, l'hypothèse nulle H0 énonce :",
        "options": [
          "L'égalité à zéro du contraste de population spécifié",
          "L'existence d'un effet réel et certain du traitement testé",
          "L'hypothèse que l'on cherche à démontrer comme étant vraie"
        ],
        "correct": 0,
        "feedback": [
          "Dans ce test de supériorité, H0 pose le contraste de population spécifié égal à zéro.",
          "Un contraste non nul relève de l'hypothèse alternative, et sa valeur reste inconnue.",
          "Le test évalue la compatibilité des données avec H0 ; il ne vise pas à prouver H0 vraie."
        ]
      },
      {
        "prompt": "Un test ne montre pas de différence significative (p = 0,30). Que peut-on conclure ?",
        "options": [
          "On ne rejette pas H0 au seuil de 5 % ; cela ne démontre pas l'égalité",
          "H0 est prouvée : l'absence de différence est établie avec certitude",
          "Le traitement est à coup sûr inefficace, sans aucun effet réel"
        ],
        "correct": 0,
        "feedback": [
          "0,30 dépasse 0,05 : on ne rejette pas H0. L'intervalle de confiance aide à apprécier les effets encore compatibles.",
          "Ne pas rejeter H0 ne la prouve pas ; la puissance et la précision peuvent être insuffisantes.",
          "Une absence de significativité n'établit pas l'inefficacité ; des effets pertinents peuvent rester compatibles."
        ]
      }
    ],
    "en": [
      {
        "prompt": "In a conventional two-sided superiority test, what does the null hypothesis usually state?",
        "options": [
          "The specified population contrast equals zero.",
          "The treatment has a real and certain effect.",
          "The hypothesis we intend to prove true."
        ],
        "correct": 0,
        "feedback": [
          "In this superiority test, H0 sets the specified population contrast to zero.",
          "A nonzero contrast belongs to the alternative hypothesis and its value is unknown.",
          "The test assesses data compatibility with H0; it does not aim to prove H0 true."
        ]
      },
      {
        "prompt": "A test reports p=0.30 at a prespecified 5% level. What can we conclude?",
        "options": [
          "Do not reject the null; the result does not establish equality.",
          "The null is proven and no difference exists.",
          "The treatment is certainly ineffective."
        ],
        "correct": 0,
        "feedback": [
          "0.30 exceeds 0.05: do not reject H0. The confidence interval helps identify effects still compatible with the data.",
          "Failure to reject H0 does not prove it; power and precision may be insufficient.",
          "Lack of significance does not establish ineffectiveness; meaningful effects may remain compatible with the data."
        ]
      }
    ]
  },
  "f-4-risques-alpha-beta": {
    "fr": [
      {
        "prompt": "Le contraste vrai diffère de zéro, mais un test de supériorité valide ne rejette pas H0. De quelle erreur s'agit-il ?",
        "options": [
          "Une erreur de deuxième espèce (risque β) : on rate un effet réel",
          "Une erreur de première espèce (risque α) : on crie au loup à tort",
          "Un simple manque de puissance, sans réelle erreur de décision"
        ],
        "correct": 0,
        "feedback": [
          "Ne pas rejeter une hypothèse nulle fausse constitue une erreur de deuxième espèce ; β en est la probabilité à cette alternative.",
          "L'erreur de première espèce consiste à rejeter H0 alors qu'elle est vraie, situation inverse de celle décrite.",
          "La faible puissance augmente la probabilité de manquer un effet ; ici le contraste vrai est explicitement non nul."
        ]
      },
      {
        "prompt": "À α, effet cible, variance et plan autrement fixés, qu'est-ce qui augmente généralement la puissance d'un test de moyennes ?",
        "options": [
          "Augmenter l'effectif de l'échantillon",
          "Diminuer le risque α en dessous de 0,01",
          "Répéter le test jusqu'à obtenir p < 0,05"
        ],
        "correct": 0,
        "feedback": [
          "À variance et effet fixés, davantage d'observations indépendantes réduit généralement l'erreur standard et augmente la puissance.",
          "Un seuil alpha plus strict rend le rejet plus difficile et diminue généralement la puissance, toutes choses égales.",
          "Des tests répétés sans règle préspécifiée gonflent le risque de faux positifs ; ils ne constituent pas une amélioration valide de puissance."
        ]
      }
    ],
    "en": [
      {
        "prompt": "The true effect differs from zero but a valid superiority test fails to reject equality. Which decision error is this?",
        "options": [
          "Type II error, with probability beta at that alternative.",
          "Type I error, a false rejection.",
          "No decision error."
        ],
        "correct": 0,
        "feedback": [
          "Failure to reject a false null is a Type II error; beta is its probability at that alternative.",
          "Type I error means rejecting a true null, the opposite of the situation described.",
          "Low power raises the chance of missing an effect; here the true contrast is explicitly nonzero."
        ]
      },
      {
        "prompt": "With alpha, target effect, variance and design otherwise fixed, what generally increases power for a two-sample mean test?",
        "options": [
          "Increase the number of independent observations.",
          "Lower alpha to less than 0.01.",
          "Repeat testing until p<0.05."
        ],
        "correct": 0,
        "feedback": [
          "With fixed variance and effect, more independent observations generally reduce the standard error and increase power.",
          "A stricter alpha makes rejection harder and generally reduces power, other things equal.",
          "Repeated testing without a prespecified rule inflates false-positive risk; it is not a valid power improvement."
        ]
      }
    ]
  },
  "e-1-choisir-test": {
    "fr": [
      {
        "prompt": "Vous comparez la pression artérielle moyenne (quantitative) entre trois groupes de traitement indépendants, avec des erreurs à peu près normales et une variance commune. Quel test choisir ?",
        "options": [
          "Une analyse de variance (ANOVA à un facteur)",
          "Trois tests t de Student, deux groupes à la fois",
          "Un test de Kruskal-Wallis sur les trois groupes"
        ],
        "correct": 0,
        "feedback": [
          "L'ANOVA à un facteur teste globalement l'égalité des trois moyennes sous les hypothèses indiquées.",
          "Trois tests non ajustés multiplient les occasions de faux positifs et ne remplacent pas le test global.",
          "Kruskal-Wallis compare les rangs et n'est pas en général un test d'égalité des moyennes arithmétiques."
        ]
      },
      {
        "prompt": "Deux petits groupes indépendants, distributions asymétriques. Si l'hypothèse visée est l'identité des distributions et que les observations sont échangeables sous H₀, quel test de rangs choisir ?",
        "options": [
          "Utiliser un test t de Student, réputé robuste aux écarts",
          "Utiliser le test de Mann-Whitney (non paramétrique)",
          "Utiliser le test de Wilcoxon des rangs signés (apparié)"
        ],
        "correct": 1,
        "feedback": [
          "La robustesse d'un test t n'est pas garantie avec de petits groupes asymétriques ; l'hypothèse ici vise les distributions.",
          "Mann-Whitney utilise les rangs de deux groupes indépendants ; sous l'échangeabilité indiquée, l'identité des distributions est une hypothèse nulle valide.",
          "Les rangs signés de Wilcoxon portent sur des différences appariées, alors que les groupes sont indépendants."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Compare mean blood pressure across three independent treatment groups with approximately normal errors and a common variance. Which global test addresses this question?",
        "options": [
          "One-way ANOVA.",
          "Three unadjusted pairwise t-tests.",
          "Kruskal–Wallis as a test of equal arithmetic means."
        ],
        "correct": 0,
        "feedback": [
          "One-way ANOVA globally tests equality of the three means under the stated assumptions.",
          "Three unadjusted tests create multiple opportunities for false positives and do not replace the global test.",
          "Kruskal–Wallis compares ranks and is not generally a test of equal arithmetic means."
        ]
      },
      {
        "prompt": "Two independent small groups have skewed quantitative outcomes. If the intended null is identical distributions and observations are exchangeable under that null, which rank test is appropriate?",
        "options": [
          "The pooled t-test regardless of its assumptions.",
          "Mann–Whitney.",
          "The paired Wilcoxon signed-rank test."
        ],
        "correct": 1,
        "feedback": [
          "Robustness of a t-test is not guaranteed in small skewed groups; the stated null concerns distributions.",
          "Mann–Whitney uses ranks from two independent groups; under the stated exchangeability, identical distributions form a valid null.",
          "Wilcoxon signed ranks operate on paired differences, whereas these groups are independent."
        ]
      }
    ]
  },
  "e-2-nature-information": {
    "fr": [
      {
        "prompt": "On code le groupe sanguin en 1 (O), 2 (A), 3 (B), 4 (AB). Peut-on calculer une « moyenne » de groupe sanguin ?",
        "options": [
          "Non : ces codes ne sont que des étiquettes qualitatives",
          "Oui, ce sont désormais de vrais nombres que l'on peut moyenner",
          "Oui, à condition de traiter les codes comme un rang ordinal"
        ],
        "correct": 0,
        "feedback": [
          "Les codes des groupes sanguins sont des étiquettes nominales : leur moyenne dépend d'une numérotation arbitraire.",
          "Attribuer des chiffres ne crée ni distance quantitative ni unité de mesure entre catégories.",
          "Les groupes O, A, B et AB n'ont pas d'ordre naturel ; un classement imposé serait arbitraire."
        ]
      },
      {
        "prompt": "Un expérimentateur fixe lui-même les doses testées (10, 20, 40 mg) et mesure la réponse. Pour estimer une courbe dose-réponse selon la dose numérique, il utilise :",
        "options": [
          "Une corrélation, car les deux variables fluctuent au hasard",
          "Une régression, car on modélise la réponse en fonction de la dose numérique",
          "Une ANOVA, car les trois doses définissent des groupes distincts"
        ],
        "correct": 1,
        "feedback": [
          "Une corrélation seule résume une association, sans définir une fonction de réponse conditionnelle à la dose.",
          "La régression exprime la réponse en fonction de la dose numérique ; la forme de la courbe reste à justifier.",
          "Une ANOVA catégorielle compare les doses étudiées sans modéliser directement la forme continue de la relation."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Blood groups are coded 1 (O), 2 (A), 3 (B), 4 (AB). Does their arithmetic mean have a meaningful blood-group interpretation?",
        "options": [
          "No: these numbers are nominal labels.",
          "Yes: the codes become quantitative measurements.",
          "Yes: treat the codes as ordinal ranks."
        ],
        "correct": 0,
        "feedback": [
          "Blood-group codes are nominal labels: their mean depends on arbitrary numbering.",
          "Assigning numbers creates neither quantitative distances nor measurement units between categories.",
          "O, A, B and AB have no natural ordering; imposing ranks would be arbitrary."
        ]
      },
      {
        "prompt": "An experiment assigns doses 10, 20 and 40 mg. To estimate a dose–response curve as a function of numeric dose, which approach directly addresses the question?",
        "options": [
          "Correlation alone.",
          "Regression modeling response conditional on dose.",
          "ANOVA treating dose only as unrelated categories, without a dose–response function."
        ],
        "correct": 1,
        "feedback": [
          "Correlation alone summarizes association without specifying response conditional on dose.",
          "Regression expresses response as a function of numeric dose; the functional form still requires justification.",
          "Categorical ANOVA compares the studied doses without directly modeling the continuous relationship."
        ]
      }
    ]
  },
  "e-3-normalite-henry": {
    "fr": [
      {
        "prompt": "Sur une droite de Henry, les points s'alignent bien sur la droite. Qu'en concluez-vous ?",
        "options": [
          "La distribution est compatible avec une loi normale",
          "La distribution est nettement asymétrique à droite",
          "Les queues de la distribution sont trop épaisses"
        ],
        "correct": 0,
        "feedback": [
          "Un alignement approximatif est compatible avec un modèle normal, sans en constituer une preuve.",
          "Une asymétrie prononcée se traduirait généralement par une courbure systématique, non par cet alignement.",
          "Des queues épaisses peuvent dévier aux extrémités ; l'alignement ne les établit pas."
        ]
      },
      {
        "prompt": "Vos données donnent une droite de Henry nettement incurvée (en forme de S ou d'arc). Le réflexe pratique le plus prudent est :",
        "options": [
          "Appliquer le test t sans correction, on le dit robuste",
          "Examiner le modèle et l'estimand ; envisager une transformation justifiée ou une méthode alternative",
          "Augmenter l'effectif de l'échantillon pour rétablir la normalité"
        ],
        "correct": 1,
        "feedback": [
          "La robustesse dépend du plan, des tailles, de l'asymétrie et de l'estimand ; elle ne doit pas être supposée.",
          "Examiner les résidus pertinents, les valeurs extrêmes et l'estimand permet de choisir une transformation ou une méthode justifiée.",
          "Un effectif accru peut améliorer l'approximation de la distribution d'une moyenne, mais ne normalise pas les observations individuelles."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Points approximately follow a straight line in a normal Q–Q plot. What can be concluded?",
        "options": [
          "The observations are compatible with a normal model.",
          "The distribution is clearly right-skewed.",
          "The tails are necessarily too heavy."
        ],
        "correct": 0,
        "feedback": [
          "Approximate linear alignment is compatible with a normal model but does not prove normality.",
          "Strong skewness would generally produce systematic curvature rather than this alignment.",
          "Heavy tails may cause deviations at the ends; alignment does not establish them."
        ]
      },
      {
        "prompt": "A normal Q–Q plot shows substantial curvature. What is an appropriate next step?",
        "options": [
          "Apply the t-test without considering the design or assumptions.",
          "Assess the model and estimand; consider a justified transformation or alternative method.",
          "Increase sample size to make the individual observations normally distributed."
        ],
        "correct": 1,
        "feedback": [
          "Robustness depends on design, sample sizes, skewness and estimand; it cannot simply be assumed.",
          "Inspect relevant residuals, extreme observations and the estimand before choosing a justified transformation or alternative method.",
          "Larger samples may improve the approximation for a mean's sampling distribution but do not normalize individual observations."
        ]
      }
    ]
  },
  "e-4-alpha-beta-puissance": {
    "fr": [
      {
        "prompt": "Le risque β (deuxième espèce) dépend de plusieurs facteurs. Lequel N'influence PAS β ?",
        "options": [
          "La taille de l'effet réel que l'on cherche à détecter",
          "L'effectif total de l'échantillon inclus dans l'étude",
          "La taille de la population, sous échantillonnage indépendant d'une population effectivement grande (correction de population finie négligeable)"
        ],
        "correct": 2,
        "feedback": [
          "À plan fixé, un effet plus éloigné de H0 est généralement plus facile à détecter ; il modifie donc β.",
          "L'effectif affecte la précision et la capacité à détecter l'effet cible, donc β.",
          "Lorsque la correction de population finie est négligeable, la taille totale de la population n'entre pas dans le calcul usuel."
        ]
      },
      {
        "prompt": "Un essai ne trouve pas de différence significative (p > 0,05) entre deux traitements, mais n'incluait que 12 patients. La conclusion correcte est :",
        "options": [
          "Les deux traitements sont équivalents, la preuve est faite",
          "Le test ne rejette pas H₀ ; des différences importantes peuvent rester compatibles avec les données",
          "Il faut relancer le test avec α = 0,10 pour atteindre le seuil"
        ],
        "correct": 1,
        "feedback": [
          "Une preuve d'équivalence exige une marge préspécifiée et une analyse appropriée, pas un test de supériorité non significatif.",
          "Avec seulement douze patients, la précision peut être faible ; examiner les intervalles et les effets compatibles.",
          "Changer alpha après avoir vu les résultats compromet le contrôle annoncé du risque de première espèce."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Under independent sampling from an effectively large population with fixed design and model, which factor does not ordinarily enter the power calculation?",
        "options": [
          "The true effect targeted by the study.",
          "The number of observations included.",
          "The population size when finite-population sampling effects are negligible."
        ],
        "correct": 2,
        "feedback": [
          "At fixed design, an effect farther from H0 is generally easier to detect, so it changes beta.",
          "Sample size affects precision and the ability to detect the target effect, hence beta.",
          "When finite-population correction is negligible, total population size does not ordinarily enter the calculation."
        ]
      },
      {
        "prompt": "A superiority trial with only 12 patients reports p > 0.05. What follows?",
        "options": [
          "The treatments are proven equivalent.",
          "The test did not reject; meaningful differences may remain compatible with the data.",
          "Repeat the test at alpha=0.10 to obtain significance."
        ],
        "correct": 1,
        "feedback": [
          "Evidence of equivalence requires a prespecified margin and an appropriate analysis, not a nonsignificant superiority test.",
          "With only twelve patients precision may be poor; examine intervals and compatible effects.",
          "Changing alpha after seeing results compromises the stated control of Type I error."
        ]
      }
    ]
  },
  "a-1-ecart-reduit": {
    "fr": [
      {
        "prompt": "Pour une proportion vraie p et un échantillon de taille n, l'écart-type de la fréquence observée f vaut :",
        "options": [
          "√(p(1−p)/n)",
          "p(1−p)/n",
          "√(p(1−p))"
        ],
        "correct": 0,
        "feedback": [
          "Pour des Bernoulli indépendantes, la variance de la moyenne est p(1−p)/n ; prendre sa racine donne l'écart-type.",
          "Cette expression est la variance de f, non son écart-type.",
          "Cette expression est l'écart-type d'une seule observation binaire ; la moyenne de n observations réduit cet écart-type d'un facteur √n."
        ]
      },
      {
        "prompt": "On calcule un écart-réduit z = 2,6. Au repère habituel de 1,96, on retient l'idée que :",
        "options": [
          "l'écart reste compatible avec une simple fluctuation d'échantillonnage",
          "l'écart est trop grand pour une simple fluctuation d'échantillonnage",
          "l'écart traduit une erreur de mesure plutôt qu'un effet du hasard"
        ],
        "correct": 1,
        "feedback": [
          "Sous H0 et l'approximation normale, |z|=2,6 dépasse 1,96 : on rejette au seuil bilatéral de 5 %.",
          "Sous les hypothèses du test, p ≈ 0,0093 : un tel écart est inhabituel sous H0, sans être impossible.",
          "Le test ne distingue pas erreur de mesure, biais et véritable écart de proportion ; des contrôles supplémentaires sont nécessaires."
        ]
      },
      {
        "prompt": "Si l'on multiplie la taille de l'échantillon par 4, l'écart-type de f est :",
        "options": [
          "multiplié par 2",
          "inchangé",
          "divisé par 2"
        ],
        "correct": 2,
        "feedback": [
          "À p fixé, l'écart-type diminue lorsque n augmente ; quadrupler n ne le double pas.",
          "L'écart-type dépend de 1/√n ; il ne reste pas constant lorsque n change.",
          "√(4n)=2√n : l'écart-type est divisé par deux sous échantillonnage indépendant."
        ]
      }
    ],
    "en": [
      {
        "prompt": "For a true proportion p and sample size n, the standard deviation of the observed proportion f is:",
        "options": [
          "√(p(1−p)/n)",
          "p(1−p)/n",
          "√(p(1−p))"
        ],
        "correct": 0,
        "feedback": [
          "For independent Bernoulli observations, the variance of their mean is p(1−p)/n; its square root is the standard deviation.",
          "This expression is the variance of f, not its standard deviation.",
          "This is the standard deviation of one binary observation; averaging n independent observations reduces it by √n."
        ]
      },
      {
        "prompt": "A z-score of 2.6 is obtained. Using the usual cutoff of 1.96, the conclusion is:",
        "options": [
          "the difference remains compatible with ordinary sampling variation",
          "the difference is unusually large for ordinary sampling variation",
          "the difference reflects measurement error rather than chance"
        ],
        "correct": 1,
        "feedback": [
          "Under H0 and the normal approximation, |z|=2.6 exceeds 1.96, so the two-sided 5% test rejects.",
          "Under the test assumptions, p ≈ 0.0093: this difference is unusual under H0, but not impossible.",
          "The test cannot distinguish measurement error, bias or a true proportion difference; further checks are needed."
        ]
      },
      {
        "prompt": "If the sample size is multiplied by four, the standard deviation of f is:",
        "options": [
          "doubled",
          "unchanged",
          "halved"
        ],
        "correct": 2,
        "feedback": [
          "At fixed p, the standard deviation decreases as n increases; quadrupling n does not double it.",
          "The standard deviation scales as 1/√n; it does not remain constant when n changes.",
          "√(4n)=2√n: the standard deviation halves under independent sampling."
        ]
      }
    ]
  },
  "a-4-comparaison-deux-pourcentages": {
    "fr": [
      {
        "prompt": "Sous H0 (les deux groupes ont la même proportion), quelle valeur utilise-t-on pour calculer l'écart-type de la différence ?",
        "options": [
          "le pourcentage commun, obtenu en regroupant les deux groupes",
          "le plus élevé des deux pourcentages observés dans les deux groupes",
          "chaque proportion de groupe prise séparément, sans les fusionner"
        ],
        "correct": 0,
        "feedback": [
          "Sous H0, les deux proportions sont égales : la proportion regroupée pondérée par les effectifs estime cette valeur commune pour le test z.",
          "Retenir le maximum ne correspond pas à l'estimation de la proportion commune sous H0 et peut modifier artificiellement l'erreur-standard.",
          "Les proportions séparées interviennent notamment dans l'intervalle de Wald non groupé de la différence, pas dans ce test z groupé sous H0."
        ]
      },
      {
        "prompt": "Deux groupes de tailles n1 et n2. L'erreur-standard de la différence fait intervenir le terme :",
        "options": [
          "1/n1 − 1/n2",
          "1/n1 + 1/n2",
          "n1 + n2"
        ],
        "correct": 1,
        "feedback": [
          "Pour deux groupes indépendants, Var(f1−f2)=Var(f1)+Var(f2) : les contributions s'ajoutent.",
          "Sous H0, la variance vaut p(1−p)(1/n1+1/n2), puis on prend sa racine.",
          "Additionner les tailles plutôt que leurs inverses ne représente pas la variance de deux moyennes indépendantes."
        ]
      },
      {
        "prompt": "On compare 30 % (traité) à 18 % (placebo) et l'on trouve z = 2,8. On conclut :",
        "options": [
          "la différence observée est compatible avec le seul hasard",
          "la différence entre les deux groupes est significative",
          "la vraie différence entre groupes vaut exactement 12 points"
        ],
        "correct": 1,
        "feedback": [
          "Avec |z|=2,8, la p-valeur bilatérale normale est d'environ 0,0051 : le test rejette H0 à 5 % sous ses hypothèses.",
          "La différence est statistiquement significative à 5 % sous les hypothèses du test ; cela ne suffit pas à établir son importance clinique.",
          "Douze points est l'estimation observée ; l'incertitude d'échantillonnage persiste et un intervalle de confiance est utile."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Under H0 (equal group proportions), which value is used to calculate the standard error of their difference?",
        "options": [
          "the pooled proportion obtained by combining both groups",
          "the larger observed proportion of the two groups",
          "the separate group proportions without pooling"
        ],
        "correct": 0,
        "feedback": [
          "Under H0, the proportions are equal: pooling the counts estimates the common proportion for the z-test.",
          "Selecting the larger proportion is not the common-proportion estimate under H0 and can distort the standard error.",
          "Separate proportions are used, for example, in the unpooled Wald confidence interval for the difference, not this pooled z-test under H0."
        ]
      },
      {
        "prompt": "For two groups of sizes n1 and n2, the standard error of the difference involves:",
        "options": [
          "1/n1 − 1/n2",
          "1/n1 + 1/n2",
          "n1 + n2"
        ],
        "correct": 1,
        "feedback": [
          "For independent groups, Var(f1−f2)=Var(f1)+Var(f2): the contributions add.",
          "Under H0, the variance is p(1−p)(1/n1+1/n2); take its square root.",
          "Adding sample sizes instead of their reciprocals does not represent the variance of two independent means."
        ]
      },
      {
        "prompt": "We compare 30% (treatment) with 18% (placebo) and obtain z = 2.8. For a two-sided test at 5%, conclude:",
        "options": [
          "the observed difference is compatible with ordinary sampling variability under H0",
          "the difference between the groups is statistically significant",
          "the true difference between the groups is exactly 12 percentage points"
        ],
        "correct": 1,
        "feedback": [
          "With |z|=2.8 the two-sided normal p-value is about 0.0051: the test rejects H0 at 5% under its assumptions.",
          "The difference is statistically significant at 5% under the test assumptions; this alone does not establish clinical importance.",
          "Twelve percentage points is the observed estimate; sampling uncertainty remains, so a confidence interval is useful."
        ]
      }
    ]
  },
  "a-3-intervalle-confiance-pourcentage": {
    "fr": [
      {
        "prompt": "L'intervalle de confiance à 95 % d'un pourcentage f observé sur n sujets est environ :",
        "options": [
          "f ± 1,96 × √(f(1−f)/n)",
          "f ± 1,96 × f(1−f)/n",
          "f ± 1,96 × √(f(1−f))"
        ],
        "correct": 0,
        "feedback": [
          "C'est l'intervalle de Wald : l'erreur standard est la racine de f(1−f)/n. Pour de petits effectifs ou une proportion extrême, préférer Wilson.",
          "Cette formule utilise la variance au lieu de son écart-type et sous-estime généralement l'incertitude.",
          "Sans division par n, la précision ne s'améliore pas avec l'effectif, contrairement à l'erreur standard."
        ]
      },
      {
        "prompt": "Un IC à 95 % de [11 % ; 19 %] signifie que :",
        "options": [
          "la vraie proportion a exactement 95 % de chances d'être entre 11 % et 19 %",
          "il y a 95 % de chances que le prochain patient soit dans cet intervalle",
          "la méthode produit des intervalles contenant la vraie proportion dans environ 95 % des études répétées, sous ses hypothèses"
        ],
        "correct": 2,
        "feedback": [
          "En fréquentiste, le paramètre est fixe : le niveau de confiance décrit la procédure, pas une probabilité conditionnelle pour cet intervalle observé.",
          "Cet intervalle estime une proportion de population, non la valeur ou le statut du prochain patient.",
          "La couverture concerne les répétitions de la procédure sous ses hypothèses ; l'intervalle de Wald peut avoir une couverture réelle inférieure à 95 %."
        ]
      },
      {
        "prompt": "Pour diviser par deux la largeur d'un intervalle de confiance, il faut environ :",
        "options": [
          "multiplier le nombre de sujets par 4",
          "multiplier le nombre de sujets par 2",
          "diviser le nombre de sujets par 2"
        ],
        "correct": 0,
        "feedback": [
          "À proportion comparable, la largeur varie comme 1/√n : quadrupler n la divise approximativement par deux.",
          "Doubler n multiplie la largeur par 1/√2, soit environ 0,71 et non 0,5.",
          "Réduire n de moitié augmente la largeur d'un facteur √2, à proportion comparable."
        ]
      }
    ],
    "en": [
      {
        "prompt": "The approximate 95% confidence interval for a proportion f observed in n subjects is:",
        "options": [
          "f ± 1.96 × √(f(1−f)/n)",
          "f ± 1.96 × f(1−f)/n",
          "f ± 1.96 × √(f(1−f))"
        ],
        "correct": 0,
        "feedback": [
          "This is the Wald interval: the standard error is the square root of f(1−f)/n. Prefer Wilson for small samples or extreme proportions.",
          "This uses the variance instead of its square root and generally understates uncertainty.",
          "Without division by n, precision does not improve with sample size, unlike the standard error."
        ]
      },
      {
        "prompt": "A 95% confidence interval of [11%; 19%] means that:",
        "options": [
          "the true proportion has exactly a 95% probability of lying between 11% and 19%",
          "there is a 95% probability that the next patient lies within this interval",
          "the procedure produces intervals containing the true proportion in approximately 95% of repeated studies, under its assumptions"
        ],
        "correct": 2,
        "feedback": [
          "In frequentist inference the parameter is fixed: confidence describes the procedure, not a conditional probability for this observed interval.",
          "This interval estimates a population proportion, not the next patient's value or status.",
          "Coverage refers to repeated use of the procedure under its assumptions; actual Wald coverage can fall below 95%."
        ]
      },
      {
        "prompt": "To halve the width of a confidence interval, approximately:",
        "options": [
          "multiply the sample size by four",
          "multiply the sample size by two",
          "halve the sample size"
        ],
        "correct": 0,
        "feedback": [
          "At a comparable proportion, width scales as 1/√n: quadrupling n approximately halves it.",
          "Doubling n multiplies width by 1/√2, approximately 0.71 rather than 0.5.",
          "Halving n increases width by a factor of √2 at a comparable proportion."
        ]
      }
    ]
  },
  "a-5-test-chi2": {
    "fr": [
      {
        "prompt": "La statistique du χ² d'ajustement se calcule par :",
        "options": [
          "la somme des (observé − calculé)² divisée par le calculé, sur toutes les catégories",
          "la somme des (observé − calculé) divisée par le calculé, sur toutes les catégories",
          "la somme des (observé − calculé)² divisée par l'observé, sur toutes les catégories"
        ],
        "correct": 0,
        "feedback": [
          "Chaque écart est mis au carré puis rapporté à l’effectif attendu sous H0 : c’est la statistique de Pearson. L’approximation par le χ² exige notamment des effectifs attendus suffisants.",
          "Sans carré, les contributions positives et négatives peuvent se compenser. Cette somme ne mesure pas l’écart global au modèle.",
          "Le dénominateur est l’effectif attendu sous H0, pas l’observé. Diviser par l’observé modifie la statistique et pose problème en cas de zéro."
        ]
      },
      {
        "prompt": "Pour un ajustement à k catégories dont les proportions théoriques sont fixées d'avance, le nombre de degrés de liberté est :",
        "options": [
          "k",
          "k − 1",
          "k + 1"
        ],
        "correct": 1,
        "feedback": [
          "Le total des effectifs impose une contrainte : les k écarts ne peuvent pas varier librement.",
          "Avec des proportions théoriques fixées, le total impose une contrainte ; il reste k − 1 degrés de liberté. Des paramètres estimés peuvent en retirer davantage.",
          "Le total fixe réduit les degrés de liberté au lieu d’en ajouter."
        ]
      },
      {
        "prompt": "Le χ² calculé est plus petit que la valeur seuil de la table. On conclut :",
        "options": [
          "les effectifs observés s'écartent significativement de la théorie",
          "la répartition observée est compatible avec la répartition théorique",
          "la répartition observée reproduit exactement la répartition théorique"
        ],
        "correct": 1,
        "feedback": [
          "Le rejet se situe dans la queue supérieure : une statistique inférieure au seuil ne permet pas de rejeter H0 au niveau choisi.",
          "Les données ne fournissent pas suffisamment d’éléments pour rejeter la répartition théorique au seuil choisi. Compatibilité ne signifie pas égalité démontrée.",
          "Un test non significatif ne démontre ni l’égalité exacte ni l’absence d’un écart pertinent ; la puissance peut être insuffisante."
        ]
      }
    ],
    "en": [
      {
        "prompt": "The chi-square goodness-of-fit statistic is:",
        "options": [
          "the sum of squared (observed − expected) differences divided by expected counts, across categories",
          "the sum of (observed − expected) differences divided by expected counts, across categories",
          "the sum of squared (observed − expected) differences divided by observed counts, across categories"
        ],
        "correct": 0,
        "feedback": [
          "Square each discrepancy and divide by the count expected under H0: this is Pearson’s statistic. Its chi-square approximation requires, among other conditions, adequate expected counts.",
          "Without squaring, positive and negative contributions can cancel. This sum does not measure overall departure from the model.",
          "The denominator is the count expected under H0, not the observed count. Using observed counts changes the statistic and creates a problem when a count is zero."
        ]
      },
      {
        "prompt": "For k categories with theoretical probabilities specified in advance, the degrees of freedom are:",
        "options": [
          "k",
          "k − 1",
          "k + 1"
        ],
        "correct": 1,
        "feedback": [
          "The fixed total imposes a constraint: the k discrepancies cannot vary freely.",
          "With theoretical probabilities fixed in advance, the total imposes one constraint, leaving k − 1 degrees of freedom. Estimated parameters can reduce this further.",
          "The fixed total removes a degree of freedom rather than adding one."
        ]
      },
      {
        "prompt": "The calculated chi-square is below the critical value. Conclude:",
        "options": [
          "the observed counts differ significantly from the theoretical distribution",
          "the observed distribution is compatible with the theoretical distribution",
          "the observed distribution exactly reproduces the theoretical distribution"
        ],
        "correct": 1,
        "feedback": [
          "Rejection is in the upper tail: a statistic below the critical value does not justify rejecting H0 at the chosen level.",
          "The data provide insufficient evidence to reject the theoretical distribution at the chosen level. Compatibility is not demonstrated equality.",
          "A non-significant test proves neither exact equality nor absence of a meaningful difference; power may be insufficient."
        ]
      }
    ]
  },
  "a-6-chi2-independance": {
    "fr": [
      {
        "prompt": "Dans un tableau de contingence, l'effectif attendu d'une case sous l'hypothèse d'indépendance vaut :",
        "options": [
          "(total de sa ligne × total de sa colonne) / effectif total",
          "(total de sa ligne + total de sa colonne) / effectif total",
          "l'effectif total réparti également sur le nombre de cases"
        ],
        "correct": 0,
        "feedback": [
          "Sous H0, les probabilités marginales se multiplient. En multipliant leur produit par le total, on obtient (total ligne × total colonne)/N.",
          "L’addition des marges ne représente pas une probabilité conjointe sous indépendance et ne conserve pas correctement les totaux.",
          "Une répartition uniforme suppose des marges uniformes. Le modèle d’indépendance doit respecter les marges observées, même lorsqu’elles sont inégales."
        ]
      },
      {
        "prompt": "Pour un tableau à l lignes et c colonnes, le nombre de degrés de liberté est :",
        "options": [
          "l × c",
          "(l − 1)(c − 1)",
          "l + c − 1"
        ],
        "correct": 1,
        "feedback": [
          "Le nombre de cases surestime les degrés de liberté : les marges imposent des contraintes.",
          "Une fois les marges fixées, seules (l − 1)(c − 1) cases peuvent varier librement.",
          "Les l + c − 1 contraintes indépendantes sont à retrancher de l × c ; elles ne sont pas les degrés de liberté."
        ]
      },
      {
        "prompt": "Un χ² d'indépendance significatif signifie que :",
        "options": [
          "les deux caractères varient de manière indépendante",
          "les deux caractères sont liés (non indépendants)",
          "l'un des caractères est la cause directe de l'autre"
        ],
        "correct": 1,
        "feedback": [
          "Un résultat significatif apporte des éléments contre l’hypothèse d’indépendance, et non en sa faveur.",
          "Le rejet de H0 indique une association statistique, sous les hypothèses du test. Il faut ensuite étudier son ampleur et les cellules contributrices.",
          "Une association ne démontre pas une causalité : confusion, sélection et causalité inverse restent possibles."
        ]
      }
    ],
    "en": [
      {
        "prompt": "In a contingency table, the expected count under independence is:",
        "options": [
          "(row total × column total) / grand total",
          "(row total + column total) / grand total",
          "the grand total divided equally among all cells"
        ],
        "correct": 0,
        "feedback": [
          "Under H0, marginal probabilities multiply. Multiplying their product by the total gives (row total × column total)/N.",
          "Adding the margins does not represent a joint probability under independence and does not preserve the totals correctly.",
          "Uniform allocation assumes uniform margins. The independence model must respect the observed margins even when they are unequal."
        ]
      },
      {
        "prompt": "For a table with l rows and c columns, the degrees of freedom are:",
        "options": [
          "l × c",
          "(l − 1)(c − 1)",
          "l + c − 1"
        ],
        "correct": 1,
        "feedback": [
          "The number of cells overstates the degrees of freedom: margins impose constraints.",
          "Once margins are fixed, only (l − 1)(c − 1) cells can vary freely.",
          "The l + c − 1 independent constraints must be subtracted from l × c; they are not the degrees of freedom."
        ]
      },
      {
        "prompt": "A significant chi-square test of independence provides evidence that:",
        "options": [
          "the two variables are independent",
          "the two variables are associated (not independent)",
          "one variable directly causes the other"
        ],
        "correct": 1,
        "feedback": [
          "A significant result provides evidence against independence, not in its favour.",
          "Rejecting H0 indicates statistical association under the test assumptions. Next examine the magnitude and contributing cells.",
          "Association does not demonstrate causation: confounding, selection and reverse causation remain possible."
        ]
      }
    ]
  },
  "a-7-tableau-2x2": {
    "fr": [
      {
        "prompt": "Le χ² d'un tableau 2 × 2 possède combien de degrés de liberté ?",
        "options": [
          "1",
          "2",
          "4"
        ],
        "correct": 0,
        "feedback": [
          "La formule (2 − 1)(2 − 1) donne 1 : une fois les marges fixées, une seule case est libre.",
          "Deux lignes ou deux colonnes ne donnent pas deux degrés de liberté : les marges contraignent les effectifs.",
          "Les quatre cases ne sont pas indépendantes lorsque les marges sont fixées."
        ]
      },
      {
        "prompt": "Quel lien existe entre l'écart-réduit z de deux pourcentages (A-4) et le χ² du tableau 2 × 2 correspondant ?",
        "options": [
          "χ² = z²",
          "χ² = 2z",
          "χ² = √z"
        ],
        "correct": 0,
        "feedback": [
          "Pour le test z à variance groupée et le χ² de Pearson non corrigé, χ² = z². Les p bilatérales coïncident sous leurs approximations.",
          "Le χ² est non négatif et dépend du carré de z, pas de son double. Un z négatif ne peut pas donner un χ² négatif.",
          "La relation inverse est |z| = √χ², pas χ² = √z. Elle ne s’applique pas au χ² corrigé de Yates."
        ]
      },
      {
        "prompt": "La correction de continuité (Yates) sur un tableau 2 × 2 a pour effet de :",
        "options": [
          "augmenter le χ² et faciliter le rejet de H0",
          "diminuer le χ² et rendre le test plus prudent",
          "changer le nombre de degrés de liberté"
        ],
        "correct": 1,
        "feedback": [
          "La correction réduit l’écart absolu utilisé dans la statistique (sans le rendre négatif) ; elle ne facilite pas le rejet.",
          "La correction de continuité réduit ou laisse inchangée la statistique de Pearson et augmente ou conserve la p-value. Elle peut être conservatrice.",
          "La correction modifie la statistique, pas les contraintes du tableau : le nombre de degrés de liberté reste 1."
        ]
      }
    ],
    "en": [
      {
        "prompt": "How many degrees of freedom does a chi-square test for a 2 × 2 table have?",
        "options": [
          "1",
          "2",
          "4"
        ],
        "correct": 0,
        "feedback": [
          "The formula (2 − 1)(2 − 1) gives 1: once margins are fixed, only one cell is free.",
          "Two rows or columns do not give two degrees of freedom: the margins constrain the counts.",
          "The four cells cannot vary independently when margins are fixed."
        ]
      },
      {
        "prompt": "What is the relationship between the pooled z statistic for two proportions (A-4) and the corresponding uncorrected Pearson chi-square?",
        "options": [
          "χ² = z²",
          "χ² = 2z",
          "χ² = √z"
        ],
        "correct": 0,
        "feedback": [
          "For the pooled-variance z test and uncorrected Pearson chi-square, χ² = z². Their two-sided p-values coincide under the corresponding approximations.",
          "Chi-square is non-negative and depends on the square of z, not twice z. A negative z cannot yield a negative chi-square.",
          "The inverse relationship is |z| = √χ², not χ² = √z. It does not apply to Yates-corrected chi-square."
        ]
      },
      {
        "prompt": "Yates's continuity correction for a 2 × 2 table has the effect of:",
        "options": [
          "increasing chi-square and making rejection easier",
          "reducing (or leaving unchanged) chi-square and making the test more conservative",
          "changing the degrees of freedom"
        ],
        "correct": 1,
        "feedback": [
          "The correction reduces the absolute discrepancy used in the statistic (without making it negative); it does not make rejection easier.",
          "Continuity correction reduces or leaves Pearson’s statistic unchanged and increases or preserves the p-value. It can be conservative.",
          "The correction changes the statistic, not the table constraints: the degrees of freedom remain 1."
        ]
      }
    ]
  },
  "a-8-test-exact-fisher": {
    "fr": [
      {
        "prompt": "Quand préfère-t-on le test exact de Fisher au χ² sur un tableau 2 × 2 ?",
        "options": [
          "quand un ou plusieurs effectifs attendus sont inférieurs à 5",
          "quand un ou plusieurs effectifs observés sont inférieurs à 5",
          "quand tous les effectifs attendus dépassent largement la valeur 5"
        ],
        "correct": 0,
        "feedback": [
          "Des effectifs attendus faibles peuvent rendre l’approximation du χ² peu fiable ; Fisher conditionne sur les marges. Le seuil 5 est une règle pratique, pas une frontière universelle.",
          "L’adéquation de l’approximation dépend des effectifs attendus sous H0, pas uniquement des effectifs observés.",
          "Avec des effectifs attendus élevés, Pearson est généralement une approximation raisonnable. Fisher reste possible, mais les faibles attendus motivent surtout son choix."
        ]
      },
      {
        "prompt": "Sur quoi repose le calcul du test exact de Fisher ?",
        "options": [
          "sur l'approximation de la loi du χ² par une loi normale centrée réduite",
          "sur la probabilité exacte de chaque tableau possible, à marges fixées",
          "sur la loi binomiale appliquée séparément à chaque case du tableau"
        ],
        "correct": 1,
        "feedback": [
          "Fisher utilise une distribution conditionnelle exacte, pas une approximation normale ou du χ².",
          "À marges fixées, l’effectif d’une case suit sous H0 une loi hypergéométrique ; chaque tableau compatible reçoit sa probabilité exacte.",
          "Les quatre cases ne sont pas indépendantes à marges fixées. On ne peut pas multiplier quatre probabilités binomiales séparées."
        ]
      },
      {
        "prompt": "Pour obtenir le degré de signification, le test de Fisher additionne :",
        "options": [
          "la seule probabilité du tableau observé, sans les tableaux plus extrêmes",
          "la probabilité du tableau observé et des tableaux au moins aussi extrêmes",
          "la probabilité de tous les tableaux possibles compatibles avec les marges"
        ],
        "correct": 1,
        "feedback": [
          "La probabilité du seul tableau observé n’est généralement pas une p-value : il faut inclure les tableaux au moins aussi extrêmes.",
          "On additionne les probabilités des tableaux au moins aussi extrêmes selon l’alternative et la convention choisies. Les définitions bilatérales peuvent différer.",
          "La somme sur tous les tableaux compatibles vaut 1. La p-value ne retient que ceux répondant au critère d’extrémité."
        ]
      }
    ],
    "en": [
      {
        "prompt": "When is Fisher's exact test often preferable to the chi-square test for a 2 × 2 table?",
        "options": [
          "when one or more expected counts are below 5",
          "when one or more observed counts are below 5 regardless of expected counts",
          "when all expected counts are comfortably above 5"
        ],
        "correct": 0,
        "feedback": [
          "Small expected counts can make the chi-square approximation unreliable; Fisher conditions on the margins. Five is a practical guideline, not a universal boundary.",
          "The adequacy of the approximation depends on counts expected under H0, not just observed counts.",
          "With large expected counts, Pearson is generally a reasonable approximation. Fisher remains possible, but small expected counts particularly motivate its use."
        ]
      },
      {
        "prompt": "What is the basis of Fisher's exact test?",
        "options": [
          "a normal approximation to the chi-square distribution",
          "the exact probability of each possible table conditional on its margins",
          "a separate binomial distribution for each cell"
        ],
        "correct": 1,
        "feedback": [
          "Fisher uses an exact conditional distribution, not a normal or chi-square approximation.",
          "With margins fixed, one cell count follows a hypergeometric distribution under H0; each compatible table receives its exact probability.",
          "The four cells are not independent when margins are fixed. Four separate binomial probabilities cannot be multiplied."
        ]
      },
      {
        "prompt": "To obtain the p-value, Fisher's exact test sums:",
        "options": [
          "only the probability of the observed table",
          "the probability of the observed table and tables at least as extreme according to the chosen alternative and convention",
          "the probability of every table compatible with the margins"
        ],
        "correct": 1,
        "feedback": [
          "The probability of the observed table alone is generally not a p-value: tables at least as extreme must also be included.",
          "Sum probabilities of tables at least as extreme according to the alternative and chosen convention. Two-sided definitions can differ.",
          "Summing all compatible tables gives 1. A p-value includes only tables meeting the extremeness criterion."
        ]
      }
    ]
  },
  "a-2-principe-des-tests": {
    "fr": [
      {
        "prompt": "Que suppose exactement l'hypothèse nulle H0 quand on compare un pourcentage observé à une valeur théorique p0 ?",
        "options": [
          "que la vraie proportion vaut p0, l'écart observé n'étant qu'une fluctuation",
          "que la vraie proportion diffère de p0, l'écart traduisant un effet réel",
          "que la fréquence observée est strictement égale à la valeur théorique p0"
        ],
        "correct": 0,
        "feedback": [
          "Sous H0, la proportion de population est fixée à p0. La fréquence mesurée peut différer par fluctuation d’échantillonnage, sous le modèle du test.",
          "Une différence de la vraie proportion par rapport à p0 définit ici l’hypothèse alternative, pas H0.",
          "H0 porte sur la proportion de population, non sur la fréquence de l’échantillon. Même si H0 est vraie, la fréquence observée varie."
        ]
      },
      {
        "prompt": "Le degré de signification p d'un test représente :",
        "options": [
          "la probabilité que l'hypothèse nulle H0 soit vraie au vu des données",
          "la probabilité d'observer un écart au moins aussi grand si H0 est vraie",
          "la probabilité d'obtenir exactement l'écart observé si H0 est vraie"
        ],
        "correct": 1,
        "feedback": [
          "Cette probabilité conditionnelle inverse le raisonnement. La p-value ne fournit pas P(H0 | données).",
          "Sous H0 et les hypothèses du test, on calcule la probabilité d’un résultat au moins aussi extrême selon la statistique et l’alternative choisies. Pour un test bilatéral normal, on compte les deux queues.",
          "La p-value inclut les résultats au moins aussi extrêmes, pas seulement le résultat observé. Pour une statistique continue, la probabilité d’une valeur exacte est nulle."
        ]
      },
      {
        "prompt": "On trouve z = 1,4, donc p ≈ 0,16, au seuil α = 5 %. La bonne conclusion est :",
        "options": [
          "on rejette H0 : l'écart est trop marqué pour une simple fluctuation",
          "on garde H0 : l'égalité à la valeur théorique est démontrée",
          "on ne rejette pas H0 : l'écart est compatible avec le hasard"
        ],
        "correct": 2,
        "feedback": [
          "p ≈ 0,16 dépasse 0,05 : le résultat ne franchit pas le seuil de rejet fixé avant l’analyse.",
          "Ne pas rejeter H0 ne prouve pas l’égalité. Un effet peut être réel mais mal estimé ; un intervalle de confiance renseigne sur la précision.",
          "Au seuil de 5 %, p ≈ 0,16 conduit à ne pas rejeter H0. Les données restent compatibles avec H0 sous le modèle ; cela ne prouve ni l’absence d’effet ni une cause."
        ]
      }
    ],
    "en": [
      {
        "prompt": "What does the null hypothesis H0 assume when comparing an observed proportion with a theoretical value p0?",
        "options": [
          "the true proportion equals p0; the observed difference is sampling variability",
          "the true proportion differs from p0; the difference reflects a real effect",
          "the observed proportion is exactly equal to p0"
        ],
        "correct": 0,
        "feedback": [
          "Under H0, the population proportion is fixed at p0. The sample proportion may differ because of sampling variability under the test model.",
          "A true population proportion different from p0 defines the alternative hypothesis here, not H0.",
          "H0 concerns the population proportion, not the sample proportion. Even when H0 is true, the observed proportion varies."
        ]
      },
      {
        "prompt": "The p-value of a test represents:",
        "options": [
          "the probability that H0 is true given the data",
          "the probability of observing a difference at least as extreme if H0 is true",
          "the probability of obtaining exactly the observed difference if H0 is true"
        ],
        "correct": 1,
        "feedback": [
          "This reverses the conditional probability. The p-value does not provide P(H0 | data).",
          "Under H0 and the test assumptions, calculate the probability of a result at least as extreme according to the test statistic and chosen alternative. A two-sided normal test includes both tails.",
          "The p-value includes results at least as extreme, not only the observed outcome. For a continuous statistic, the probability of an exact value is zero."
        ]
      },
      {
        "prompt": "We obtain z = 1.4 and p ≈ 0.16, with α = 5%. The correct conclusion is:",
        "options": [
          "reject H0: the difference is too large for ordinary sampling variability",
          "retain H0: equality with the theoretical value is established",
          "do not reject H0: the difference is compatible with sampling variability"
        ],
        "correct": 2,
        "feedback": [
          "p ≈ 0.16 exceeds 0.05, so the result does not cross the rejection threshold specified before analysis.",
          "Failure to reject H0 does not establish equality. An effect may be real but imprecisely estimated; a confidence interval conveys precision.",
          "At the 5% level, p ≈ 0.16 leads to failure to reject H0. The data remain compatible with H0 under the model; this establishes neither absence of an effect nor a cause."
        ]
      }
    ]
  },
  "b-1-loi-normale-moyenne": {
    "fr": [
      {
        "prompt": "La glycémie à jeun d'une population a un écart-type de 0,12 g/L. Quelle est l'erreur-standard de la moyenne pour un échantillon de 36 sujets ?",
        "options": [
          "0,02 g/L",
          "0,12 g/L",
          "0,72 g/L"
        ],
        "correct": 0,
        "feedback": [
          "Diviser 0,12 par √36 = 6 donne 0,02 g/L, sous échantillonnage indépendant.",
          "0,12 g/L décrit la dispersion individuelle, pas celle des moyennes répétées.",
          "Multiplier par √n inverse la relation : la moyenne devient plus précise quand n augmente."
        ]
      },
      {
        "prompt": "Que dit, en substance, le théorème central limite ?",
        "options": [
          "Si les individus suivent une loi normale, alors leur moyenne aussi ; sinon aucune des deux ne peut l'être.",
          "Pour des observations indépendantes de même loi, de variance finie non nulle, la moyenne standardisée tend vers une loi normale quand n augmente.",
          "Plus l'échantillon est grand, plus la distribution des individus eux-mêmes se rapproche d'une loi normale, quelle que soit sa forme de départ."
        ],
        "correct": 1,
        "feedback": [
          "La normalité individuelle suffit mais n'est pas nécessaire à la normalité asymptotique de la moyenne.",
          "Le théorème concerne la moyenne centrée et réduite sous ces hypothèses, sans seuil universel de taille.",
          "Augmenter n ne transforme pas la distribution de la population : c'est la distribution de la moyenne qui change."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Fasting glucose in a population has a standard deviation of 0.12 g/L. What is the standard error of the mean for a sample of 36 subjects?",
        "options": [
          "0.02 g/L",
          "0.12 g/L",
          "0.72 g/L"
        ],
        "correct": 0,
        "feedback": [
          "Divide 0.12 by √36 = 6 to obtain 0.02 g/L under independent sampling.",
          "0.12 g/L describes individual dispersion, not variation among repeated sample means.",
          "Multiplying by √n reverses the relationship: the mean becomes more precise as n increases."
        ]
      },
      {
        "prompt": "What does the central limit theorem state, in essence?",
        "options": [
          "If individual observations are normal, their mean is normal; otherwise neither can be normal.",
          "For independent identically distributed observations with finite nonzero variance, the standardized sample mean approaches a normal distribution as n increases.",
          "As the sample size increases, the distribution of individual observations itself becomes normal, whatever its original shape."
        ],
        "correct": 1,
        "feedback": [
          "Individual normality is sufficient but not necessary for asymptotic normality of the mean.",
          "The theorem concerns the centered and scaled mean under these assumptions, with no universal sample-size threshold.",
          "Increasing n does not transform the population distribution; it changes the sampling distribution of the mean."
        ]
      }
    ]
  },
  "b-3-precision-moyenne": {
    "fr": [
      {
        "prompt": "Un intervalle de confiance à 95 % d'une moyenne vaut [4,3 ; 4,9] mmol/L. Interprétation correcte ?",
        "options": [
          "95 % des patients de la population ont une valeur comprise entre 4,3 et 4,9 mmol/L : l'intervalle décrit la dispersion réelle des individus.",
          "Il y a 95 % de chances que la mesure du prochain patient tombe entre 4,3 et 4,9 mmol/L : c'est une prédiction individuelle.",
          "L'intervalle estime la vraie moyenne ; sous les hypothèses, le procédé la contient dans 95 % des échantillons répétés."
        ],
        "correct": 2,
        "feedback": [
          "Cet intervalle porte sur la moyenne, pas sur la dispersion des glycémies individuelles.",
          "Une prédiction individuelle doit aussi tenir compte de la variabilité entre patients.",
          "La couverture de 95 % concerne la procédure répétée sous ses hypothèses, non une probabilité attribuée à la moyenne fixe après observation."
        ]
      },
      {
        "prompt": "Pour diviser par deux la largeur d'un intervalle de confiance d'une moyenne, il faut :",
        "options": [
          "multiplier le nombre de sujets par quatre, car la précision progresse comme la racine de n.",
          "doubler le nombre de sujets, car la largeur diminue proportionnellement à leur nombre.",
          "multiplier le nombre de sujets par seize, la précision ne progressant que très lentement."
        ],
        "correct": 0,
        "feedback": [
          "À variance et quantile critique approximativement constants, quadrupler n divise 1/√n par deux. Le quantile de Student varie aussi à petit effectif.",
          "Exemple fictif : de 100 à 200 sujets, une largeur de 0,60 mmol/L devient environ 0,424 mmol/L (0,60/√2), et non 0,30. Pour atteindre 0,30, viser 400 sujets à variance et quantile constants.",
          "Exemple fictif : de 100 à 1 600 sujets, la largeur de 0,60 mmol/L devient 0,15 mmol/L (0,60/4). Cette précision supplémentaire dépasse l'objectif de 0,30 ; 400 sujets suffisent sous les mêmes hypothèses."
        ]
      },
      {
        "prompt": "Transfert (exemple fictif) : avec 100 sujets, la largeur est de 0,60 mmol/L. Dans une nouvelle population, l'écart-type augmente de 50 %. Quel effectif vise une largeur de 0,30 mmol/L, à quantile critique constant ?",
        "options": [
          "400 sujets",
          "900 sujets",
          "600 sujets"
        ],
        "correct": 1,
        "feedback": [
          "400 sujets donnent 0,45 mmol/L : quadrupler n ne compense pas la hausse de l'écart-type. Il faut intégrer son carré dans le calcul.",
          "900 sujets donnent 0,30 mmol/L : n = 100 × (1,5 × 2)². Vérifier ensuite les hypothèses et le quantile de Student si nécessaire.",
          "600 sujets donnent environ 0,367 mmol/L : multiplier linéairement 400 par 1,5 est insuffisant, car l'effectif dépend du carré de l'écart-type."
        ]
      }
    ],
    "en": [
      {
        "prompt": "A 95% confidence interval for a mean is [4.3; 4.9] mmol/L. Which interpretation is correct?",
        "options": [
          "95% of individual patients have values between 4.3 and 4.9 mmol/L.",
          "The next patient's measurement has a 95% probability of falling in the interval.",
          "The interval estimates the population mean; under the assumptions, the procedure covers that mean in 95% of repeated samples."
        ],
        "correct": 2,
        "feedback": [
          "This interval concerns the mean, not the dispersion of individual glucose measurements.",
          "Individual prediction must also account for variability between patients.",
          "The 95% coverage describes the repeated procedure under its assumptions, not a posterior probability for the fixed mean."
        ]
      },
      {
        "prompt": "Approximately how can we halve the width of a confidence interval for a mean?",
        "options": [
          "multiply the sample size by four, because precision improves with the square root of n",
          "double the sample size, because width is inversely proportional to n",
          "multiply the sample size by sixteen"
        ],
        "correct": 0,
        "feedback": [
          "With approximately constant variance and critical quantile, quadrupling n halves 1/√n. The Student critical value also changes at small n.",
          "Fictional example: from 100 to 200 participants, a width of 0.60 mmol/L becomes approximately 0.424 mmol/L (0.60/√2), not 0.30. To reach 0.30, target 400 participants at constant variance and critical quantile.",
          "Fictional example: from 100 to 1,600 participants, a width of 0.60 mmol/L becomes 0.15 mmol/L (0.60/4). This exceeds the precision target of 0.30; 400 participants suffice under the same assumptions."
        ]
      },
      {
        "prompt": "Transfer (fictional example): with 100 participants, the width is 0.60 mmol/L. In a new population, the standard deviation increases by 50%. What sample size targets a width of 0.30 mmol/L at a constant critical quantile?",
        "options": [
          "400 participants",
          "900 participants",
          "600 participants"
        ],
        "correct": 1,
        "feedback": [
          "400 participants give 0.45 mmol/L: quadrupling n does not compensate for the higher standard deviation. Its square must enter the calculation.",
          "900 participants give 0.30 mmol/L: n = 100 × (1.5 × 2)². Then check assumptions and the Student critical value if needed.",
          "600 participants give approximately 0.367 mmol/L: multiplying 400 by 1.5 linearly is insufficient because sample size depends on the squared standard deviation."
        ]
      }
    ]
  },
  "b-4-test-t-student": {
    "fr": [
      {
        "prompt": "Dans le test t de comparaison de deux moyennes, que représente le dénominateur s_d ?",
        "options": [
          "L'erreur-standard de la différence des moyennes : l'ampleur des fluctuations du numérateur sous le seul effet du hasard.",
          "L'écart-type des valeurs individuelles, mesurant la dispersion des patients de chaque groupe autour de leur propre moyenne.",
          "La différence observée entre les deux moyennes, c'est-à-dire le signal que l'on trouve au numérateur du rapport."
        ],
        "correct": 0,
        "feedback": [
          "Le dénominateur estime l'erreur-standard du contraste : il tient compte de la dispersion et des effectifs.",
          "Les écarts-types individuels contribuent au calcul, mais doivent être rapportés aux effectifs pour estimer l'incertitude du contraste.",
          "La différence observée est au numérateur ; la diviser par son erreur-standard donne une statistique sans unité."
        ]
      },
      {
        "prompt": "Parmi ces conditions, laquelle N'EST PAS requise pour appliquer le test t classique à deux échantillons ?",
        "options": [
          "Les deux groupes comportent exactement le même nombre de sujets.",
          "Les données sont approximativement normales (ou l'effectif assez grand).",
          "Les deux variances sont comparables (égalité des variances requise)."
        ],
        "correct": 0,
        "feedback": [
          "Des tailles différentes sont permises : le calcul utilise les deux effectifs, sous les autres hypothèses du test.",
          "La normalité assure la validité exacte sous les autres hypothèses ; une approximation peut convenir avec des effectifs suffisants.",
          "Le test classique à variance groupée suppose des variances populationnelles égales ; Welch évite cette hypothèse."
        ]
      }
    ],
    "en": [
      {
        "prompt": "What does the denominator s_d represent in a two-sample t-test?",
        "options": [
          "The estimated standard error of the difference between means.",
          "The standard deviation of individual observations around their group mean.",
          "The observed difference between the two means."
        ],
        "correct": 0,
        "feedback": [
          "The denominator estimates the standard error of the contrast, accounting for dispersion and both sample sizes.",
          "Individual standard deviations contribute to the calculation but must be scaled by sample sizes to estimate contrast uncertainty.",
          "The observed difference is the numerator; dividing by its standard error gives a dimensionless statistic."
        ]
      },
      {
        "prompt": "Which condition is NOT required by the classical two-sample t-test?",
        "options": [
          "Both groups have exactly the same sample size.",
          "Approximately normal data, or sample sizes sufficient for a reliable approximation.",
          "Equal population variances."
        ],
        "correct": 0,
        "feedback": [
          "Unequal sample sizes are allowed: both sizes enter the calculation under the other test assumptions.",
          "Normality gives exact validity under the other assumptions; sufficiently large samples may justify an approximation.",
          "The classical pooled-variance test assumes equal population variances; Welch's test avoids that assumption."
        ]
      }
    ]
  },
  "b-2-estimation-moyenne-variance": {
    "fr": [
      {
        "prompt": "Pourquoi divise-t-on la somme des carrés des écarts par (n−1) et non par n pour estimer la variance d'une population ?",
        "options": [
          "Parce qu'un dénominateur plus petit gonfle légèrement la variance estimée, une marge de sécurité prudente destinée à ne jamais la sous-estimer.",
          "Parce que les écarts sont mesurés autour de la moyenne observée, ce qui consomme un degré de liberté ; diviser par n sous-estimerait la variance.",
          "Parce que la vraie moyenne étant inconnue, on écarte une observation de l'échantillon avant de calculer les écarts à la moyenne."
        ],
        "correct": 1,
        "feedback": [
          "La correction ne garantit pas une surestimation : elle corrige un biais moyen sous échantillonnage indépendant de même loi.",
          "La somme des écarts à la moyenne observée est nulle. Avec n=5 et une somme des carrés de 0,28, diviser par 4 donne 0,07 plutôt que 0,056.",
          "Toutes les observations sont conservées ; la contrainte porte sur les écarts, pas sur la suppression d'un patient."
        ]
      },
      {
        "prompt": "Un estimateur est dit sans biais lorsque :",
        "options": [
          "sa valeur coïncide exactement avec le paramètre de la population sur chacun des échantillons possibles.",
          "sa valeur tombe juste en moyenne sur l'ensemble des échantillons possibles, sans erreur systématique.",
          "sa valeur se rapproche peu à peu du paramètre à mesure que la taille de l'échantillon augmente."
        ],
        "correct": 1,
        "feedback": [
          "Un estimateur sans biais peut être éloigné de la vraie valeur sur un échantillon particulier.",
          "L'espérance de l'estimateur égale le paramètre : les erreurs peuvent être positives ou négatives sur des échantillons particuliers.",
          "Cela décrit la convergence (consistance), pas l'absence de biais à taille fixée ; la variance divisée par n illustre cette distinction."
        ]
      }
    ],
    "en": [
      {
        "prompt": "Why divide the sum of squared deviations by n−1 rather than n to estimate a population variance?",
        "options": [
          "The smaller denominator is a safety margin that prevents underestimation in every sample.",
          "Deviations are measured from the sample mean, imposing one constraint; division by n underestimates the variance on average.",
          "Since the true mean is unknown, discard one sample observation before calculating deviations."
        ],
        "correct": 1,
        "feedback": [
          "The correction does not guarantee overestimation: it removes average bias under independent identically distributed sampling.",
          "Deviations from the sample mean sum to zero. With n=5 and a sum of squares of 0.28, division by 4 gives 0.07 rather than 0.056.",
          "All observations are retained; the constraint concerns deviations, not removal of a patient."
        ]
      },
      {
        "prompt": "An estimator is unbiased when:",
        "options": [
          "its value is exactly the population parameter in every possible sample.",
          "its expectation over repeated samples equals the parameter, with no systematic error.",
          "its value approaches the parameter as sample size increases."
        ],
        "correct": 1,
        "feedback": [
          "An unbiased estimator may differ substantially from the true value in a particular sample.",
          "The estimator's expectation equals the parameter: individual samples can yield positive or negative errors.",
          "This describes convergence (consistency), not unbiasedness at a fixed sample size; variance divided by n illustrates the distinction."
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
