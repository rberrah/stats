---
id: "g-4-courbe-roc"
slug: "g-4-courbe-roc"
title: "La courbe ROC et le choix d'un seuil"
description: "Comment le seuil arbitre entre sensibilité et spécificité, ce que trace la courbe ROC, et ce que mesure l'aire sous la courbe (AUC)."
track: "section-G"
order: 64
duration: "13 min"
programItem: "G-4"
tags: ["courbe ROC", "AUC", "seuil", "sensibilité", "spécificité"]
level: "intermediate"
sources: ["hanley-mcneil-1982", "youden-1950", "altman", "stard-2015"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Pour un score positif à partir du seuil, abaisser le seuil de positivité a pour effet de :"
    options:
      - "augmenter ou conserver la sensibilité et diminuer ou conserver la spécificité"
      - "augmenter à la fois la sensibilité et la spécificité"
      - "diminuer la sensibilité et augmenter la spécificité"
    correct: 0
  - prompt: "Une aire sous la courbe ROC (AUC) de 0,5 correspond à :"
    options:
      - "un test de discrimination moyenne, acceptable en clinique"
      - "un classement moyen par paires équivalent au hasard, avec demi-poids des égalités"
      - "un test dont la sensibilité atteint 50 % à chaque seuil"
    correct: 1
  - prompt: "Pour un dépistage visant surtout à limiter les cas manqués, si les investigations supplémentaires sont acceptables, on privilégie :"
    options:
      - "la spécificité, pour limiter les faux positifs"
      - "la sensibilité, en tenant compte des conséquences des faux positifs"
      - "un équilibre Se/Sp obtenu via l'indice de Youden"
    correct: 1
---

<!-- step:title="Un seuil à placer sur une échelle continue" -->
Beaucoup de tests fournissent une concentration ou un score continu. Supposons que les valeurs élevées soient davantage associées à la maladie : un test est positif si sa valeur atteint ou dépasse le seuil.

Les distributions chez les malades et non-malades peuvent se chevaucher. Déplacer le seuil modifie la proportion de positifs dans chaque groupe. La courbe ROC décrit ce compromis sans imposer d'emblée un seuil unique.
<!-- /step -->

<!-- step:title="Déplacer le seuil : Se contre Sp" -->
Abaisser le seuil ne peut pas diminuer la sensibilité ni augmenter la spécificité. L'élever produit l'effet inverse. Sur des données discrètes ou finies, certaines modifications laissent ces mesures inchangées.

Voici trois points de fonctionnement fictifs :

| Seuil | Sensibilité | Spécificité |
|---|---|---|
| Bas (2,0) | 98 % | 55 % |
| Moyen (3,5) | 88 % | 85 % |
| Haut (5,0) | 60 % | 97 % |

Le choix dépend des conséquences des faux négatifs et des faux positifs.
<!-- /step -->

<!-- step:title="La courbe ROC" viz="CourbeROC" -->
:::howto
Chaque point correspond à un seuil : en abscisse le taux de faux positifs (1−Sp), en ordonnée la sensibilité (Se). Déplacer le seuil modifie le point de fonctionnement. L'explorateur utilise des distributions normales simulées de variance commune, non le tableau fictif ci-dessus. Modifier la séparation change la discrimination. La diagonale correspond aux distributions identiques dans ce modèle.
:::

La ROC trace Se en fonction du taux de faux positifs pour les seuils possibles. Elle inclut (0,0) et (1,1). Une courbe proche du coin supérieur gauche offre une meilleure sensibilité à taux de faux positifs comparable ; des courbes peuvent se croiser. Une diagonale ne discrimine pas avec cet ordre des scores. L'AUC seule ne précise pas la performance à un seuil particulier.
<!-- /step -->

<!-- step:title="L'aire sous la courbe (AUC)" -->
L'aire sous la ROC (AUC) appartient à [0,1].

$$\text{AUC}=P(S_M>S_N)+\tfrac12P(S_M=S_N)$$

Les scores sont tirés indépendamment parmi les malades et non-malades. Une AUC de 0,85 correspond à 85 % de paires bien classées en attribuant un demi-poids aux égalités. AUC=1 indique une séparation parfaite ; AUC=0,5 un classement moyen équivalent au hasard, sans exclure une information dans une zone ou une relation non monotone. Une AUC inférieure à 0,5 indique un ordre moyen inverse. Inverser le score transforme l'AUC en 1−AUC.

L'AUC ne nécessite pas de seuil fixé. Elle ne change pas si seule la prévalence change à distributions conditionnelles constantes, mais peut varier avec le spectre clinique, la sélection et la mesure. Rapporter l'incertitude et le contexte de validation plutôt que des seuils universels de qualité.

:::pitfall
Une AUC élevée ne démontre ni l'utilité clinique, ni la calibration, ni la validité externe. Deux ROC d'AUC identique peuvent différer dans les zones cliniquement pertinentes.
:::
<!-- /step -->

<!-- step:title="Choisir le seuil selon le contexte clinique" viz="DiagnosticDecision" -->
Définir l'usage et les conséquences des erreurs. Un dépistage visant à limiter les cas manqués peut privilégier la sensibilité ; une intervention coûteuse ou dangereuse peut demander des preuves fortes avant décision. Ce sont des priorités illustratives, non des règles universelles de prise en charge.

Un critère descriptif est l'indice de Youden :

$$J=Se+Sp-1$$

Il maximise la distance verticale à la diagonale, soit une pondération égale des deux taux d'erreur conditionnels. Dans le tableau, J vaut 0,53, 0,73 et 0,57. Le seuil moyen maximise J parmi ces trois choix. Cela ne minimise pas nécessairement les conséquences cliniques attendues, qui dépendent aussi de la prévalence et des coûts des erreurs.

Préspécifier un seuil ou critère justifié, séparer développement et validation et estimer l'incertitude sur des données indépendantes. Choisir et évaluer le seuil sur le même échantillon peut surestimer sa performance.

Sur les 569 observations Wisconsin (212 malignes, 357 bénignes), le rayon nucléaire moyen donne une AUC descriptive de 0,9375. Au seuil 15, VP=161, FN=51, FP=13, VN=344. L'atelier adjacent réutilise ces données agrégées, mais la population cible de 1 000 personnes est **hypothétique**. Sous l'hypothèse Se/Sp transportables, si la prévalence est \(\pi\) et le coût relatif d'un faux négatif est \(c\) (FP=1), la perte attendue vaut

$$L=1000\left[c\pi(1-Se)+(1-\pi)(1-Sp)\right]$$

Avec une sensibilité minimale de 90 %, le seuil exploratoire 13,61 maximise Sp. Avec Sp minimale de 95 %, 14,99 maximise Se. Pour \(\pi=10\%\) et \(c=10\), la perte est minimale au seuil 14,19. Modifiez la prévalence et le coût : l'optimum peut changer sans changement de l'AUC. Les objectifs et coûts sont fictifs, les IC Wilson descriptifs ne corrigent pas la sélection sur les mêmes données. Le Game poursuit avec un rapport argumenté ; aucune décision diagnostique réelle ne découle de cet exercice.
<!-- /step -->

<!-- step:title="À retenir" -->
- Définir le sens du score et la convention de positivité.
- Abaisser le seuil augmente ou conserve Se, diminue ou conserve Sp.
- La ROC trace Se en fonction du taux de faux positifs.
- L'AUC mesure un classement par paires, avec demi-poids des égalités, entre 0 et 1.
- La prévalence seule à distributions conditionnelles fixes ne change pas la ROC ; le spectre clinique peut la modifier.
- Choisir et valider le seuil selon l'usage ; Youden n'est pas un optimum clinique universel.
<!-- /step -->
