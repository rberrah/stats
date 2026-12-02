---
id: "g-5-schemas-etude"
slug: "g-5-schemas-etude"
title: "Schémas d'étude : cohorte, cas-témoins, essai randomisé"
description: "Choisir un plan adapté à la question, distinguer sélection et temporalité, et expliciter les hypothèses causales."
track: "section-G"
order: 65
duration: "14 min"
programItem: "G-5"
tags: ["cohorte", "cas-témoins", "essai randomisé", "facteur de confusion", "niveaux de preuve"]
level: "intermediate"
sources: ["rothman", "bouyer", "consort", "consort-2025", "strobe", "cochrane"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Dans une étude cas-témoins classique, le recrutement est fondé sur :"
    options:
      - "L'exposition puis la maladie ultérieure."
      - "Le statut de maladie, avec mesure de l'exposition dans la population source."
      - "Le tirage au sort du traitement."
    correct: 1
  - prompt: "Dans une cohorte avec suivi complet à horizon défini, quelle mesure est directement estimable ?"
    options:
      - "L'odds ratio seul."
      - "Le risque relatif entre exposés et non-exposés."
      - "L'incidence seule."
    correct: 1
  - prompt: "Qu'est-ce qui distingue un essai randomisé ?"
    options:
      - "L'ajustement de tous les facteurs de confusion."
      - "L'assignation aléatoire de l'intervention, favorisant l'échangeabilité initiale."
      - "L'aveugle qui supprime toute confusion."
    correct: 1
---

<!-- step:title="La question dicte le schéma" -->
Définir l'éligibilité, l'exposition ou l'intervention, le comparateur, l'issue, le temps zéro et le suivi. Pour une question causale, préciser le contraste d'intervention et la population.

Distinguer **le mode de sélection** (selon l'éligibilité/l'exposition ou l'issue) et **la temporalité du recueil** (prospectif ou historique). Une cohorte peut être rétrospective ; une étude cas-témoins peut utiliser des données recueillies prospectivement. Une étude observationnelle constate les expositions ; une étude expérimentale assigne des interventions, pas nécessairement au hasard.
<!-- /step -->

<!-- step:title="La cohorte" -->
Une cohorte suit des individus éligibles dans le temps, par exemple fumeurs et non-fumeurs. Le suivi peut être reconstitué à partir de dossiers. Avec un suivi complet à horizon commun, on estime les risques :

$$RR=\dfrac{\text{risque chez les exposés}}{\text{risque chez les non-exposés}}$$

En présence de censure, utiliser des méthodes de survie ou de risques concurrents adaptées. Les taux par personne-temps diffèrent des risques. Une cohorte permet plusieurs issues et peut être efficace pour une exposition rare ; une maladie rare peut nécessiter un grand effectif ou un long suivi. Les bases existantes rendent certaines cohortes historiques réalisables.
<!-- /step -->

<!-- step:title="Le cas-témoins" -->
Sélectionner des cas présentant l'issue et des témoins représentant la population source ou les ensembles à risque appropriés. Mesurer l'exposition antérieure pertinente. Pour un tableau 2×2 non apparié classique :

$$OR=\dfrac{ad}{bc}$$

La fraction de cas recrutés n'est généralement pas le risque de population. Sous échantillonnage cas-témoins classique, l'OR peut estimer le rapport de cotes de maladie et approcher le RR si elle est rare ; l'échantillonnage par densité d'incidence vise un rapport de taux sans hypothèse de rareté. Adapter l'analyse à l'appariement. Ce plan peut être efficace pour les issues rares ; surveiller la sélection des témoins et les erreurs différentielles de mémoire.
<!-- /step -->

<!-- step:title="La confusion dans les études observationnelles" -->
Les groupes observés peuvent différer par leurs facteurs pronostiques avant traitement. Une cause commune de l'exposition et de l'issue peut ouvrir un chemin non causal.

:::pitfall
Dans un exemple fictif café–cancer du poumon, le tabac peut créer une association positive même sans effet causal du café. Cette illustration ne prouve pas qu'il explique toute association observée. La confusion dépend de la structure causale, pas de deux corrélations seules.
:::

Un ensemble d'ajustement justifié, des mesures adéquates, l'échangeabilité conditionnelle, la positivité et la cohérence peuvent permettre une identification causale. Confusion résiduelle, sélection et erreurs de mesure restent possibles. Ne pas ajuster automatiquement sur médiateurs ou colliders.
<!-- /step -->

<!-- step:title="L'essai randomisé contrôlé" -->
CONSORT 2025 fournit une grille pour la transparence des rapports d'essais randomisés ; la conformité du rapport ne garantit pas un faible risque de biais. L'allocation aléatoire rend l'assignation indépendante des facteurs pronostiques initiaux en espérance, y compris non mesurés. Elle ne garantit pas un équilibre exact dans chaque échantillon.

:::key
Un essai randomisé bien conduit soutient l'inférence causale d'un contraste d'assignation sous hypothèses explicites. La dissimulation de l'allocation protège le recrutement ; adhésion, données manquantes, interférence et choix d'analyse influencent encore l'interprétation. L'intention de traiter vise l'assignation, non nécessairement le traitement reçu.
:::

L'aveugle, si possible, limite certaines différences de prise en charge ou d'évaluation. La randomisation peut être impossible pour des raisons éthiques ou pratiques. Les études observationnelles rigoureuses restent importantes.
<!-- /step -->

<!-- step:title="La preuve dépend de la question" -->
Pour l'efficacité d'une intervention, un essai randomisé bien conduit et une synthèse rigoureuse d'essais pertinents fournissent souvent des preuves solides. Pour le pronostic, le diagnostic, les effets indésirables rares ou les expositions non randomisables, d'autres plans peuvent être préférables. Une revue systématique hérite des limites des études et de ses méthodes.

:::note
Ne pas remplacer l'évaluation du risque de biais, de la précision, de la cohérence, du caractère direct et de l'applicabilité par une hiérarchie fixe. Un mauvais essai peut être moins informatif qu'une étude observationnelle rigoureuse pour une question donnée.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Une cohorte suit des sujets éligibles, prospectivement ou historiquement.
- Le cas-témoins sélectionne selon l'issue ou les ensembles à risque ; l'OR dépend du plan.
- La randomisation favorise l'échangeabilité initiale en espérance, sans supprimer tous les biais.
- L'inférence causale observationnelle requiert des hypothèses d'identification justifiées.
- Choisir et évaluer le plan selon la question.
<!-- /step -->
