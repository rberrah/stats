---
id: "b-7-analyse-variance"
slug: "b-7-analyse-variance"
title: "Comparaison de plusieurs moyennes : l'analyse de la variance"
description: "Comparer trois moyennes ou plus sans multiplier les tests t : inflation du risque, décomposition inter/intra et statistique F."
track: "section-B"
order: 27
duration: "14 min"
programItem: "B-7"
tags: ["analyse de la variance", "ANOVA", "test F", "inflation alpha", "variance inter-intra"]
level: "intermediate"
sources: ["fisher-1925", "sterne-smith", "armitage-berry"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Pourquoi ne pas comparer 4 moyennes en faisant tous les tests t deux à deux ?"
    options:
      - "Parce que le test t suppose deux groupes de même effectif, condition ici impossible à réunir."
      - "Parce que multiplier les comparaisons gonfle le risque global de conclure à tort à au moins une différence."
      - "Parce que chaque comparaison deux à deux néglige l'information des autres groupes et perd en puissance."
    correct: 1
  - prompt: "Sur quoi repose la décision dans une analyse de la variance ?"
    options:
      - "Sur le rapport F entre la variance inter-groupes et la variance intra-groupes."
      - "Sur l'écart entre la plus grande et la plus petite des moyennes de groupe."
      - "Sur la moyenne des écarts de chaque groupe à la moyenne générale de l'ensemble."
    correct: 0
---

<!-- step:title="Trois groupes, et le test t ne suffit plus" -->
On compare l'effet de **trois** doses d'un anti-inflammatoire (faible, moyenne, forte) sur la CRP. Il y a maintenant trois moyennes. Le réflexe serait d'enchaîner les tests $t$ deux à deux : faible vs moyenne, faible vs forte, moyenne vs forte.

Mauvaise idée. Et avec quatre groupes, ce serait **six** comparaisons ; avec cinq groupes, **dix**. Le problème n'est pas seulement le nombre de calculs : c'est que **multiplier les tests détraque le risque d'erreur**. Il faut une méthode qui tranche la question d'un seul coup : **les données apportent-elles des éléments contre l'égalité de toutes les moyennes de population ?** C'est l'**analyse de la variance** (ANOVA).
<!-- /step -->

<!-- step:title="Le vrai danger : l'inflation du risque α" -->
Chaque test à 5 % accepte 5 % de chances de conclure à tort à une différence. Un seul test : risque 5 %, acceptable. Mais si vous faites **plusieurs** tests indépendants, les risques s'accumulent. Pour $k$ comparaisons, le risque de se tromper **au moins une fois** est :

$$\alpha_{\text{global}} = 1 - (1 - 0{,}05)^k$$

- 3 comparaisons : $1 - 0{,}95^3 \approx 14\%$
- 6 comparaisons : $1 - 0{,}95^6 \approx 26\%$
- 10 comparaisons : $1 - 0{,}95^{10} \approx 40\%$

:::pitfall
Les 26 % pour six tests supposent des décisions indépendantes et toutes les hypothèses nulles vraies. Les comparaisons partageant des groupes sont généralement dépendantes : ce n'est pas leur risque familial exact. Il faut néanmoins contrôler la multiplicité a priori.
:::
<!-- /step -->

<!-- step:title="L'idée géniale : juger des moyennes… par des variances" -->
Le nom surprend : pourquoi parler de *variance* pour comparer des *moyennes* ? Voici l'intuition, magnifique de simplicité.

On mesure la dispersion des données de **deux façons** :

- La **variance intra-groupe** : à quel point les individus s'écartent de la moyenne de **leur propre** groupe. C'est le bruit de fond, la variabilité naturelle, présente de toute façon.
- La **variance inter-groupes** : la dispersion des moyennes autour de la moyenne générale, pondérée par les effectifs et divisée par les degrés de liberté.

Si les groupes ont tous la même vraie moyenne, ces deux variances mesurent la même chose : les deux carrés moyens estiment en espérance la même variance sous les hypothèses classiques ; le rapport F ne vaut pas nécessairement 1 en moyenne. Mais si les moyennes diffèrent réellement, la variance **inter** gonfle — les moyennes s'éloignent bien plus que le simple bruit ne l'expliquerait.

$$F = \frac{\text{variance inter-groupes}}{\text{variance intra-groupe}}$$

Un $F$ grand signale que les écarts **entre** groupes dépassent les fluctuations **à l'intérieur** des groupes : cela apporte des éléments contre l'égalité de toutes les moyennes.
<!-- /step -->

<!-- step:title="La décomposition de la variance" viz="AnalyseVariance" -->
Le cœur de l'ANOVA est une identité comptable : la variabilité **totale** des données se scinde exactement en deux morceaux additifs.

$$SC_{\text{totale}} = SC_{\text{inter}} + SC_{\text{intra}}$$

($SC$ = somme des carrés des écarts.) On divise chaque somme de carrés par ses degrés de liberté pour obtenir une variance moyenne (un « carré moyen », $CM$) :

$$F = \frac{CM_{\text{inter}}}{CM_{\text{intra}}} = \frac{SC_{\text{inter}} / (k-1)}{SC_{\text{intra}} / (N-k)}$$

où $k$ est le nombre de groupes et $N$ l'effectif total. On compare ce $F$ à la table de Fisher avec $\nu_1 = k-1$ et $\nu_2 = N-k$ degrés de liberté.

:::howto
**Comment lire le schéma.** Faites varier l'écart entre les moyennes des groupes. Quand les moyennes génératrices s'écartent, la part inter tend à augmenter et F peut franchir le seuil. La dispersion intra reste constante pour le même tirage. À séparation nulle, les moyennes observées varient encore et F n'est pas nécessairement égal à 1. Rééchantillonnez pour le constater.
:::
<!-- /step -->

<!-- step:title="Un exemple chiffré" -->
CRP (mg/L) sous trois doses, 5 patients par groupe :

- Dose faible : moyenne 12
- Dose moyenne : moyenne 9
- Dose forte : moyenne 6
- Moyenne générale : 9

Supposons les calculs conduisant à $SC_{\text{inter}} = 90$ et $SC_{\text{intra}} = 72$, avec $k = 3$ groupes et $N = 15$ sujets.

$$CM_{\text{inter}} = \frac{90}{k-1} = \frac{90}{2} = 45 \qquad CM_{\text{intra}} = \frac{72}{N-k} = \frac{72}{12} = 6$$

$$F = \frac{45}{6} = 7{,}5$$

Avec $\nu_1 = 2$ et $\nu_2 = 12$, le seuil à 5 % vaut environ **3,89**. Comme $7{,}5 > 3{,}89$, on rejette l'égalité : p ≈ 0,00771 sous les hypothèses classiques (indépendance, erreurs normales, variance commune).
<!-- /step -->

<!-- step:title="Ce que l'ANOVA dit… et ne dit pas" -->
L'ANOVA teste une hypothèse globale d'égalité des moyennes. Un F significatif apporte des éléments contre cette hypothèse, sans identifier les groupes différents ni démontrer un effet causal.

Pour identifier *quels* groupes diffèrent, on procède ensuite à des **comparaisons post-hoc** (tests de Tukey, de Bonferroni…), justement conçues pour maîtriser l'inflation du risque α. Le choix des contrastes et de leur contrôle d'erreur doit être prévu a priori :

:::key
Une ANOVA globale suivie de comparaisons corrigées est une stratégie. Un rejet global n'est pas un préalable universel aux contrastes planifiés ou aux procédures contrôlant déjà le risque familial. Évitez les comparaisons brutes choisies après observation. L'ANOVA classique suppose des observations indépendantes, des erreurs normales et une variance commune ; envisagez Welch pour des variances inégales, ou un modèle adapté aux mesures répétées.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Comparer 3 moyennes ou plus par des tests $t$ répétés **gonfle le risque α** (14 % pour 3 et ~40 % pour 10 si les tests sont indépendants et les hypothèses nulles vraies).
- L'**analyse de la variance** tranche d'un seul test la question « toutes les moyennes sont-elles égales ? ».
- Elle **décompose la variabilité totale** en une part **inter-groupes** (écart entre moyennes) et une part **intra-groupe** (bruit) : $SC_{\text{totale}} = SC_{\text{inter}} + SC_{\text{intra}}$.
- Statistique : $F = CM_{\text{inter}} / CM_{\text{intra}}$, comparée à la table de Fisher ($\nu_1 = k-1$, $\nu_2 = N-k$).
- Un F significatif apporte des éléments contre l'égalité globale, sans identifier les différences. Prévoir les contrastes et le contrôle de multiplicité.
<!-- /step -->
