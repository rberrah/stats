---
id: "a-4-comparaison-deux-pourcentages"
slug: "a-4-comparaison-deux-pourcentages"
title: "Comparaison de deux pourcentages observés"
description: "L'écart-réduit de la différence de deux fréquences, avec le pourcentage commun estimé sous l'hypothèse nulle."
track: "section-A"
order: 14
duration: "13 min"
programItem: "A-4"
tags: ["comparaison de pourcentages", "écart-réduit", "pourcentage commun", "essai thérapeutique"]
level: "beginner"
sources: ["pearson-1900", "altman", "asa-pvalue"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Sous H0 (les deux groupes ont la même proportion), quelle valeur utilise-t-on pour calculer l'écart-type de la différence ?"
    options:
      - "le pourcentage commun, obtenu en regroupant les deux groupes"
      - "le plus élevé des deux pourcentages observés dans les deux groupes"
      - "chaque proportion de groupe prise séparément, sans les fusionner"
    correct: 0
  - prompt: "Deux groupes de tailles n1 et n2. L'erreur-standard de la différence fait intervenir le terme :"
    options:
      - "1/n1 − 1/n2"
      - "1/n1 + 1/n2"
      - "n1 + n2"
    correct: 1
  - prompt: "On compare 30 % (traité) à 18 % (placebo) et l'on trouve z = 2,8. On conclut :"
    options:
      - "la différence observée est compatible avec le seul hasard"
      - "la différence entre les deux groupes est significative"
      - "la vraie différence entre groupes vaut exactement 12 points"
    correct: 1
---

<!-- step:title="Deux groupes, deux pourcentages" -->
**Question scientifique :** chez des patients randomisés, une intervention modifie-t-elle la probabilité de guérison à un horizon prédéfini ? Il faut d'abord définir ce contraste, puis quantifier la différence et son incertitude. Le test d'égalité des proportions répond à une autre question : les données sont-elles peu compatibles avec l'égalité, sous les hypothèses du modèle ?

Dans un essai fictif à suivi complet, un traitement est comparé au placebo. Dans le groupe **traité**, 60 patients guérissent sur 200, soit **30 %**. Dans le groupe **placebo**, 36 guérissent sur 200, soit **18 %**. L'écart brut est de 12 points en faveur du traitement.

Quelle précision peut-on accorder à cet écart, et que dit-il contre l'égalité des proportions ? Les deux fréquences fluctuent maintenant *chacune* autour de leur vraie valeur ; il faut tenir compte de la variabilité **des deux** groupes.
<!-- /step -->

<!-- step:title="L'hypothèse nulle et le pourcentage commun" -->
L'hypothèse nulle pose l'égalité des probabilités d'événement dans les deux populations comparées ; une interprétation causale requiert en plus un plan approprié.

$$H_0 : p_1 = p_2$$

Sous cette hypothèse, il n'existe qu'une seule vraie proportion commune. La meilleure estimation consiste à **fusionner les deux groupes** : c'est le *pourcentage commun* $p_c$, calculé sur l'ensemble des guérisons et des sujets.

$$p_c = \dfrac{x_1 + x_2}{n_1 + n_2} = \dfrac{60 + 36}{200 + 200} = \dfrac{96}{400} = 0{,}24$$

L'idée est fine : puisque $H_0$ dit que les deux groupes sont identiques, on estime leur proportion commune sur *toutes* les données, ce qui donne un chiffre plus stable que chaque groupe pris isolément.
<!-- /step -->

<!-- step:title="L'écart-réduit de la différence" viz="BinaryComparison" -->
On mesure la différence $f_1 - f_2$ en nombre d'écarts-types, comme toujours. L'écart-type d'une différence de deux fréquences indépendantes combine les variabilités des deux groupes ; sous $H_0$, on y injecte le pourcentage commun :

$$z = \dfrac{f_1 - f_2}{\sqrt{p_c(1-p_c)\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}$$

Le terme $\left(\tfrac{1}{n_1} + \tfrac{1}{n_2}\right)$ traduit une règle intuitive : c'est le **plus petit groupe** qui pèse le plus sur l'imprécision. Application :

$$\sqrt{0{,}24 \times 0{,}76 \times \left(\tfrac{1}{200} + \tfrac{1}{200}\right)} = \sqrt{0{,}1824 \times 0{,}01} = \sqrt{0{,}001824} \approx 0{,}0427$$

$$z = \dfrac{0{,}30 - 0{,}18}{0{,}0427} \approx 2{,}81$$

Comme $2{,}81 > 1{,}96$, la différence est **significative au seuil de 5 %** (degré de signification $p \approx 0{,}005$). Le résultat apporte des éléments contre l'égalité des proportions sous le modèle. Dans l'illustration, multipliez les deux effectifs par 5 sans changer les proportions : le contraste reste identique, mais son erreur-standard diminue. Revenez au tableau initial, puis modifiez le nombre de guérisons. Comparez la valeur p, la différence et son IC approximatif. Les effectifs multipliés sont des scénarios fictifs indépendants, pas des observations dupliquées.

:::key
Pour comparer deux pourcentages, on estime une proportion **commune** $p_c$ sous $H_0$, puis $z = (f_1 - f_2)/\sqrt{p_c(1-p_c)(1/n_1 + 1/n_2)}$. On rejette $H_0$ si $|z| > 1{,}96$.
:::
<!-- /step -->

<!-- step:title="Différence significative n'est pas différence importante" -->
:::pitfall
Un résultat significatif apporte des éléments contre l'hypothèse nulle ; il ne démontre ni un effet *grand*, ni une utilité *clinique*, ni un lien causal. Avec de très grands effectifs, une différence dérisoire de 30,0 % contre 30,5 % peut devenir « significative ». À l'inverse, une différence cliniquement majeure peut rester non significative faute de sujets. Regardez toujours **l'ampleur** de la différence (et son intervalle de confiance), pas seulement l'étiquette « significatif ».
:::

Il est d'ailleurs utile de donner l'intervalle de confiance de la **différence** elle-même. Ici, la différence vaut 12 points ; son erreur-standard (estimée sans $H_0$, à partir de chaque $f$) permet de l'encadrer, par exemple autour de $[4\%\,;\,20\%]$. Cet intervalle exclut 0 dans cet exemple. L'IC de Wald non poolé et le test z poolé ne sont pas strictement duaux et peuvent parfois conduire à des conclusions différentes.
<!-- /step -->

<!-- step:title="Conditions d'emploi" -->
La méthode par l'écart-réduit suppose des observations indépendantes et repose, comme au chapitre A-1, sur l'approximation normale. Elle exige des **effectifs attendus suffisants** : en pratique, chacune des cases (guéris et non-guéris, dans chaque groupe) devrait correspondre à un effectif attendu d'au moins 5 selon une règle pratique, non une garantie de calibration.

Quand ce n'est pas le cas — petits essais, événements rares — cet écart-réduit devient trompeur, et l'on peut envisager le **test exact de Fisher** (A-8), selon le plan et le protocole. Pour des mesures sur les mêmes personnes, utiliser une méthode appariée (par exemple McNemar), et pour des données groupées par centre, une méthode tenant compte de la dépendance. Nous verrons aussi (A-7) que comparer deux pourcentages par cet écart-réduit revient *exactement* au test du χ² sur un tableau 2 × 2 : $z^2 = \chi^2$.
<!-- /step -->

<!-- step:title="À retenir" -->
- Comparer deux pourcentages observés, c'est tester $H_0 : p_1 = p_2$ à partir de la différence $f_1 - f_2$.
- Sous $H_0$, on estime une proportion **commune** $p_c = (x_1 + x_2)/(n_1 + n_2)$.
- L'écart-réduit vaut $z = (f_1 - f_2)/\sqrt{p_c(1-p_c)(1/n_1 + 1/n_2)}$ ; le terme $1/n_1 + 1/n_2$ montre que le petit groupe commande la précision.
- On rejette $H_0$ si $|z| > 1{,}96$ ; « significatif » apporte des éléments contre $H_0$, sans quantifier l'importance clinique.
- Conditions : indépendance et effectifs attendus adéquats ; pour un tableau indépendant clairsemé, Fisher est une option.

**Étude publiée :** dans RECOVERY (PMID 32678530), 482/2 104 décès observés contre 1 110/4 321 donnent une différence brute de −2,78 points et une valeur p de Pearson ≈ 0,0154. Le test ne reconstitue pas l'analyse temporelle ajustée de l'article. Sélectionnez le tableau publié dans l'illustration ; les effectifs réels ne sont pas modifiables.
<!-- /step -->
