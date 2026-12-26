---
id: "g-8-survie-kaplan-meier"
slug: "g-8-survie-kaplan-meier"
title: "Analyse de survie : Kaplan-Meier et test du log-rank"
description: "Pourquoi la survie n'est pas un simple pourcentage, comment la censure impose la courbe en escalier de Kaplan-Meier, et comment comparer deux courbes avec le test du log-rank."
track: "section-G"
order: 68
duration: "14 min"
programItem: "G-8"
tags: ["survie", "Kaplan-Meier", "censure", "log-rank", "médiane de survie"]
level: "intermediate"
sources: ["kaplan-meier-1958", "mantel-1966", "collett-survival"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Qu'est-ce que la censure à droite ?"
    options:
      - "Exclure un sujet sorti avant l'événement."
      - "Savoir que le délai jusqu'à l'événement dépasse le dernier temps observé sans événement."
      - "Compter un perdu de vue comme un événement."
    correct: 1
  - prompt: "Pourquoi une proportion brute de survivants peut-elle être inadaptée ?"
    options:
      - "Le suivi peut s'arrêter avant l'horizon cible chez certains sujets."
      - "Une proportion ignore nécessairement toute date même avec suivi complet à horizon fixe."
      - "Elle ne distingue pas les causes de décès."
    correct: 0
  - prompt: "Que teste le log-rank ?"
    options:
      - "La survie à un seul instant fixé."
      - "Une différence globale des risques instantanés au fil des ensembles à risque, sous ses hypothèses."
      - "Uniquement les médianes de survie estimées."
    correct: 1
---

<!-- step:title="Pourquoi une proportion brute peut être insuffisante" -->
Pour estimer la survie à cinq ans, tous les sujets n'ont pas nécessairement cinq ans de suivi observé. Certains entrent tard, sont perdus de vue ou sont vivants à la clôture. Les compter tous comme survivants à cinq ans est incorrect, tout comme exclure simplement tous les suivis incomplets.

L'analyse de survie exploite les temps d'événement et les suivis partiels. Définir l'origine, l'événement et les règles de censure. Une proportion brute peut convenir à horizon fixe avec suivi complet. Des événements concurrents peuvent nécessiter une incidence cumulée plutôt qu'une censure ordinaire.
<!-- /step -->

<!-- step:title="La censure à droite" -->
Un sujet suivi 18 mois sans événement à la clôture est censuré à 18 mois. On sait que le délai jusqu'à l'événement dépasse ce temps, mais pas sa valeur future.

:::key
La censure conserve une information partielle ; ce n'est ni un événement ni une observation à jeter. Kaplan–Meier requiert une censure indépendante appropriée dans la population ou le groupe analysé, et un support de suivi suffisant. Si la censure dépend du pronostic, un ajustement conditionnel ou d'autres méthodes peuvent être nécessaires ; le KM ordinaire n'est pas automatiquement non biaisé.
:::

Une clôture administrative peut soutenir cette hypothèse ; les pertes de vue demandent une attention particulière.
<!-- /step -->

<!-- step:title="La fonction de survie" -->
Pour le délai T jusqu'à l'événement,

$$S(t)=P(T>t)$$

La survie est non croissante et vaut un au départ pour des délais positifs. Elle ne tend pas nécessairement vers zéro sur le suivi observé, ni dans une population comportant une fraction guérie. La courbe décrit une distribution, non une prédiction individuelle. L'interpréter sur un horizon soutenu par les données.
<!-- /step -->

<!-- step:title="L'estimateur de Kaplan–Meier" viz="SurvieKaplanMeier" -->
À chaque date d'événement distincte t_i, noter d_i événements et n_i sujets à risque juste avant :

$$\hat S(t)=\prod_{t_i\le t}\left(1-\dfrac{d_i}{n_i}\right)$$

Avec la convention usuelle événement avant censure en cas d'égalité de dates enregistrées, les censurés quittent l'ensemble à risque après leur suivi observé. La censure seule ne fait pas baisser l'estimation.

Exemple illustratif : dix patients au départ ; un décès au mois 4 donne S=0,90. Une censure ultérieure laisse huit sujets à risque ; un décès au mois 9 donne 0,90×7/8=0,7875.

:::howto
L'explorateur adjacent utilise des données de survie simulées, non une reconstruction de cet exemple à dix personnes. Une marche représente un ou plusieurs événements ; les marques de censure ne font pas chuter la courbe. La hauteur dépend du nombre d'événements, de l'ensemble à risque et de la survie précédente. Interpréter la fin du suivi avec effectifs à risque et IC.
:::
<!-- /step -->

<!-- step:title="Médiane et autres résumés" -->
La médiane est le premier temps où la survie estimée atteint ou passe sous 0,5. Elle estime le 50e percentile de population, pas nécessairement la date du décès observé de la moitié des inclus.

:::pitfall
Si la survie n'atteint pas 0,5 sur le suivi soutenu, la médiane est non atteinte, pas infinie. La survie à horizon fixé et la durée moyenne de survie restreinte (aire sous S jusqu'à un horizon préspécifié et soutenu) peuvent être estimables. La moyenne non restreinte requiert généralement une information suffisante sur la queue ou des hypothèses d'extrapolation.
:::

