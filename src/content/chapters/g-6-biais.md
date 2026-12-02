---
id: "g-6-biais"
slug: "g-6-biais"
title: "Les biais : sélection, classement, confusion"
description: "Un biais est une erreur systématique, distincte de la fluctuation aléatoire ; savoir reconnaître les trois grandes familles et les moyens de les contrôler."
track: "section-G"
order: 66
duration: "13 min"
programItem: "G-6"
tags: ["biais", "confusion", "sélection", "classement", "validité interne"]
level: "intermediate"
sources: ["sackett-bias", "rothman", "bouyer", "hernan-robins-whatif"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Quelle différence entre biais et faible puissance ?"
    options:
      - "Le biais est un écart systématique à la cible ; la puissance concerne la probabilité de rejet à une alternative spécifiée."
      - "La faible puissance est une erreur systématique et le biais une fluctuation."
      - "Le biais élargit seulement les IC."
    correct: 0
  - prompt: "Dans l'exemple fictif café–cancer du poumon où le tabac confond la comparaison, le tabac est :"
    options:
      - "Un biais de classement."
      - "Un facteur de confusion."
      - "Un biais de sélection."
    correct: 1
  - prompt: "Quel dispositif favorise l'indépendance en espérance entre assignation et facteurs pronostiques initiaux mesurés ou non ?"
    options:
      - "L'appariement seul."
      - "L'ajustement seul."
      - "La randomisation."
    correct: 2
---

<!-- step:title="Erreur systématique ou fluctuation ?" -->
La fluctuation d'échantillonnage est la variation entre échantillons répétés. Le biais est un écart systématique de l'estimateur à sa cible sous un plan ou modèle spécifié. Les deux peuvent coexister.

:::key
Davantage d'information indépendante améliore généralement la précision, mais ne supprime pas automatiquement une erreur systématique. Le biais ne déplace pas le vrai paramètre : il décale l'estimation en espérance. Un IC sous modèle incorrect peut mal couvrir sa cible.
:::
<!-- /step -->

<!-- step:title="Le biais de sélection" -->
L'entrée dans l'analyse ou le maintien dans le suivi peuvent déformer le contraste cible. Le mécanisme importe : conditionner sur un effet commun de l'exposition et de facteurs liés à l'issue peut créer une association.

Exemple : une létalité fictive de 8 % parmi les patients hospitalisés pour grippe ne représente pas automatiquement la létalité parmi tous les infectés. Les cas hospitalisés peuvent être plus graves. Analyser uniquement les patients encore suivis à cinq ans peut aussi déformer le pronostic si le décès ou la perte de vue détermine l'inclusion. Définir la population et examiner sélection et données manquantes.
<!-- /step -->

<!-- step:title="Le biais de classement" -->
Exposition, issue et covariables peuvent être mal mesurées ou classées. Un exemple est la mémorisation différentielle : la déclaration d'un médicament antérieur peut dépendre de l'état de santé de l'enfant.

Une erreur non différentielle se définit relativement aux variables et au processus de mesure. Dans certaines situations simples d'exposition binaire avec erreurs non différentielles indépendantes, l'association est souvent atténuée. Ce n'est pas une règle générale : catégories multiples, confusion, erreurs corrélées et estimand peuvent modifier le sens. Une erreur différentielle peut également biaiser dans les deux sens.
<!-- /step -->

<!-- step:title="La confusion" viz="ConfoundingMechanism" -->
Une cause commune à l'exposition et à l'issue peut ouvrir un chemin non causal. Supposons des risques illustratifs de cancer du poumon de 20 pour 1 000 chez les buveurs de café et 5 pour 1 000 sinon (RR brut=4). Dans ce modèle fictif, les risques sont fixés à 2/1 000 chez les non-fumeurs et 26/1 000 chez les fumeurs, indépendamment du café. Avec 75 % de fumeurs parmi les buveurs et 12,5 % parmi les non-buveurs, on retrouve exactement les risques bruts 20/1 000 et 5/1 000. Le RR est 1 dans chacune des strates.

:::howto
Modifiez la composition des groupes. Calculez les risques bruts par moyenne pondérée des risques de strate, puis appliquez les mêmes poids aux deux groupes (standardisation directe). Ici les risques standardisés sont égaux par construction. Voir Hernán et Robins, *Causal Inference: What If*, chapitres 2, 7 et 13 (standardisation et confusion). Ces nombres ne proviennent pas d’une étude.
:::

:::pitfall
Ces nombres illustrent un mécanisme, sans établir l'effet causal du café. Un estimateur ajusté plus proche de 1 ne prouve pas la suppression de la confusion ; sélection, confusion résiduelle et propriétés du modèle peuvent intervenir. Ne pas ajuster sur un médiateur ou collider simplement parce qu'il est corrélé aux deux variables.
:::
<!-- /step -->

<!-- step:title="Contrôler les biais" -->
- Assignation aléatoire et dissimulation de l'allocation protègent en espérance de la confusion initiale dans les essais.
- Un appariement sur des variables initiales justifiées peut améliorer la comparabilité ; adapter l'analyse et éviter le surappariement.
- Standardisation, stratification, régression ou pondération nécessitent un ensemble d'ajustement justifié, la positivité, la cohérence et l'échangeabilité conditionnelle pour une interprétation causale.
- Mesures standardisées, validation et évaluation en aveugle peuvent réduire les biais d'information.
- Définir éligibilité et suivi, documenter la sélection, étudier les données manquantes et envisager des pondérations ou analyses de sensibilité adaptées.

Aucune méthode ne supprime automatiquement tous les biais.
<!-- /step -->

<!-- step:title="Biais et puissance" -->
Une faible puissance signifie une faible probabilité de rejet à une alternative spécifiée. Elle dépend de l'effet, de la variance, du plan et du seuil, pas seulement de l'effectif. Un estimateur non biaisé mais imprécis varie largement ; un estimateur biaisé peut être très précis autour d'une mauvaise cible.

:::note
L'image d'une cible distingue dispersion et décalage : des tirs groupés peuvent manquer le centre. Augmenter l'information améliore la précision sous hypothèses adaptées, mais ne corrige pas à lui seul un décalage systématique.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Le biais est un écart systématique à une cible ; la fluctuation est distincte.
- Sélection et information peuvent déformer les estimations dans les deux sens.
- La confusion dépend de la structure causale ; ajuster ne rend pas automatiquement causal.
- Adapter le plan et l'analyse au mécanisme de biais.
- Rapporter incertitude et sensibilité aux hypothèses, pas seulement la précision.
<!-- /step -->
