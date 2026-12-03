---
id: "g-3-test-diagnostique"
slug: "g-3-test-diagnostique"
title: "Évaluer un test diagnostique : sensibilité, spécificité, VPP/VPN"
description: "Se et Sp conditionnent sur le statut ; VPP et VPN conditionnent sur le résultat. Prévalence, spectre et seuil influencent l'interprétation."
track: "section-G"
order: 63
duration: "14 min"
programItem: "G-3"
tags: ["sensibilité", "spécificité", "valeur prédictive", "prévalence", "rapport de vraisemblance"]
level: "intermediate"
sources: ["deeks-altman-lr", "altman", "ancelle", "stard-2015"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "La sensibilité d'un test est la probabilité que :"
    options:
      - "un sujet réellement malade ait un test positif"
      - "un sujet ayant un test positif soit réellement malade"
      - "un sujet réellement sain ait un test négatif"
    correct: 0
  - prompt: "À sensibilité et spécificité informatives non dégénérées fixées, si la prévalence de la maladie diminue, la valeur prédictive positive (VPP) :"
    options:
      - "augmente"
      - "reste identique"
      - "diminue"
    correct: 2
  - prompt: "Un rapport de vraisemblance positif (LR+) élevé indique qu'un test positif :"
    options:
      - "ne modifie quasiment pas la probabilité de maladie"
      - "multiplie fortement la cote pré-test de maladie"
      - "dépend surtout de la prévalence de la maladie testée"
    correct: 1
---

<!-- step:title="Aucun test n'est parfait" -->
Un test diagnostique binaire est comparé à un standard de référence approprié.

| | Malade | Non-malade |
|---|---|---|
| Positif | Vrai positif (VP) | Faux positif (FP) |
| Négatif | Faux négatif (FN) | Vrai négatif (VN) |

Les FN peuvent retarder le diagnostic, les FP conduire à des examens supplémentaires. Le standard de référence peut lui-même être imparfait. Examiner le plan, la vérification et le spectre clinique.
<!-- /step -->

<!-- step:title="Sensibilité et spécificité : les qualités du test" -->
La **sensibilité** et la **spécificité** conditionnent sur le statut de référence :

$$Se=\dfrac{VP}{VP+FN},\qquad Sp=\dfrac{VN}{VN+FP}$$

Se est la probabilité de résultat positif parmi les malades ; Sp celle de résultat négatif parmi les non-malades.

Ces probabilités ne sont pas des propriétés universellement fixes. Elles peuvent varier selon le seuil, la sévérité, le spectre clinique, la mesure et le standard de référence. Une sensibilité élevée ne garantit pas à elle seule qu'un résultat négatif exclut la maladie ; une spécificité élevée ne garantit pas qu'un positif la confirme. Les probabilités post-test dépendent du risque initial et des deux mesures.
<!-- /step -->

<!-- step:title="Valeurs prédictives : ce que vaut un résultat" viz="TestDiagnostique" -->
:::howto
Le graphique répartit une population simulée selon la maladie puis le résultat. Varier la prévalence en maintenant Se et Sp fixes modifie la composition des groupes positifs et négatifs, donc les valeurs prédictives. C'est un scénario de transport sous hypothèse d'exactitude inchangée, pas une validation dans une nouvelle population.
:::

La **VPP** et la **VPN** conditionnent sur le résultat :

$$VPP=\dfrac{VP}{VP+FP},\qquad VPN=\dfrac{VN}{VN+FN}$$

Les valeurs prédictives dépendent de la population et du contexte de test, notamment de la prévalence. Si un dénominateur est nul, la probabilité correspondante n'est pas estimable à partir du tableau.
<!-- /step -->

<!-- step:title="Le point clé : la VPP dépend de la prévalence" -->
Supposons Se=90 % et Sp=95 %, maintenues dans deux populations hypothétiques de 1 000 personnes.

À 10 % de prévalence : 100 malades, 900 non-malades ; nombres attendus VP=90, FN=10, VN=855, FP=45.

$$VPP=\dfrac{90}{90+45}=0{,}6667$$

À 1 % : 10 malades, 990 non-malades ; nombres attendus VP=9, FN=1, VN=940{,}5, FP=49{,}5 (les nombres fractionnaires sont des espérances, non des patients observés).

$$VPP=\dfrac{9}{9+49{,}5}=0{,}1538$$

:::key
À Se/Sp constantes, une baisse de prévalence diminue la VPP pour un test informatif non dégénéré. Le même test donne ici 66,7 % ou 15,4 %. La nécessité de confirmer dépend de la probabilité post-test, des conséquences et du parcours clinique validé. Ne pas supposer automatiquement Se et Sp transportables.
:::

Dans le cas Wisconsin, le seuil 15 donne Se=75,94 % et Sp=96,36 % (212 observations malignes, 357 bénignes). À 10 % de prévalence hypothétique, les nombres attendus pour 1 000 personnes sont environ 76 VP, 24 FN, 33 FP et 867 VN. Une prévalence de 1 % modifie ces valeurs, sans modifier la ROC sous hypothèse de transport. Les données de cytoponction ne représentent pas un dépistage en population générale ; comparez les scénarios dans le Game.
<!-- /step -->

<!-- step:title="Les rapports de vraisemblance" -->
Les rapports de vraisemblance comparent les probabilités d'un résultat selon le statut :

$$LR^+=\dfrac{Se}{1-Sp},\qquad LR^-=\dfrac{1-Se}{Sp}$$

Ici,

$$LR^+=\dfrac{0{,}90}{0{,}05}=18,\qquad LR^-=\dfrac{0{,}10}{0{,}95}\approx0{,}1053$$

Convertir la probabilité pré-test p en cote p/(1−p), multiplier par le LR du résultat, puis reconvertir la cote post-test o en probabilité o/(1+o). Pour un résultat positif à p=1 %, la probabilité post-test vaut 15,4 %, malgré LR+=18.

Les repères LR+>10 ou LR−<0,1 sont des heuristiques, pas des seuils universels de décision. Tenir compte de la probabilité initiale, de l'incertitude et des conséquences. Les LR peuvent aussi varier avec le spectre clinique et les conditions de mesure, via Se/Sp.
<!-- /step -->

<!-- step:title="À retenir" -->
- VP, FP, FN et VN comparent le test à un standard de référence.
- Se et Sp conditionnent sur le statut ; leur transport doit être justifié.
- VPP et VPN conditionnent sur le résultat et dépendent de la prévalence et de l'exactitude.
- Les LR multiplient les cotes pré-test, pas directement les probabilités.
- Évaluer incertitude, seuil, spectre et conséquences cliniques avant toute décision.
<!-- /step -->
