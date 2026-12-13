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
  }
};

/** @param {string} slug @param {'fr'|'en'} lang @param {QuizQuestion[]} quiz */
export function withChapterQuizFeedback(slug,lang,quiz){
 const entries=chapterQuizFeedback[slug]?.[lang];
 if(!entries)return quiz;
 if(entries.length!==quiz.length||entries.some((entry,i)=>entry.prompt!==quiz[i].prompt||entry.correct!==quiz[i].correct||JSON.stringify(entry.options)!==JSON.stringify(quiz[i].options)))throw Error('Stale chapter quiz feedback '+slug+' '+lang);
 return quiz.map((q,i)=>({...q,feedback:entries[i].feedback}));
}