La moyenne restreinte à l’horizon τ s’écrit RMST(τ) = aire sous la courbe S(t) entre 0 et τ, en jours si le temps est mesuré en jours. Le contraste entre deux groupes Δ(τ) = RMST₀₋₁(τ) − RMST₂₋₃(τ) s’exprime donc aussi en jours, pas en points de pourcentage.

Si deux horizons communs sont soutenus par les données, Δ(365) − Δ(180) isole la différence d’aire entre les jours 180 et 365. Diviser cette différence par 185 jours donne la différence moyenne des probabilités de survie sur cet intervalle, dans les populations initiales. Ce n’est ni la différence de survie au jour 365, ni une survie conditionnelle parmi les seuls survivants à 180 jours, ni un hazard ratio. La comparaison reste descriptive : les groupes ECOG ne sont pas randomisés. Préspécifier l’horizon et rapporter l’incertitude avant toute interprétation confirmatoire. Appliquez ce raisonnement aux observations agrégées NCCTG dans les exercices du chapitre.
<!-- /step -->

<!-- step:title="Comparer les groupes : log-rank" viz="LogrankWorkshop" -->
À chaque date d'événement, comparer les événements observés dans le groupe 1 aux attendus sous égalité des risques instantanés, proportionnellement à sa part de l'ensemble à risque. Cumuler sur les dates et utiliser la variance adaptée, incluant les événements simultanés :

$$\chi^2_{\text{log-rank}}=\dfrac{(O_1-E_1)^2}{V}$$

À deux groupes, la référence asymptotique usuelle est un χ² à un degré de liberté, sous H₀ et les hypothèses de censure. Exemple fictif : O=12, E=18,5, V=7 donnent 6,036 et p approximative=0,0140. Cela soutient une différence globale, non un effet causal ou à horizon fixe.

:::note
Le log-rank est particulièrement efficace sous risques proportionnels ; la proportionnalité n'est pas une condition supplémentaire de calibration sous H₀ d'égalité des risques. Croisement ou effet retardé peuvent réduire sa puissance. Préspécifier des mesures pertinentes (différence de survie à horizon fixe, contraste de moyenne restreinte ou HR) et rapporter l'incertitude.
:::
Dans la réanalyse pédagogique NCCTG (Loprinzi et al., JCO 1994, PMID 8120560), les 227 observations avec ECOG renseigné donnent deux groupes (176 et 51). Parcourez les temps d'événement observés dans l'illustration : la part attendue évolue après les décès et censures. Comparez ensuite le suivi complet et une troncature administrative à 365 jours. Ce ne sont pas les mêmes fenêtres de comparaison ; ne choisissez pas la fenêtre à partir de la valeur p. Le Game poursuit avec l'estimation de l'effet et l'ajustement de Cox.
<!-- /step -->

<!-- step:title="À retenir" -->
- Définir temps zéro, événement, censure et horizon.
- La censure à droite apporte une information partielle sous hypothèses adaptées.
- KM est un produit sur les dates d'événement, non une proportion brute en suivi incomplet.
- Médiane : premier temps S≤0,5 ; elle peut être non atteinte. Envisager d'autres résumés.
- Le log-rank évalue une différence globale, pas son amplitude ni sa causalité.
<!-- /step -->
