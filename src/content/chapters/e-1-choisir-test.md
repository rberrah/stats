---
id: "e-1-choisir-test"
slug: "e-1-choisir-test"
title: "Choisir le bon test : l'arbre de décision"
description: "Une méthode en quatre questions pour passer de vos données au test adapté : nature des variables, nombre de groupes, appariement, normalité."
track: "section-E"
order: 51
duration: "12 min"
programItem: "E-1"
tags: ["choix du test", "arbre de décision", "test paramétrique", "test non paramétrique", "méthode"]
level: "beginner"
sources: ["altman", "student-1908", "pearson-1900", "mann-whitney-1947"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Vous comparez la pression artérielle moyenne (quantitative) entre trois groupes de traitement indépendants, avec des erreurs à peu près normales et une variance commune. Quel test choisir ?"
    options:
      - "Une analyse de variance (ANOVA à un facteur)"
      - "Trois tests t de Student, deux groupes à la fois"
      - "Un test de Kruskal-Wallis sur les trois groupes"
    correct: 0
  - prompt: "Deux petits groupes indépendants, distributions asymétriques. Si l'hypothèse visée est l'identité des distributions et que les observations sont échangeables sous H₀, quel test de rangs choisir ?"
    options:
      - "Utiliser un test t de Student, réputé robuste aux écarts"
      - "Utiliser le test de Mann-Whitney (non paramétrique)"
      - "Utiliser le test de Wilcoxon des rangs signés (apparié)"
    correct: 1
---

<!-- step:title="Le vrai problème n'est pas le calcul" -->
Une fois vos données recueillies, la difficulté n'est presque jamais de *faire* le test : un logiciel le calcule en une seconde. La difficulté est de choisir **lequel**. Un test t appliqué là où il fallait un χ², et toute la conclusion s'effondre, quelle que soit la propreté du calcul.

Bonne nouvelle : ce choix n'est pas affaire d'inspiration. Il suit une logique mécanique. Quatre questions orientent le choix, sans le déterminer mécaniquement : préciser l'estimand, l'hypothèse et le plan avant la méthode.

L'objectif de ce chapitre est de vous donner cet **arbre de décision** : une grille que vous pourrez dérouler devant n'importe quel énoncé, à l'examen comme au laboratoire.
<!-- /step -->

<!-- step:title="Les quatre questions qui décident de tout" -->
Avant de nommer un seul test, répondez dans l'ordre :

**Question 1 — Quelle est la nature des variables et l'estimand ?** Chaque variable est soit **qualitative** (une catégorie : malade/sain, groupe sanguin, guéri/non guéri), soit **quantitative** (un nombre mesuré : glycémie, taille, pression). Préciser aussi la quantité cible : différence de moyennes, comparaison de rangs, risque ou survie.

**Question 2 — Combien de groupes comparez-vous ?** Deux groupes, ou plus de deux ? Passer de deux à trois change le test (le test t devient une ANOVA).

**Question 3 — Les groupes sont-ils indépendants ou appariés ?** *Indépendants* : deux ensembles de sujets différents (traités vs témoins). *Appariés* : les mêmes sujets mesurés deux fois (avant/après), ou des paires naturelles (jumeaux, cas-témoins appariés). L'appariement change le test.

**Question 4 — Quelles hypothèses et quelle méthode d'inférence ?** Examiner indépendance, variance, distribution des erreurs ou différences, effectif et données manquantes. Les tests de rangs ne testent pas en général la même hypothèse que les tests de moyennes.

:::key
Nature et estimand → comparaisons → plan et dépendance → hypothèses et inférence. Préspécifier l'analyse ; les diagnostics évaluent son adéquation, pas la significativité.
:::
<!-- /step -->

<!-- step:title="Branche A — comparer des fréquences (variables qualitatives)" -->
Vos données sont des **effectifs** dans des catégories : combien de guéris et de non-guéris dans chaque groupe. On travaille sur des effectifs et proportions ; une moyenne d'indicateurs codés 0/1 est précisément une proportion.

- **Comparer un pourcentage observé à une valeur théorique**, ou **deux pourcentages** issus de grands échantillons : c'est l'**écart-réduit** (comparaison de proportions). Exemple : le taux de complications de 8 % de votre service diffère-t-il du taux national de 5 % ?
- **Comparer des répartitions dans un tableau de contingence** (deux variables qualitatives croisées) : c'est le **test du χ²**. Exemple : la répartition guéri/non-guéri dépend-elle du traitement reçu ? Le χ² d'indépendance répond.
- Pour un tableau 2×2 indépendant à faibles effectifs attendus, envisager Fisher ; pour les grands tableaux, méthode exacte ou simulée adaptée. Pour deux mesures binaires appariées, utiliser McNemar.

:::note
L'écart-réduit sur deux proportions et le χ² à deux cases par deux cases sont deux visages du même calcul : pour le z bilatéral avec proportion commune et Pearson 2×2 sans correction, on a la relation $\chi^2 = z^2$. Choisir l'un ou l'autre est surtout une question d'habitude.
:::
<!-- /step -->

<!-- step:title="Branche B — comparer des moyennes (variable quantitative selon des groupes)" -->
Ici, une variable **quantitative** (la mesure) est comparée entre des **groupes** définis par une variable qualitative. On compare des moyennes. Le sous-arbre dépend du nombre de groupes, de l'appariement et de la normalité.

**Deux groupes :**

- Indépendants, contraste de moyennes → **Welch** souvent raisonnable ; Student avec variance commune si justifiée. La normalité importe pour l'inférence exacte à petit effectif.
- Appariés, contraste de moyennes → **test t apparié**, sur les différences, avec paires indépendantes et normalité des différences pour l'inférence exacte.
- Contraste de rangs → **Mann-Whitney** (groupes indépendants, distributions identiques sous H₀), **Wilcoxon signé** (différences indépendantes et symétrie). Ce ne sont pas automatiquement des tests de moyennes.

**Trois groupes ou plus :**

- Moyennes indépendantes → ANOVA classique sous ses hypothèses (F, rapport des carrés moyens inter/intra), ou Welch ANOVA pour des variances inégales.
- Contraste global de rangs → Kruskal-Wallis sous ses hypothèses. Mesures répétées et grappes nécessitent un modèle tenant compte de la dépendance.

:::pitfall
Comparer trois groupes en enchaînant trois tests t (A vs B, A vs C, B vs C) gonfle mécaniquement le risque de faux positif : les tests sont généralement dépendants et le risque familial n'est pas une simple somme. Prévoir un test global ou des contrastes avec contrôle approprié de la multiplicité.
:::
<!-- /step -->

<!-- step:title="Branche C — lier deux variables quantitatives" -->
Aucun groupe à comparer : vous avez deux mesures numériques sur chaque sujet (par exemple l'âge et la pression artérielle) et vous voulez savoir si elles **varient ensemble**.

- Association linéaire → **coefficient de corrélation** de Pearson $r$, et sa **régression** linéaire associée lorsqu'on veut prédire une variable à partir de l'autre.
- Association de rangs, notamment monotone, ou variable **ordinale** → **corrélation de Spearman** $r_s$, qui travaille sur les rangs et non sur les valeurs brutes.

:::recall
Corrélation et régression répondent à deux questions distinctes. La **corrélation** mesure la *force* du lien (les deux variables jouent un rôle symétrique). La **régression** modélise et *prédit* l'une à partir de l'autre (elles ne sont plus interchangeables). La régression accepte aussi bien des prédicteurs observés qu'assignés ; la prédiction nécessite une validation.
:::
<!-- /step -->

<!-- step:title="L'arbre complet en un coup d'œil" -->
Le tableau condense tout l'arbre. Lisez-le de gauche à droite : la nature des variables fixe la ligne, les colonnes affinent selon le nombre de groupes et les conditions.

| Situation | Quantité cible | Méthodes candidates |
|---|---|---|
| 1 proportion vs référence | Proportion | Score/z ou binomial exact |
| 2 proportions indépendantes | Égalité des risques | z / Pearson 2×2 ou Fisher |
| Binaire apparié | Changement marginal | McNemar |
| Répartitions croisées | Indépendance | Pearson χ² ou méthode exacte/simulée adaptée |
| 2 groupes indépendants, quantitatif | Moyennes / rangs | Welch (Student si justifié) / Mann-Whitney |
| 2 groupes appariés, quantitatif | Moyenne des différences / localisation symétrique | t apparié / Wilcoxon signé |
| ≥ 3 groupes indépendants | Moyennes / rangs | ANOVA ou Welch / Kruskal-Wallis |
| 2 quantitatives liées | Association linéaire / de rangs | Pearson / Spearman |
| Survie avec censure | Contraste de survie | Kaplan-Meier, log-rank, modèle de survie adapté |

:::key
Trois grandes portes d'entrée selon les variables : **qualitatif ↔ qualitatif** (écart-réduit, χ²) ; **quantitatif selon des groupes** (t, ANOVA, ou Mann-Whitney / Wilcoxon / Kruskal-Wallis) ; **quantitatif ↔ quantitatif** (corrélation / régression, Spearman). Le choix dépend de l'estimand, du plan et des hypothèses ; rapporter effet et incertitude.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Le choix du test se décide en **quatre questions ordonnées** : nature et estimand → comparaisons → plan et dépendance → hypothèses.
- **Deux qualitatives** : écart-réduit pour comparer des proportions, **χ²** pour croiser des répartitions (Fisher si petits effectifs).
- **Quantitatif comparé entre groupes** : **test t** (2 groupes), **ANOVA / F** (≥ 3 groupes) pour les moyennes sous hypothèses adaptées ; Mann-Whitney, Wilcoxon et Kruskal-Wallis répondent à des questions de rangs distinctes.
- **Deux quantitatives liées** : **corrélation / régression** de Pearson, ou **Spearman** sur les rangs si les données s'y prêtent mal.
- L'appariement (mêmes sujets, paires) impose sa version dédiée : t apparié, Wilcoxon.
- Un test paramétrique mal choisi ne se rattrape pas par un beau calcul : **le choix du test précède le calcul**.
<!-- /step -->
