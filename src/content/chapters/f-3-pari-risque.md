---
id: "f-3-pari-risque"
slug: "f-3-pari-risque"
title: "Le pari statistique et la notion de risque"
description: "Comment décider entre deux hypothèses à partir d'un échantillon : le raisonnement par l'absurde, l'hypothèse nulle et le risque d'erreur qu'on accepte de courir."
track: "section-F"
order: 3
duration: "10 min"
programItem: "F-3"
tags: ["hypothèse nulle", "test", "risque", "pari", "H0"]
level: "beginner"
sources: ["asa-pvalue", "ioannidis-2005", "fisher-1925", "altman-bland-nonsig"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Dans un test de supériorité bilatéral classique, l'hypothèse nulle H0 énonce :"
    options:
      - "L'égalité à zéro du contraste de population spécifié"
      - "L'existence d'un effet réel et certain du traitement testé"
      - "L'hypothèse que l'on cherche à démontrer comme étant vraie"
    correct: 0
  - prompt: "Un test ne montre pas de différence significative (p = 0,30). Que peut-on conclure ?"
    options:
      - "On ne rejette pas H0 au seuil de 5 % ; cela ne démontre pas l'égalité"
      - "H0 est prouvée : l'absence de différence est établie avec certitude"
      - "Le traitement est à coup sûr inefficace, sans aucun effet réel"
    correct: 0
---

<!-- step:title="Décider, c'est parier" -->
Un nouvel antalgique est comparé au placebo. Dans le groupe traité, la douleur baisse en moyenne un peu plus. Les données soutiennent-elles une différence dans la population cible, ou le contraste observé reste-t-il compatible avec la fluctuation sous le modèle nul ?

Deux échantillons d'une même population peuvent différer. Le contraste observé ne suffit pas à établir une différence de population. Un test fournit une règle de décision dont le risque d'erreur est calibré sous hypothèses explicites ; le plan, la mesure et le modèle restent importants.
<!-- /step -->

<!-- step:title="Deux hypothèses en présence" -->
Pour une comparaison bilatérale de moyennes de diminution de douleur, notons $\Delta$ le contraste de population.

- **Hypothèse nulle** $H_0$ : $\Delta=0$.
- **Hypothèse alternative** $H_1$ : $\Delta\ne0$.

Ces hypothèses portent sur l'estimand spécifié. D'autres questions utilisent des hypothèses nulles différentes, notamment avec des marges de non-infériorité ou d'équivalence.

:::key
Définir l'estimand et les hypothèses avant d'observer les résultats. Un test évalue les éléments contre son modèle nul ; un rejet ne démontre pas automatiquement la causalité, l'intérêt clinique ou un mécanisme particulier.
:::
<!-- /step -->

<!-- step:title="Raisonner sous le modèle nul" -->
On calcule une statistique résumant le contraste observé relativement à son incertitude d'échantillonnage, puis sa loi de référence sous H₀ et les hypothèses du test.

La **valeur p** est la probabilité sous le modèle nul d'une statistique au moins aussi extrême que celle observée, selon l'alternative et la règle d'extrémalité. Pour une hypothèse composite, il faut traiter les paramètres de nuisance et contrôler le risque sur l'ensemble de H₀.

Une petite valeur p apporte des éléments d'incompatibilité avec le modèle nul. Une grande valeur p n'établit pas sa vérité.

:::note
Ce raisonnement est probabiliste, non une démonstration par l'absurde. Une petite valeur p peut survenir sous H₀ ou refléter des hypothèses invalides. Elle n'est ni la probabilité que H₀ soit vraie ni celle que le résultat soit dû au hasard.
:::
<!-- /step -->

<!-- step:title="Un seuil, un pari, un risque" -->
On préspécifie le niveau $\alpha$, souvent 0,05, et la règle :

$$\text{si } p\le\alpha\Rightarrow\text{rejet de }H_0;\qquad\text{si }p>\alpha\Rightarrow\text{non-rejet de }H_0$$

Par exemple, une comparaison des fréquences de guérison donne p=0,013. Au seuil fixé de 5 %, on rejette H₀. La probabilité d'une statistique au moins aussi extrême sous la loi de référence nulle est 0,013 ; ce n'est pas une probabilité de 1,3 % de se tromper dans ce rejet. Une procédure valide de niveau 0,05 rejette à tort une H₀ vraie dans au plus 5 % des répétitions.

:::pitfall
Significativité statistique ne signifie ni intérêt clinique ni certitude. Un effet faible peut être significatif à grand effectif ; un effet important peut rester incertain à petit effectif. Rapporter le contraste estimé et son intervalle de confiance.
:::
<!-- /step -->

<!-- step:title="Le non-rejet ne démontre pas l'égalité" -->
Si p=0,30, au seuil de 5 % on ne rejette pas H₀. Cela n'établit pas que le contraste de population soit nul. Certaines alternatives peuvent aussi être compatibles avec les données, surtout si la précision est limitée.

:::key
Le non-rejet d'une hypothèse nulle de supériorité ne suffit pas à établir l'équivalence. Des marges justifiées et une inférence adaptée peuvent soutenir une conclusion d'équivalence pratique. Examiner l'intervalle de confiance au regard des effets cliniquement importants.
:::

Cette distinction introduit les deux risques d'erreur étudiés au chapitre suivant.
<!-- /step -->

<!-- step:title="À retenir" -->
- Définir l'estimand, H₀ et H₁.
- La valeur p concerne une loi de référence sous le modèle nul, non la probabilité d'une hypothèse.
- Rejeter si p≤α selon la règle préspécifiée ; sinon ne pas rejeter.
- Un test valide contrôle le risque de rejet à tort sous H₀ au niveau nominal.
- Distinguer significativité, intérêt clinique et causalité.
- Le non-rejet ne démontre pas l'égalité ; rapporter effet et incertitude.
<!-- /step -->
