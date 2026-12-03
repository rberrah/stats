---
id: "g-1-interpreter-sondage"
slug: "g-1-interpreter-sondage"
title: "Interpréter un sondage : marge d'erreur et taille d'échantillon"
description: "Ce que signifie « ± 3 points », pourquoi la précision suit 1/√n, et pourquoi un gros échantillon mal recruté reste faux."
track: "section-G"
order: 61
duration: "12 min"
programItem: "G-1"
tags: ["sondage", "marge d'erreur", "intervalle de confiance", "taille d'échantillon", "biais de sélection"]
level: "beginner"
sources: ["cochran-sampling", "wilson-1927", "sackett-bias", "brown-cai-dasgupta-2001"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Un sondage donne 52 % sur 1 000 personnes, avec marge approximative à 95 % de ± 3 points. Cela signifie que :"
    options:
      - "l'IC approximatif est [49 % ; 55 %], avec couverture nominale de 95 % sous les hypothèses"
      - "il y a environ 3 % de risque que le résultat du sondage soit faux"
      - "les 3 points mesurent l'écart-type des réponses individuelles"
    correct: 0
  - prompt: "Pour diviser par deux la marge d'erreur d'un sondage, il faut environ :"
    options:
      - "doubler le nombre de personnes interrogées"
      - "quadrupler le nombre de personnes interrogées"
      - "interroger deux fois moins de personnes"
    correct: 1
  - prompt: "Un sondage en ligne recueille 50 000 réponses spontanées. Sa principale faiblesse est :"
    options:
      - "une marge d'erreur bien trop grande malgré l'effectif"
      - "un risque d'autosélection et de non-représentativité"
      - "un effectif encore trop faible pour être fiable"
    correct: 1
---

<!-- step:title="Un chiffre de sondage n'est jamais un point" -->
« 52 % des répondants sont favorables à la mesure. » Ce chiffre décrit un échantillon, non la population cible entière. Un autre échantillon obtenu au même moment selon le même plan pourrait donner 50 % ou 54 %.

Un intervalle de confiance quantifie l'incertitude d'échantillonnage sous hypothèses. Il ne couvre pas automatiquement la non-réponse, les erreurs de couverture, la formulation des questions ou les évolutions d'opinion. Rapporter l'estimation, sa marge et le plan de recrutement.
<!-- /step -->

<!-- step:title="La marge d'erreur, ou pourquoi 1/√n" -->
Pour des observations de Bernoulli indépendantes, l'IC de **Wald** approximatif à 95 % de la proportion observée f a pour demi-largeur :

$$m=1{,}96\sqrt{\dfrac{f(1-f)}{n}}$$

:::recall
Le quantile normal à 97,5 % vaut environ 1,96, laissant 2,5 % dans chaque queue. La couverture de 95 % est nominale ; la couverture réelle peut différer. Pour 90 % et 99 %, les quantiles valent environ 1,645 et 2,576. Voir A-1 et A-3 ; Wilson a souvent une meilleure couverture que Wald.
:::

Le produit f(1−f) atteint son maximum 0,25 en f=0,5. La demi-largeur maximale de Wald pour n donné vaut

$$m_{\max}=\dfrac{0{,}98}{\sqrt n}\approx\dfrac{1}{\sqrt n}$$

Avec 1 000 observations,

$$m_{\max}=\dfrac{0{,}98}{\sqrt{1000}}\approx0{,}0310$$

soit environ ±3,1 points de pourcentage. C'est une approximation pour un échantillonnage indépendant, pas une marge universelle pour tous les sondages.
<!-- /step -->

<!-- step:title="Ce que « ± 3 points » veut vraiment dire" viz="IntervalleConfiance" -->
:::howto
Le graphique simule les mêmes échantillons répétés pour les IC de Wald et Wilson ; sélectionnez la méthode affichée. La couverture exacte sous le modèle binomial est calculée séparément de la fraction observée sur 25 simulations. Chaque trait représente un échantillon ; la ligne verticale est la vraie proportion simulée. Compter les intervalles qui la contiennent : la fraction réalisée fluctue et la couverture réelle peut s'écarter de 95 %, notamment près de 0 ou 1. Augmenter n pour observer la réduction typique des largeurs.
:::

Pour f=0,52 et n=1 000, l'IC de Wald est environ [48,90 % ; 55,10 %], arrondi à [49 % ; 55 %]. Le niveau de confiance concerne la couverture du procédé, pas une probabilité a posteriori du paramètre fixe.

L'intervalle contient 50 % : le test bilatéral correspondant ne rejette pas l'égalité à 50 % au seuil de 5 %. Cela ne démontre pas l'absence de majorité. Comparer deux estimations nécessite l'erreur standard de leur différence, incluant la covariance si elles proviennent du même échantillon. Le chevauchement de deux IC n'est pas un test général de différence.
<!-- /step -->

<!-- step:title="Combien de personnes pour quelle précision ?" -->
Pour planifier une demi-largeur de Wald m sous échantillonnage indépendant et p=0,5 :

$$n\ge\dfrac{0{,}98^2}{m^2}\approx\dfrac{1}{m^2}$$

Arrondir au supérieur.

| Effectif | Demi-largeur maximale approximative à 95 % |
|---|---|
| 400 | ±4,9 points |
| 1 000 | ±3,1 points |
| 2 500 | ±2,0 points |
| 10 000 | ±0,98 point |

:::key
Diviser la demi-largeur cible par deux multiplie approximativement n par quatre, toutes choses égales. Grappes, pondérations et non-réponse peuvent modifier le recrutement nécessaire. Une correction de population finie peut être nécessaire si la fraction sondée est importante.
:::
<!-- /step -->

<!-- step:title="Le piège qui compte vraiment : la représentativité" -->
La marge d'échantillonnage reflète la fluctuation aléatoire sous un modèle ou plan probabiliste, pas le biais systématique.

:::pitfall
Un sondage volontaire en ligne peut obtenir 50 000 réponses et surreprésenter les personnes motivées. La marge de Wald serait d'environ 0,44 point pour un échantillon aléatoire indépendant hypothétique ; attribuer cette marge à un échantillon autosélectionné sans hypothèses justifiées est trompeur.
:::

Le sondage Literary Digest de 1936 illustre ce problème : des millions de bulletins retournés n'ont pas permis de prédire l'élection présidentielle américaine. Couverture et participation volontaire posaient problème. Pondérations et quotas peuvent corriger certains déséquilibres mesurés, sans garantir l'absence de biais. Documenter le cadre de sondage, la réponse, les pondérations et les hypothèses.
<!-- /step -->

<!-- step:title="À retenir" -->
- Rapporter estimation, incertitude et plan de sondage.
- Sous échantillonnage indépendant, la demi-largeur maximale approximative de Wald à 95 % vaut $0{,}98/\sqrt n$.
- Le niveau de confiance caractérise le procédé ; le chevauchement des IC ne constitue pas un test universel.
- Diviser la marge par deux nécessite environ quatre fois plus d'information.
- Distinguer précision d'échantillonnage et biais de sélection.
<!-- /step -->
