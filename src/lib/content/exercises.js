// @ts-nocheck
// EXERCICES D'APPLICATION (contenu original). Distincts des QCM (frontmatter `quiz`
// des chapitres). Dans `q`, les données qui « indiquent la méthode » sont marquées
// [[...]] et détaillées dans `indices` ({mot, pourquoi}) — révélables à la demande.

/** @typedef {{cat:string, chapter:string, type:'num', q:string, unit?:string, answer:number, tol?:number, indices?:{mot:string,pourquoi:string}[], explain:string}} Exercise */

/** @type {Exercise[]} */
export const exercises = [
  {
    cat: 'Pourcentages', chapter: 'a-1-ecart-reduit', type: 'num', unit: '', answer: 0.04, tol: 0.1,
    q: "Dans une population, la prévalence vraie d'un caractère est [[p = 0,20]]. Sur un échantillon de [[n = 100]] sujets, quel est l'écart-type de la fréquence observée ?",
    indices: [
      { mot: 'p = 0,20', pourquoi: "La variance d'une fréquence sous le schéma de l'urne vaut p(1−p)/n." },
      { mot: 'n = 100', pourquoi: "L'écart-type diminue comme 1/√n : plus l'échantillon est grand, plus la fréquence est précise." }
    ],
    explain: "σ = √(p(1−p)/n) = √(0,20 × 0,80 / 100) = √0,0016 = 0,04, soit ≈ 4 points de pourcentage."
  },
  {
    cat: 'Pourcentages', chapter: 'a-2-principe-des-tests', type: 'num', unit: '', answer: 2.5, tol: 0.05,
    q: "On observe [[f = 0,30]] sur [[n = 100]] sujets, alors que la théorie prédit p = 0,20. Calculez l'écart-réduit z.",
    indices: [
      { mot: 'f = 0,30', pourquoi: "L'écart-réduit compare l'écart observé f − p à sa fluctuation attendue." },
      { mot: 'n = 100', pourquoi: "Sous H0, l'écart-type de f est √(p(1−p)/n) avec le p théorique." }
    ],
    explain: "z = (f − p) / √(p(1−p)/n) = (0,30 − 0,20) / 0,04 = 2,5. Comme 2,5 > 1,96, on rejette H0 au risque 5 %."
  },
  {
    cat: 'Moyennes', chapter: 'b-4-test-t-student', type: 'num', unit: '', answer: 2, tol: 0.05,
    q: "Deux groupes de [[n = 25]] sujets. Différence des moyennes = 4 ; écart-type estimé de cette différence = [[2]]. Valeur du t observé ?",
    indices: [
      { mot: 'n = 25', pourquoi: "Le degré de liberté (ici 2n−2 = 48) fixe le seuil du t dans la table." },
      { mot: '2', pourquoi: "Le t est le rapport de la différence observée à son écart-type estimé." }
    ],
    explain: "t = différence / écart-type de la différence = 4 / 2 = 2. À 48 ddl, le seuil 5 % ≈ 2,01 : t = 2 est à la limite (non significatif de justesse)."
  },
  {
    cat: 'Corrélation', chapter: 'c-2-coefficient-correlation', type: 'num', unit: '%', answer: 49, tol: 0.03,
    q: "Un coefficient de corrélation vaut [[r = 0,70]]. Quelle part (en %) de la variance d'une variable est « expliquée » par l'autre ?",
    indices: [
      { mot: 'r = 0,70', pourquoi: "La part de variance liée est le carré du coefficient de corrélation (r²)." }
    ],
    explain: "r² = 0,70² = 0,49, soit 49 %. Un r de 0,70 « paraît » fort mais laisse plus de la moitié de la variance inexpliquée."
  },
  {
    "cat": "Survie",
    "chapter": "g-8-survie-kaplan-meier",
    "type": "num",
    "unit": "",
    "answer": 52.25,
    "tol": 0.0005,
    "q": "NCCTG (réanalyse descriptive publique) : la différence de RMST ECOG 0–1 moins ECOG 2–3 est de [[23,45 jours à J180]] et [[75,70 jours à J365]] (valeurs arrondies). Quelle différence d’aire supplémentaire, en jours, provient de la fenêtre J180–J365 ?",
    "indices": [
      {
        "mot": "23,45 jours à J180",
        "pourquoi": "Les 180 premiers jours sont déjà compris dans la différence à J365."
      },
      {
        "mot": "75,70 jours à J365",
        "pourquoi": "Soustraire les aires cumulées aux deux horizons, dans le même ordre de groupes."
      }
    ],
    "explain": "75,70 − 23,45 = 52,25 jours (≈52,24 avec les valeurs non arrondies). C’est la différence d’aire de J180 à J365, pas 75,70 jours, ni un gain de vie entier. Les groupes ECOG ne sont pas randomisés."
  },
  {
    "cat": "Survie",
    "chapter": "g-8-survie-kaplan-meier",
    "type": "num",
    "unit": "",
    "answer": 28.24,
    "tol": 0.001,
    "q": "La différence d’aire entre J180 et J365 est d’environ [[52,25 jours]] dans une fenêtre de [[185 jours]]. Quelle est la différence moyenne de probabilités de survie sur cet intervalle, en points de pourcentage ?",
    "indices": [
      {
        "mot": "52,25 jours",
        "pourquoi": "Il s’agit d’une aire (probabilité × temps), pas d’une probabilité à une date."
      },
      {
        "mot": "185 jours",
        "pourquoi": "Diviser par la largeur de la fenêtre, puis multiplier par 100 pour obtenir des points de pourcentage."
      }
    ],
    "explain": "100 × 52,25 / 185 ≈ 28,24 points. Il s’agit d’une moyenne sur J180–J365, dans les groupes initiaux, et non de la différence à J365 (26,08 points), ni d'un HR, ni d'une probabilité conditionnelle à la survie à J180."
  },
  {
    "cat": "Mesures d’effet",
    "chapter": "g-2-risque-relatif-odds-ratio",
    "type": "num",
    "unit": "",
    "answer": 20.01,
    "tol": 0.001,
    "q": "RECOVERY, à J28 : la réduction absolue brute du risque a un IC95 % asymptotique de [[0,5613 à 4,9982 points de pourcentage]]. Calculez la borne inférieure de l’intervalle du NNT, sans arrondir en nombre entier.",
    "indices": [
      {
        "mot": "0,5613 à 4,9982 points de pourcentage",
        "pourquoi": "Le NNT est l’inverse d’une proportion positive. L’inverse décroît : utilisez la plus grande RRA, divisée par 100."
      }
    ],
    "explain": "100 / 4,9982 ≈ 20,01. C’est la borne basse du NNT continu, pas le NNT ponctuel (≈35,97)."
  },
  {
    "cat": "Mesures d’effet",
    "chapter": "g-2-risque-relatif-odds-ratio",
    "type": "num",
    "unit": "",
    "answer": 178.16,
    "tol": 0.001,
    "q": "Avec le même IC95 % de RRA [[0,5613 à 4,9982 points de pourcentage]], calculez maintenant la borne supérieure du NNT continu.",
    "indices": [
      {
        "mot": "0,5613 à 4,9982 points de pourcentage",
        "pourquoi": "Inverser la plus petite réduction positive produit le plus grand NNT. Convertissez les points de pourcentage en proportion."
      }
    ],
    "explain": "100 / 0,5613 ≈ 178,16. L’intervalle issu des proportions brutes est très asymétrique : environ [20,01 ; 178,16]. Si l’IC de RRA traverse zéro, l’inverse n’est pas un intervalle fini unique."
  }
];

