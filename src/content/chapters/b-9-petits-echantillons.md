---
id: "b-9-petits-echantillons"
slug: "b-9-petits-echantillons"
title: "Petits échantillons et conditions d'application"
description: "Quand n est petit : le rôle décisif de la normalité, la loi de Student et les limites des tests paramétriques."
track: "section-B"
order: 29
duration: "12 min"
programItem: "B-9"
tags: ["petits échantillons", "normalité", "loi de Student", "conditions d'application"]
level: "intermediate"
sources: ["student-1908", "altman-bland-nonsig", "bland-altman-transform", "altman"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Pourquoi la normalité des données est-elle plus critique sur un petit échantillon que sur un grand ?"
    options:
      - "Parce qu'un petit échantillon présente presque toujours une variance nettement plus grande, qui déforme d'autant la distribution de sa moyenne estimée."
      - "Sous les conditions du TCL, la moyenne standardisée d'un grand échantillon peut être approximativement normale ; aux petits effectifs, l'approximation peut être médiocre."
      - "Parce que la moyenne d'un petit échantillon est biaisée, un défaut que seul un grand nombre de sujets parvient réellement à corriger."
    correct: 1
  - prompt: "À quoi sert la loi de Student, avec ses queues plus épaisses que la loi normale ?"
    options:
      - "À corriger le biais éventuel de la moyenne quand l'échantillon comporte beaucoup trop peu de sujets pour être fiable."
      - "À compenser l'incertitude sur la variance estimée sur peu de données, en exigeant un t plus grand pour conclure."
      - "À remplacer la loi normale dès lors que la variance de la population est déjà connue avec précision."
    correct: 1
---

<!-- step:title="Quand chaque sujet compte double" -->
En recherche clinique, on aimerait toujours des centaines de patients. La réalité impose souvent le contraire : maladie rare, expérience coûteuse, contrainte éthique. On se retrouve à conclure sur **6, 8 ou 10 sujets**.

Les grands échantillons peuvent améliorer les approximations sous leurs hypothèses, sans corriger biais, dépendance ou plan inadéquat. Aux petits effectifs, les approximations peuvent être fragiles. Ce chapitre fait le point sur ce qui devient crucial quand $n$ est petit — et sur ce qu'il ne faut plus se permettre.
<!-- /step -->

<!-- step:title="La normalité, secours perdu" -->
Souvenez-vous du théorème central limite : la moyenne standardisée tend vers une loi normale pour des observations indépendantes de même loi à variance finie non nulle. Il n'existe pas de seuil universel d'effectif.

Sur un petit échantillon, ce filet de sécurité **disparaît**. Avec n = 6, l'approximation peut être médiocre si la population est fortement asymétrique ou à queues lourdes ; sous normalité, la moyenne est exactement normale.

:::key
Aux grands effectifs, l'approximation normale de la moyenne peut convenir sous les conditions du TCL. Aux petits effectifs, les hypothèses de distribution comptent davantage. Un test de normalité non significatif ne démontre pas la normalité.
:::

Conséquence pratique : sur un petit effectif, il faut se demander sérieusement si la grandeur mesurée peut être supposée normale en tenant compte du plan et de l'issue : concentrations, titres et délais de survie peuvent être très asymétriques.
<!-- /step -->

<!-- step:title="La loi de Student : payer l'incertitude sur la variance" -->
Un second problème surgit. Sur peu de données, non seulement la moyenne est mal connue, mais **la variance $s^2$ elle-même est mal estimée** : avec 5 valeurs, $s$ peut tomber, par malchance, bien trop petit.

Si l'on utilisait la loi normale (qui suppose $\sigma$ connu), on serait trop optimiste. Sous échantillonnage indépendant normal, la **loi de Student** rend compte exactement de cette incertitude : elle a la même cloche que la loi normale mais des **queues plus épaisses**, d'autant plus épaisses que $n$ est petit. Elle exige donc un $t$ plus grand pour déclarer une différence — une prudence supplémentaire qui compense l'incertitude sur $s$.

Quelques seuils à 5 % (bilatéral) montrent le prix de la petitesse :

- $\nu = 4 \rightarrow 2{,}78$
- $\nu = 9 \rightarrow 2{,}26$
- $\nu = 30 \rightarrow 2{,}04$
- $\nu \to \infty \rightarrow 1{,}96$ (loi normale)

Avec 5 sujets ($\nu = 4$), il faut $|t| > 2{,}78$ ; avec un grand échantillon, 1,96 suffit. Elle ne corrige pas pour autant la dépendance ou une non-normalité arbitraire.
<!-- /step -->

<!-- step:title="Le prix caché : le manque de puissance" -->
Toutes choses égales par ailleurs, un petit échantillon peut réduire la **puissance** ; celle-ci dépend aussi de l'effet, de la variance, du seuil et du plan. L'erreur-standard $s/\sqrt{n}$ est grande, l'intervalle de confiance large, le seuil de Student élevé. Résultat : même un effet réel et important a de bonnes chances de **passer inaperçu**.

:::pitfall
Un résultat « non significatif » sur 8 patients ne prouve **pas** l'absence d'effet : il peut simplement refléter un manque de puissance. « Absence de preuve » n'est pas « preuve d'absence ». Conclure « les deux traitements sont équivalents » à partir d'un petit essai non significatif est une faute d'interprétation classique.
:::
<!-- /step -->

<!-- step:title="Quand les conditions ne tiennent pas" -->
Que faire si, sur un petit échantillon, la normalité est manifestement fausse (données très asymétriques, valeur extrême isolée) ? Le test $t$ n'est alors plus fiable. Trois voies :

1. **Transformer les données** (par exemple au logarithme pour les valeurs positives), si cela répond à la question : le contraste logarithmique n'est pas une différence de moyennes arithmétiques sur l'échelle initiale.
2. Recourir aux **tests non paramétriques** (Mann-Whitney, Wilcoxon…), qui ne supposent pas la normalité et travaillent sur les rangs plutôt que sur les valeurs.
3. **Augmenter l'effectif** quand c'est possible — ce qui peut améliorer la précision et les approximations sous les conditions appropriées.

:::note
Les tests de rangs (partie D) ont leurs propres hypothèses et ne testent pas nécessairement l'égalité des moyennes. Mann–Whitney peut détecter des différences de distribution autres que la position ; Wilcoxon signé suppose la symétrie des différences pour l'inférence sur un décalage. La puissance dépend des distributions et alternatives, et les valeurs p exactes peuvent être très discrètes aux petits effectifs.
:::
<!-- /step -->

<!-- step:title="Piège classique" -->
:::pitfall
Le piège suprême du petit échantillon est de **surinterpréter**. Deux excès opposés : proclamer un effet spectaculaire à partir de 4 observations (résultat instable, non reproductible) ; ou déclarer une équivalence à partir d'un test non significatif (manque de puissance). Sur petit effectif, gardez la main légère : présentez les intervalles de confiance (larges, donc honnêtes), vérifiez la plausibilité de la normalité, et choisissez une méthode répondant à la question scientifique, non celle donnant la plus petite valeur p.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Les grands échantillons peuvent améliorer les approximations, sans réparer biais ou plan inadéquat.
- Sur petit $n$, les **hypothèses de distribution** comptent davantage ; pas de seuil d'effectif universel.
- La **loi de Student**, à queues épaisses, compense l'incertitude sur la variance estimée sous le modèle normal : elle exige un $t$ plus grand (2,78 pour $\nu=4$ contre 1,96 pour $n$ grand).
- Petit $n$ peut signifier **faible puissance**, selon l'alternative et le plan : un résultat non significatif ne prouve pas l'absence d'effet (« absence de preuve » ≠ « preuve d'absence »).
- Si la normalité est douteuse : **transformer** les données, employer un **test non paramétrique**, ou **augmenter l'effectif**, selon les hypothèses et l'estimand.
<!-- /step -->
