---
id: "f-1-variabilite"
slug: "f-1-variabilite"
title: "La variabilité du vivant : pourquoi la statistique"
description: "Pourquoi les mesures biologiques varient, et comment la statistique transforme cette variabilité en outil de décision."
track: "section-F"
order: 1
duration: "9 min"
programItem: "F-1"
tags: ["variabilité", "mesure", "échantillonnage", "incertitude"]
level: "beginner"
sources: ["bland-altman-measurement-error", "bland-altman-1986", "altman"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Vous dosez deux fois de suite le même tube de sérum et trouvez 4,9 puis 5,1 mmol/L. À quelle source de variabilité attribuez-vous surtout cet écart ?"
    options:
      - "La variabilité de mesure (imprécision de la technique)"
      - "La variabilité biologique (vraie différence entre sujets)"
      - "La variabilité d'échantillonnage (hasard du groupe tiré)"
    correct: 0
  - prompt: "Quelle phrase décrit le mieux le rôle de la statistique en biologie ?"
    options:
      - "Décider sous incertitude en quantifiant le risque de se tromper"
      - "Supprimer la variabilité pour rendre les mesures identiques"
      - "Prouver avec une totale certitude qu'une hypothèse est vraie"
    correct: 0
---

<!-- step:title="Les mesures biologiques varient" -->
Dosez la glycémie à jeun de cinq étudiants en bonne santé. Des valeurs illustratives sont 4,6 ; 5,2 ; 4,9 ; 5,5 ; 4,8 mmol/L. Elles varient autour d'un niveau central ; certaines peuvent coïncider, notamment après arrondi.

La variation appartient au vivant et ne constitue pas nécessairement un défaut de mesure. Une différence observée ne suffit pas à établir une différence de population. Il faut caractériser ses sources et son incertitude.
<!-- /step -->

<!-- step:title="Trois sources de variation à ne pas confondre" -->
**1. Variabilité biologique.** Les individus diffèrent (âge, alimentation, physiologie) et un même individu varie dans le temps.

**2. Variabilité de mesure.** Deux dosages du même tube donnent 4,9 puis 5,1 mmol/L. Appareil, réactif, opérateur, manipulation et stabilité de l'échantillon peuvent intervenir. Un biais systématique est une question distincte.

**3. Variabilité d'échantillonnage.** Un autre groupe de cinq étudiants peut donner une autre moyenne sous le même plan de sondage.

:::pitfall
Ne pas attribuer toute différence observée à la biologie. Examiner les conditions de mesure, le plan d'échantillonnage et les sources de variation avant d'interpréter un effet.
:::
<!-- /step -->

<!-- step:title="Un mini-exemple chiffré" -->
Un laboratoire compare deux réactifs de dosage du cholestérol sur un même pool de sérum de référence (données illustratives).

- Ancien : 2,00 ; 2,04 ; 1,97 ; 2,03 ; 1,96 g/L.
- Nouveau : 1,88 ; 2,15 ; 1,95 ; 2,10 ; 1,92 g/L.

Les deux moyennes observées valent exactement 2,00 g/L ; les valeurs du nouveau réactif sont plus dispersées dans cet essai.

L'**écart-type** empirique résume la dispersion autour de la moyenne :

$$s=\sqrt{\dfrac{1}{n-1}\sum_{i=1}^{n}(x_i-\bar{x})^2}$$

On obtient 0,0354 g/L pour l'ancien et 0,1181 g/L pour le nouveau, soit un rapport d'écarts-types d'environ 3,34. Cela suggère une répétabilité moindre dans ces conditions, mais cinq répétitions par réactif ne permettent qu'une appréciation limitée. L'égalité des moyennes observées ne démontre ni une justesse égale ni l'accord des méthodes.
<!-- /step -->

<!-- step:title="La statistique : décider sans certitude" -->
Les expériences biologiques n'établissent pas les hypothèses scientifiques avec une certitude mathématique. Les modèles statistiques permettent de quantifier l'incertitude d'échantillonnage, d'estimer des effets et de définir des règles de décision sous hypothèses explicites.

:::key
La statistique ne supprime pas la variabilité. Elle la modélise pour soutenir l'inférence. Les risques d'erreur et niveaux de confiance nominaux caractérisent les procédures sous leurs hypothèses, non la probabilité a posteriori d'une erreur dans une conclusion individuelle.
:::

Les chapitres suivants introduisent population et échantillon, tests d'hypothèses et erreurs de décision.
<!-- /step -->

<!-- step:title="Justesse, fidélité et exactitude" -->
La **justesse** concerne la proximité de la moyenne des mesures répétées avec une valeur de référence, et se rapporte au biais systématique. La **fidélité** (précision) concerne l'accord entre mesures répétées dans des conditions spécifiées.

Un appareil indiquant toujours 4,5 pour une référence de 5,0 peut être fidèle mais biaisé. Trois mesures proches ne démontrent pas une bonne fidélité dans toutes les conditions.

:::note
L'exactitude de mesure recouvre justesse et fidélité. La répétabilité est la fidélité dans des conditions de répétabilité ; la reproductibilité concerne des conditions différentes. Un petit écart-type ne démontre pas l'exactitude.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Distinguer variabilité biologique, de mesure et d'échantillonnage.
- Des mesures répétées ou arrondies peuvent être identiques.
- L'écart-type décrit la dispersion, pas le biais systématique ni l'erreur standard d'une moyenne.
- Distinguer justesse et fidélité ; l'exactitude implique les deux.
- L'inférence quantifie l'incertitude sous hypothèses, sans certitude sur chaque conclusion.
<!-- /step -->