export const exerciseCats = [...new Set(exercises.map((e) => e.cat))];

/** @param {string} slug */
export function exercisesForChapter(slug) {
  return exercises.filter((e) => e.chapter === slug);
}

const englishExercises=[
  {
    "cat": "Proportions",
    "q": "In a population, the true prevalence of a characteristic is [[p = 0.20]]. In a sample of [[n = 100]] subjects, what is the standard deviation of the observed proportion?",
    "indices": [
      {
        "mot": "p = 0.20",
        "pourquoi": "The variance of a sample proportion under independent Bernoulli sampling is p(1−p)/n."
      },
      {
        "mot": "n = 100",
        "pourquoi": "The standard deviation decreases as 1/√n: a larger sample gives a more precise estimate."
      }
    ],
    "explain": "σ = √(p(1−p)/n) = √(0.20 × 0.80 / 100) = √0.0016 = 0.04, or about 4 percentage points."
  },
  {
    "cat": "Proportions",
    "q": "We observe [[f = 0.30]] in [[n = 100]] subjects, whereas the theoretical proportion is p = 0.20. Calculate the z-score.",
    "indices": [
      {
        "mot": "f = 0.30",
        "pourquoi": "The z-score compares the observed difference f − p with its expected sampling variation."
      },
      {
        "mot": "n = 100",
        "pourquoi": "Under H0, the standard deviation of f is √(p(1−p)/n), using the theoretical p."
      }
    ],
    "explain": "z = (f − p) / √(p(1−p)/n) = (0.30 − 0.20) / 0.04 = 2.5. Since 2.5 > 1.96, reject H0 at the two-sided 5% level."
  },
  {
    "cat": "Means",
    "q": "Two groups of [[n = 25]] subjects. The difference in means is 4; its estimated standard error is [[2]]. What is the observed t statistic?",
    "indices": [
      {
        "mot": "n = 25",
        "pourquoi": "For the pooled-variance Student test, the degrees of freedom (2n−2 = 48 here) determine the critical value."
      },
      {
        "mot": "2",
        "pourquoi": "The t statistic is the observed difference divided by its estimated standard error."
      }
    ],
    "explain": "t = difference / standard error = 4 / 2 = 2. With 48 degrees of freedom, the two-sided 5% critical value is about 2.01: t = 2 is just below it."
  },
  {
    "cat": "Correlation",
    "q": "A correlation coefficient is [[r = 0.70]]. What fraction (as a percentage) of the variance of one variable is explained by simple linear regression on the other?",
    "indices": [
      {
        "mot": "r = 0.70",
        "pourquoi": "The coefficient of determination in simple linear regression with an intercept is the squared correlation, r²."
      }
    ],
    "explain": "r² = 0.70² = 0.49, or 49%. A correlation of 0.70 leaves more than half of the variance unexplained by this linear model."
  },
  {
    "cat": "Survival",
    "q": "NCCTG (descriptive public-data reanalysis): the RMST difference ECOG 0–1 minus ECOG 2–3 is [[23.45 days at day 180]] and [[75.70 days at day 365]] (rounded values). What additional difference in area, in days, comes from the day 180–365 window?",
    "indices": [
      {
        "mot": "23.45 days at day 180",
        "pourquoi": "The first 180 days are already included in the day-365 difference."
      },
      {
        "mot": "75.70 days at day 365",
        "pourquoi": "Subtract the cumulative areas at the two horizons, using the same group order."
      }
    ],
    "explain": "75.70 − 23.45 = 52.25 days (about 52.24 using unrounded values). This is the area difference from day 180 to day 365, not 75.70 days or a lifetime gain. ECOG groups are not randomized."
  },
  {
    "cat": "Survival",
    "q": "The area difference between day 180 and day 365 is about [[52.25 days]] over a [[185-day window]]. What is the average difference in survival probabilities across this interval, in percentage points?",
    "indices": [
      {
        "mot": "52.25 days",
        "pourquoi": "This is an area (probability × time), not probability at one time point."
      },
      {
        "mot": "185-day window",
        "pourquoi": "Divide by the window width and multiply by 100 for percentage points."
      }
    ],
    "explain": "100 × 52.25 / 185 ≈ 28.24 percentage points. This is an average over days 180–365 in the original groups, not the day-365 difference (26.08 pp), a HR or a probability conditional on survival at day 180."
  },
  {
    "cat": "Effect measures",
    "q": "RECOVERY at day 28: the crude absolute risk reduction has a large-sample 95% CI of [[0.5613 to 4.9982 percentage points]]. Calculate the lower bound of the NNT interval without rounding to a whole person.",
    "indices": [
      {
        "mot": "0.5613 to 4.9982 percentage points",
        "pourquoi": "NNT is the reciprocal of a positive proportion. The reciprocal is decreasing: use the larger ARR divided by 100."
      }
    ],
    "explain": "100 / 4.9982 ≈ 20.01. This is the lower bound of the continuous NNT, not the point estimate (≈35.97)."
  },
  {
    "cat": "Effect measures",
    "q": "With the same 95% CI for ARR [[0.5613 to 4.9982 percentage points]], calculate the upper bound of the continuous NNT.",
    "indices": [
      {
        "mot": "0.5613 to 4.9982 percentage points",
        "pourquoi": "Inverting the smallest positive reduction produces the largest NNT. Convert percentage points to a proportion."
      }
    ],
    "explain": "100 / 0.5613 ≈ 178.16. The interval based on crude proportions is highly asymmetric: approximately [20.01, 178.16]. If the ARR CI crosses zero, its reciprocal is not one finite interval."
  }
];
export function localizedExercises(lang){return exercises.map((e,i)=>lang==='en'?{...e,...englishExercises[i]}:e);}
export function localizedExercisesForChapter(slug,lang){return localizedExercises(lang).filter(e=>e.chapter===slug);}
