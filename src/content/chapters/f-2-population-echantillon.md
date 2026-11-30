---
id: "f-2-population-echantillon"
slug: "f-2-population-echantillon"
title: "Population et échantillon : le schéma de l'urne"
description: "La population qu'on veut connaître, l'échantillon qu'on observe, et le tirage au sort qui relie les deux : le modèle fondateur de l'inférence."
track: "section-F"
order: 2
duration: "10 min"
programItem: "F-2"
tags: ["population", "échantillon", "paramètre", "estimation", "urne"]
level: "beginner"
sources: ["schwartz", "cochran-sampling", "sackett-bias"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Dans le vocabulaire statistique, la vraie proportion de porteurs d'un gène dans toute la population française est :"
    options:
      - "Un paramètre : une valeur fixe mais inconnue"
      - "Une estimation : elle change à chaque échantillon"
      - "Une variable aléatoire sans valeur définie"
    correct: 0
  - prompt: "Pourquoi le tirage au sort de l'échantillon est-il si important ?"
    options:
      - "Les probabilités d'inclusion connues permettent une inférence adaptée au plan et de quantifier l'incertitude"
      - "Il garantit à l'échantillon une taille largement suffisante"
      - "Il supprime la variabilité biologique entre les individus"
    correct: 0
---

<!-- step:title="On veut connaître un tout, on n'observe qu'une partie" -->
On souhaite estimer la proportion de nouveau-nés porteurs d'un variant dans une région pendant une période définie. Tester tous les nouveau-nés éligibles peut être impraticable : on observe par exemple 200 sujets.

L'inférence généralise de l'échantillon à une population cible définie, sous un plan de sondage ou un modèle approprié. L'échantillon ne reflète pas nécessairement exactement la population.
<!-- /step -->

<!-- step:title="Population et échantillon : deux mondes à ne pas confondre" -->
La **population cible** comprend les individus concernés par la question, définis par les critères d'éligibilité, le lieu et la période. Elle peut aussi être conceptuelle (futurs patients éligibles). L'**échantillon** comprend les individus observés.

En inférence fréquentiste, le paramètre p est fixe mais inconnu. L'estimateur $\hat p$ est une fonction de l'échantillon aléatoire ; avec 24 porteurs sur 200, sa réalisation, l'estimation, vaut 0,12.

:::key
Le paramètre décrit la population. L'estimateur fluctue d'un échantillon à l'autre ; sa réalisation est connue dans l'échantillon observé. L'inférence utilise les propriétés d'échantillonnage de l'estimateur.
:::
<!-- /step -->

<!-- step:title="Le schéma de l'urne" -->
Une urne contient des boules rouges et blanches, avec une fraction p de rouges. Tirons 200 boules indépendamment avec remise, ou utilisons l'approximation d'une grande population. Supposons 24 rouges : $\hat p=24/200=0{,}12$.

En répétant le tirage, on peut obtenir 27, 21 ou 30 rouges, sans changement du vrai p : c'est la **fluctuation d'échantillonnage**.

:::note
L'urne est un modèle idéalisé. Des tirages indépendants de probabilité constante donnent un comptage binomial. Sans remise dans une population finie, le modèle est hypergéométrique et peut nécessiter une correction de population finie. Un sondage réel peut comporter des probabilités inégales et des grappes.
:::
<!-- /step -->

<!-- step:title="Mesurer la fluctuation : l'écart-réduit" viz="EcartReduit" -->
Pour des observations de Bernoulli indépendantes de probabilité commune p, l'erreur standard de la proportion observée est

$$\sigma_{\hat p}=\sqrt{\dfrac{p(1-p)}{n}}$$

Pour p=0,12 et n=200, elle vaut environ 0,02298, soit 2,30 points de pourcentage. Si 0<p<1, l'écart standardisé est

$$z=\dfrac{\hat p-p}{\sigma_{\hat p}}$$

z=2 indique deux erreurs standard au-dessus de la référence. Sa probabilité de queue dépend de la loi de référence ; l'approximation normale requiert des conditions adaptées.

:::recall
La standardisation exprime l'écart relativement à la fluctuation attendue sous le modèle spécifié. Elle ne corrige pas un biais de sélection.
:::
<!-- /step -->

<!-- step:title="Représentativité : le tirage au sort n'est pas un détail" -->
Le sondage aléatoire simple donne à chaque individu la même probabilité d'inclusion. D'autres plans probabilistes utilisent des probabilités inégales mais connues ; pondérations et estimations de variance adaptées permettent alors l'inférence. Un tirage au sort ne garantit pas la représentativité parfaite de chaque échantillon réalisé. Couverture, non-réponse et mesure restent importantes.

:::pitfall
Interroger des personnes à la sortie d'un bureau de tabac peut surreprésenter les fumeurs. Un grand échantillon biaisé peut donner un intervalle trompeusement étroit. L'effectif améliore la précision d'échantillonnage, pas automatiquement le biais. Une inférence sur échantillon non probabiliste requiert des hypothèses supplémentaires justifiées.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Définir la population cible, l'éligibilité et la période.
- Distinguer paramètre, estimateur aléatoire et estimation observée.
- L'urne à tirages indépendants illustre la fluctuation binomiale.
- Sous Bernoulli indépendant, $\sigma_{\hat p}=\sqrt{p(1-p)/n}$ ; la fluctuation diminue avec n.
- Le sondage probabiliste soutient l'inférence, mais représentativité et biais dépendent aussi de la couverture, de la non-réponse, de la mesure et du plan.
<!-- /step -->
