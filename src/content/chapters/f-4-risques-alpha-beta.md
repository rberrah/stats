---
id: "f-4-risques-alpha-beta"
slug: "f-4-risques-alpha-beta"
title: "Deux façons de se tromper : les risques α et β"
description: "Le tableau décision × réalité, le risque α de crier au loup, le risque β de rater une vraie différence, la puissance et le rôle décisif de l'effectif."
track: "section-F"
order: 4
duration: "11 min"
programItem: "F-4"
tags: ["risque alpha", "risque beta", "puissance", "effectif", "erreur"]
level: "beginner"
sources: ["neyman-pearson-1933", "altman-bland-nonsig", "sterne-smith", "altman"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Le contraste vrai diffère de zéro, mais un test de supériorité valide ne rejette pas H0. De quelle erreur s'agit-il ?"
    options:
      - "Une erreur de deuxième espèce (risque β) : on rate un effet réel"
      - "Une erreur de première espèce (risque α) : on crie au loup à tort"
      - "Un simple manque de puissance, sans réelle erreur de décision"
    correct: 0
  - prompt: "À α, effet cible, variance et plan autrement fixés, qu'est-ce qui augmente généralement la puissance d'un test de moyennes ?"
    options:
      - "Augmenter l'effectif de l'échantillon"
      - "Diminuer le risque α en dessous de 0,01"
      - "Répéter le test jusqu'à obtenir p < 0,05"
    correct: 0
---

<!-- step:title="Se tromper, mais de deux manières" -->
Un test peut rejeter une hypothèse nulle vraie ou ne pas rejeter une hypothèse nulle fausse. Ce sont deux erreurs distinctes. Un détecteur de fumée illustre cette distinction : fausse alerte sans feu, ou feu non détecté. Modifier le seuil arbitre entre les deux risques pour un dispositif fixé. Un test statistique requiert lui aussi un plan et une règle explicites.
<!-- /step -->

<!-- step:title="Le tableau 2×2 : décision contre réalité" viz="RisquesAlphaBeta" -->
Croisons la décision avec l'état du paramètre :

| Décision | H₀ vraie | Alternative spécifiée vraie |
|---|---|---|
| Non-rejet de H₀ | Non-rejet correct | Erreur de deuxième espèce |
| Rejet de H₀ | Erreur de première espèce | Rejet correct |

Pour un test valide, la probabilité d'erreur de première espèce sous H₀ est au plus le niveau nominal $\alpha$. Le risque $\beta$ est évalué à une alternative spécifiée. La puissance vaut $1-\beta$. Ce sont des probabilités en échantillonnages répétés, non des probabilités d'erreur attachées à une conclusion individuelle.
<!-- /step -->

<!-- step:title="Comment lire le schéma" -->
:::howto
Le schéma montre deux lois normales de référence pour un test unilatéral à droite, sous H₀ et sous une alternative spécifiée. La ligne verticale est le seuil. Le déplacer vers la droite diminue α (aire de H₀ à droite) et augmente β (aire de H₁ à gauche). Augmenter la séparation standardisée à seuil fixé laisse α inchangé et diminue β. Une séparation accrue permet ensuite de choisir un seuil réduisant les deux risques. Ce schéma ne représente pas une région de rejet bilatérale.
:::
<!-- /step -->

<!-- step:title="L'antagonisme α / β" -->
À plan et famille de tests fixés, un seuil plus strict réduit les faux rejets mais augmente généralement β à l'alternative choisie. Abaisser α de 0,05 à 0,01 rend le rejet plus difficile et réduit généralement la puissance à cette alternative.

Un seuil plus permissif augmente les probabilités de rejet sous H₀ comme sous H₁. Le choix dépend des conséquences des erreurs et de la question étudiée.

:::pitfall
Un α plus faible n'est pas universellement préférable. Ne pas le modifier après observation des résultats. Préspécifier le seuil, l'alternative et la multiplicité ; le contrôle d'erreur dépend de la procédure entière.
:::
<!-- /step -->

<!-- step:title="Améliorer la puissance par le plan d'étude" -->
Davantage d'observations indépendantes réduit souvent l'erreur standard en $1/\sqrt n$. Une meilleure mesure, un appariement pertinent ou une allocation adaptée peuvent aussi améliorer le compromis. À α fixé, davantage d'information diminue généralement β pour un effet non nul spécifié.

Exemple : détecter une différence moyenne de pression artérielle de 5 mmHg, écart-type de population commun 10 mmHg, deux groupes indépendants normaux de même effectif, test t de Student bilatéral à α=0,05. L'effet standardisé vaut 0,5.

- Avec 20 sujets par groupe, puissance ≈ **0,338**.
- Avec 100 sujets par groupe, puissance ≈ **0,940**.

Ces valeurs proviennent de la loi t non centrale à 2n−2 degrés de liberté et de paramètre de non-centralité $0{,}5\sqrt{n/2}$. On manque cette alternative dans environ 66 % puis 6 % des répétitions respectivement.

:::key
À seuil fixé, davantage d'information améliore la puissance sans diminuer α nominal. Un nouveau seuil peut ensuite réduire les deux risques si la séparation le permet. Dimensionner prospectivement sous hypothèses justifiées ; la puissance ne garantit pas la détection de chaque effet réel.
:::
<!-- /step -->

<!-- step:title="Piège classique : la puissance oubliée" -->
Un essai de supériorité rapporte p=0,22 avec 15 sujets par groupe et conclut à l'équivalence. Ni la valeur p ni l'effectif seul n'établissent l'équivalence ou la puissance pour un effet non spécifié.

Si la puissance prospective à un contraste cliniquement pertinent était de 0,30, la probabilité de manquer ce contraste sous le modèle serait de 0,70. Après l'étude, interpréter l'estimation et son IC plutôt que calculer une puissance observée à partir de l'effet estimé.

:::note
L'équivalence requiert des marges cliniques préspécifiées et une inférence adaptée. Le non-rejet d'un test de supériorité ne suffit pas. Un IC englobant des différences cliniquement importantes indique une incertitude pour cette question.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- L'erreur de première espèce est le rejet à tort sous H₀, contrôlé par le niveau nominal d'une procédure valide.
- L'erreur de deuxième espèce est le non-rejet à une alternative spécifiée ; la puissance vaut 1−β.
- À plan fixé, déplacer le seuil arbitre entre les risques.
- Davantage d'information, une variance plus faible ou un plan plus efficace peuvent améliorer la puissance.
- Dans l'exemple spécifié : puissance 0,338 à 20 sujets par groupe et 0,940 à 100.
- Planifier prospectivement ; interpréter les résultats non significatifs avec effet, IC et marges cliniques.
<!-- /step -->
