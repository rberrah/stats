---
id: "g-2-risque-relatif-odds-ratio"
slug: "g-2-risque-relatif-odds-ratio"
title: "Mesurer un risque : risque relatif, odds ratio, NNT"
description: "À partir d'un tableau 2 × 2 : risques, risque relatif, odds ratio, réductions absolue et relative, et nombre de sujets à traiter."
track: "section-G"
order: 62
duration: "14 min"
programItem: "G-2"
tags: ["risque relatif", "odds ratio", "réduction du risque", "NNT", "tableau 2x2"]
level: "intermediate"
sources: ["laupacis-nnt", "rothman", "altman"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Un traitement fait passer le risque d'événement de 12 % à 8 %. La réduction relative du risque (RRR) est de :"
    options:
      - "4 %"
      - "33 %"
      - "50 %"
    correct: 1
  - prompt: "Pour une réduction absolue du risque positive, le NNT se calcule comme :"
    options:
      - "1 divisé par la réduction absolue du risque"
      - "1 divisé par la réduction relative du risque"
      - "1 divisé par le risque relatif du traitement"
    correct: 0
  - prompt: "L'odds ratio est une bonne approximation du risque relatif surtout quand :"
    options:
      - "l'échantillon total est très grand dans les deux groupes"
      - "l'événement étudié est rare dans les deux groupes"
      - "les deux groupes comparés ont exactement la même taille"
    correct: 1
---

<!-- step:title="Deux groupes, combien d'événements ?" -->
**Question scientifique :** une intervention réduit-elle suffisamment le risque d'infarctus pour que son effet soit pertinent, et comment communiquer ce résultat ? Commençons par un essai fictif sur cinq ans, avec suivi complet et issue binaire. L'objectif est de distinguer l'ampleur de l'effet de sa significativité. Dans un essai réel, définir d'abord population, comparateur, critère et horizon.

| | Infarctus | Pas d'infarctus | Total |
|---|---|---|---|
| Traitement | 80 | 920 | 1 000 |
| Placebo | 120 | 880 | 1 000 |

Les risques cumulés observés sont

$$R_T=\dfrac{80}{1000}=0{,}08,\qquad R_C=\dfrac{120}{1000}=0{,}12$$

soit 8 % et 12 % à cinq ans. Une proportion brute d'événements n'est pas toujours une estimation adaptée du risque à échéance fixe en présence de suivi incomplet ou d'événements concurrents.
<!-- /step -->

<!-- step:title="Risque relatif et odds ratio" -->
Le **risque relatif** est

$$RR=\dfrac{R_T}{R_C}=\dfrac{0{,}08}{0{,}12}\approx0{,}667$$

Le risque observé sous traitement vaut environ deux tiers du risque de référence. RR=1 indique l'égalité des risques, RR>1 un risque supérieur, RR<1 un risque inférieur. L'interprétation causale requiert un plan et des hypothèses appropriés.

La **cote** est le rapport probabilité d'événement / probabilité de non-événement :

$$\text{cote}_T=\dfrac{80}{920}\approx0{,}087,\qquad\text{cote}_C=\dfrac{120}{880}\approx0{,}136$$

$$OR=\dfrac{80/920}{120/880}=\dfrac{80\times880}{120\times920}\approx0{,}638$$

Pour les cases a,b,c,d lues par ligne, OR=ad/bc. Les rapports requièrent des dénominateurs non nuls ; des cellules nulles peuvent imposer une inférence adaptée.
<!-- /step -->

<!-- step:title="Réduction absolue et réduction relative" viz="RiskContrast" -->
La **réduction relative du risque** vaut

$$RRR=1-RR\approx0{,}333=33{,}3\,\%$$

La **réduction absolue du risque** vaut

$$RRA=R_C-R_T=0{,}12-0{,}08=0{,}04$$

soit quatre points de pourcentage. Dans le graphique, fixez le RR à 0,50 puis faites passer le risque de référence de 2 % à 40 %. Les réductions absolues sont respectivement de 1 et 20 points : le même effet relatif ne garantit pas le même bénéfice absolu.

:::pitfall
Passer de 2 % à 1 % ou de 40 % à 20 % donne une RRR de 50 %, mais une RRA de 1 et 20 points. Rapporter les deux mesures avec incertitude, horizon et risque de base.
:::
<!-- /step -->

<!-- step:title="Le nombre de sujets à traiter (NNT)" -->
Lorsque la réduction absolue estimée est positive,

$$NNT=\dfrac{1}{RRA}=\dfrac{1}{0{,}04}=25$$

Cela estime un infarctus de moins en moyenne pour 25 personnes assignées au traitement plutôt qu'au placebo sur cinq ans, sous l'interprétation causale et dans la population de cet essai fictif. Ce n'est pas une garantie pour 25 individus. Arrondir un NNT positif non entier au supérieur pour la communication, en conservant l'estimation non arrondie pour l'analyse.

:::key
Le NNT dépend du risque de base, du suivi, du comparateur et de l'effet. Un NNT plus faible indique un bénéfice absolu supérieur pour cette issue dans des conditions comparables, pas une supériorité thérapeutique universelle. Tenir compte des risques, coûts et incertitudes. Si l'IC de la différence traverse zéro, son inverse est discontinu via l'infini : ne pas rapporter un IC fini unique trompeur. Une augmentation du risque peut être exprimée par le nombre nécessaire pour nuire.
:::
**Exemple publié à J28 :** dans RECOVERY (PMID 32678530), les effectifs agrégés donnent une RRA brute de 2,7798 points (IC95 % de Wald : 0,5613 à 4,9982 points). Puisque les deux bornes sont positives, l'inverse échange leur ordre : NNT ponctuel ≈ 35,97 ; intervalle continu ≈ [20,01 ; 178,16]. Divisez par les proportions, pas par les points de pourcentage. L'incertitude est asymétrique et ces estimations ne sont pas celles du rapport de taux ajusté. L'exercice associé vous fait calculer les deux bornes ; voir aussi [la mise en pratique](../../practice/#recovery-nnt-practice) et [l’illustration interactive de l’inverse](../../practice/#nnt-reciprocal), notamment lorsque l’intervalle traverse zéro.

<!-- /step -->

<!-- step:title="Quand l'odds ratio colle au risque relatif" -->
Pour un événement rare dans les deux groupes, cotes et risques sont proches, donc OR et RR bruts aussi. Pour des risques de 60 % et 40 % :

$$RR=\dfrac{0{,}60}{0{,}40}=1{,}5,\qquad OR=\dfrac{0{,}60/0{,}40}{0{,}40/0{,}60}=2{,}25$$

Lorsque les deux risques sont strictement entre zéro et un, l'OR brut est plus éloigné de 1 que le RR brut, sauf égalité. Cela ne s'étend pas à la comparaison d'effets ajustés différents.

Une étude cas-témoins classique ne permet pas directement d'estimer les risques absolus, car la fraction de cas est fixée par le plan. L'OR peut estimer un rapport de cotes exposition-maladie sous un échantillonnage approprié ; l'échantillonnage par densité d'incidence peut viser un rapport de taux sans hypothèse de maladie rare. Les OR ajustés sont également non collapsibles.
<!-- /step -->

<!-- step:title="À retenir" -->
**Transfert vers une étude réelle :** RECOVERY a publié 482 décès sur 2 104 patients assignés à la dexaméthasone et 1 110 sur 4 321 assignés aux soins usuels, à 28 jours ([article, PMID 32678530](https://pubmed.ncbi.nlm.nih.gov/32678530/)). À partir de ces effectifs, le RR brut est ≈ 0,892 et la différence traitement − contrôle ≈ −2,78 points. Le rapport de taux ajusté sur l'âge publié est 0,83 [0,75–0,93] : il ne s'agit pas du même estimand. Les effectifs ne reconstruisent ni les temps d'événements ni la censure. Vérifiez le calcul et l'incertitude dans le Game et l'outil 2 × 2 ; distinguez résultat global, sous-groupes et pertinence clinique.

- Définir issue, horizon temporel, comparateur et population cible.
- RR compare les risques, OR les cotes ; 1 indique l'égalité sur l'échelle considérée, pas la preuve d'une absence d'effet causal.
- RRR=1−RR ; RRA=risque de référence moins risque traité. Rapporter les deux avec incertitude.
- NNT positif=1/RRA, bénéfice absolu moyen sur l'horizon spécifié.
- OR brut et RR brut sont proches pour un événement rare dans les deux groupes ; l'interprétation cas-témoins dépend du plan.
<!-- /step -->
