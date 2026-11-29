---
id: "g-7-biais-temps-immortel"
slug: "g-7-biais-temps-immortel"
title: "Le biais de temps immortel"
description: "Reconnaître le temps sans événement créé par un classement futur, aligner le temps zéro et distinguer les méthodes de correction."
track: "section-G"
order: 67
duration: "12 min"
programItem: "G-7"
tags: ["biais de temps immortel", "études observationnelles", "survie", "exposition dépendante du temps"]
level: "advanced"
sources: ["suissa-immortal", "cox-1972", "collett-survival"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Qu'est-ce que le temps immortel en analyse de survie ?"
    options:
      - "Une survie moyenne plus longue chez les traités."
      - "Un intervalle où l'issue ne peut survenir pour appartenir à un groupe défini par une information future."
      - "Le suivi perdu lors d'une sortie d'étude."
    correct: 1
  - prompt: "Dans l'analyse classique des patients un jour traités classés traités dès l'inclusion, pour le décès, quel biais attend-on ?"
    options:
      - "Protection apparente par mauvaise attribution du temps sans événement et des décès précoces."
      - "Sous-estimation nécessaire du bénéfice."
      - "Aucune distorsion."
    correct: 0
  - prompt: "Quelle approche peut corriger la mauvaise attribution du personne-temps d'exposition ?"
    options:
      - "Augmenter l'effectif."
      - "Modéliser l'exposition dépendante du temps depuis un temps zéro commun."
      - "Exclure les décès précoces seulement chez les non-traités."
    correct: 1
---

<!-- step:title="Un avantage apparent de survie" -->
Une cohorte commence au diagnostic, mais le traitement peut débuter plus tard. Classer les patients selon une délivrance à venir utilise une information future. Pour recevoir une première dose au jour 90, il faut être vivant au jour 90. Attribuer le suivi antérieur au groupe traité peut créer une protection apparente même sans bénéfice.
<!-- /step -->

<!-- step:title="Définition" -->
Le temps immortel est une période de suivi pendant laquelle l'issue est incompatible avec l'appartenance ultérieure à un groupe défini par une information future. Ce n'est pas un intervalle biologiquement sans risque : un décès est possible, mais empêche alors l'appartenance à ce groupe.

:::key
Le problème est le désalignement temporel de l'éligibilité, de l'assignation et du suivi. Ne pas classer le temps avant initiation comme exposé au seul motif qu'un traitement survient plus tard. Aligner le temps zéro et l'éligibilité de la comparaison.
:::
<!-- /step -->

<!-- step:title="Un exemple fictif explicite" -->
Au diagnostic, 200 patients. Avant une visite fixée au jour 90, 20 décèdent. Parmi les 180 survivants, 90 reçoivent le médicament et 90 non. Supposons un effet nul et, pour l'illustration, neuf décès ultérieurs dans chaque groupe de survivants avant un an, avec suivi complet.

En classant les patients un jour traités comme traités dès le diagnostic, le groupe de 90 compte neuf décès, et les 110 autres en comptent 29. Les proportions brutes de survie à un an valent

$$S_{\text{un jour traité}}=81/90=90\,\%,\qquad S_{\text{jamais traité}}=81/110\approx73{,}6\,\%$$

L'écart est d'environ 16,4 points malgré des risques observés identiques après J90 (9/90) et l'effet nul posé. Cet exemple construit remplace l'ancien contraste 82 % contre 68 % non détaillé. Ce ne sont pas des données cliniques.
<!-- /step -->

<!-- step:title="Mécanisme et sens du biais" -->
Dans cette analyse du décès, les décès précoces empêchent le traitement ultérieur et sont attribués au groupe jamais traité. Le groupe un jour traité reçoit aussi du personne-temps prétraitement sans événement. Les deux mécanismes peuvent créer une protection apparente.

:::pitfall
L'amplitude et même le sens du biais total dépendent du plan, de l'issue, du classement et d'autres biais. Un délai plus long augmente la possibilité de temps immortel sans garantir un HR ni une amplitude de biais particulière.
:::
<!-- /step -->

<!-- step:title="Comment l'éviter" -->
- **Plan à l'initiation alignée :** définir une éligibilité et un temps zéro comparables pour les initiateurs et leurs comparateurs, par exemple un plan nouveaux utilisateurs/comparateur actif. Décaler seulement l'horloge des traités n'est pas une correction.
- **Exposition dépendante du temps :** attribuer le temps avant initiation au statut non exposé, puis selon l'exposition réelle. Un Cox étendu peut corriger ce classement temporel, sans traiter automatiquement la confusion dépendante du temps.
- **Analyse landmark :** à une date préspécifiée, inclure les sujets éligibles sans événement, définir l'exposition avec l'information disponible et suivre les deux groupes depuis cette date. L'estimand concerne les survivants éligibles à ce repère.
- **Émulation d'essai cible :** spécifier éligibilité, stratégies, assignation, temps zéro, suivi, issue et contraste causal ; un délai de grâce peut nécessiter clonage, censure et pondération sous hypothèses.

:::note
Landmark et émulation d'essai cible ne sont pas synonymes. Choisir le plan selon l'estimand ; augmenter l'effectif ne corrige pas le désalignement temporel.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Les groupes d'exposition définis par le futur peuvent créer du temps garanti sans événement.
- Un classement un jour traité dès l'inclusion peut produire une protection apparente sans efficacité.
- Aligner éligibilité, assignation et suivi dans tous les groupes.
- Exposition dépendante du temps, landmark et émulation d'essai cible répondent à des questions distinctes sous hypothèses.
- Examiner séparément confusion dépendante du temps et sélection.
<!-- /step -->
