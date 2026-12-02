---
id: "g-10-regression-logistique"
slug: "g-10-regression-logistique"
title: "La régression logistique"
description: "Prédire une variable binaire, comprendre pourquoi la régression linéaire échoue, passer par les odds et le logit, et interpréter les coefficients en odds ratios ajustés."
track: "section-G"
order: 70
duration: "14 min"
programItem: "G-10"
tags: ["régression logistique", "odds ratio", "logit", "variable binaire", "ajustement"]
level: "advanced"
sources: ["hosmer-lemeshow", "rothman", "greenland-noncollapsibility-2021"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Quelle limite de la régression linéaire ordinaire pour prédire une probabilité binaire ?"
    options:
      - "Les valeurs prédites peuvent sortir de [0,1]."
      - "Une droite ne peut être ajustée à des observations binaires."
      - "Les observations binaires doivent être normales pour estimer les moindres carrés."
    correct: 0
  - prompt: "Dans un modèle logistique additif sans interaction pertinente, exponentier une pente donne :"
    options:
      - "Un risque relatif."
      - "Un odds ratio conditionnel par unité supplémentaire."
      - "Une différence de moyennes."
    correct: 1
  - prompt: "Que vaut le logit de p ?"
    options:
      - "ln(p)"
      - "ln[p/(1−p)]"
      - "p/(1−p)"
    correct: 1
---

<!-- step:title="Modéliser une réponse binaire" -->
Une issue clinique peut être maladie, complication ou succès, codée Y=0/1. La régression logistique modélise la probabilité conditionnelle p=P(Y=1|X) pour une population et un horizon définis. Un modèle binaire ne prend pas directement en compte la censure ; des méthodes de survie peuvent être nécessaires. Préciser l'objectif : prédiction, description ou inférence causale.
<!-- /step -->

<!-- step:title="Pourquoi une fonction de lien ?" -->
Un modèle de probabilité linéaire peut estimer des contrastes additifs utiles, mais les prédictions peuvent sortir de [0,1] et la variance de Bernoulli p(1−p) dépend de p. Des erreurs standard robustes peuvent traiter l'hétéroscédasticité pour une inférence adaptée ; un modèle linéaire n'est pas mathématiquement impossible.

:::pitfall
La logistique borne les probabilités ajustées dans (0,1), mais suppose une relation spécifiée sur l'échelle logit. Une sigmoïde n'est pas une loi biologique universelle ; termes non linéaires ou modèles alternatifs peuvent convenir. Une sortie bornée ne garantit pas la validité.
:::
<!-- /step -->

<!-- step:title="Cotes et logit" -->
Définir la cote :

$$o=\dfrac{p}{1-p}$$

Pour p=0,8, elle vaut 4. Pour 0<p<1, le logit est

$$\operatorname{logit}(p)=\ln\left(\dfrac{p}{1-p}\right)$$

Le modèle logistique additif s'écrit

$$\operatorname{logit}(p)=\eta=\beta_0+\beta_1x_1+\cdots+\beta_kx_k$$

Inverser le lien : p=1/(1+exp(−η)). Les coefficients sont généralement estimés par maximum de vraisemblance. Une séparation complète peut conduire à des estimations ordinaires infinies ; des méthodes pénalisées peuvent être nécessaires. Examiner information disponible, données manquantes et surajustement.
<!-- /step -->

<!-- step:title="Coefficients et odds ratios" -->
Pour une augmentation unitaire de x_1, autres covariables fixées et sans interaction pertinente,

$$OR=e^{\beta_1}$$

OR=1 indique des cotes modélisées égales, pas la preuve d'une absence d'effet causal. Dans un modèle fictif d'infection chirurgicale, le tabac (0/1) a un coefficient 0,59 :

$$OR=e^{0{,}59}\approx1{,}804$$

Pour la glycémie de coefficient 0,26 par mmol/L, les cotes sont multipliées par exp(0,26)≈1,297 par unité. Ces mesures ne sont pas des rapports de probabilités.

:::key
Avec interaction, l'OR conditionnel dépend de la covariable interagissant ; avec terme non linéaire, il peut dépendre de la valeur initiale. Exponentier le contraste pertinent de log-cotes, pas automatiquement une seule pente.
:::
<!-- /step -->

<!-- step:title="Ajustement et non-collapsibilité" viz="LogisticMechanism" -->
Un OR conditionnel compare les cotes modélisées aux autres covariables fixées. Supposons un OR fictif du tabac passant de 2,10 brut à 1,80 après inclusion du diabète :

$$OR_{\text{brut}}=2{,}10\longrightarrow OR_{\text{ajusté}}=1{,}80$$

La variation ne quantifie pas la confusion supprimée : l'OR est non collapsible, et les estimands marginal et conditionnel diffèrent même sans confusion. Un ajustement requiert une structure causale justifiée et des hypothèses pour l'inférence causale. Un IC95 % correspondant excluant 1 soutient la significativité sous modèle, non l'utilité clinique.

:::howto
L’atelier construit deux strates de risque initial différent, équilibrées à 50/50 dans chaque groupe d’exposition, avec le même coefficient 0,59 dans les deux strates. Il calcule les probabilités conditionnelles puis les probabilités marginales en les moyennant. Les OR peuvent différer sans confusion : c’est la non-collapsibilité (Greenland, 2021, DOI 10.1016/j.jclinepi.2021.06.004). Rendez les risques initiaux identiques pour vérifier la disparition de cet écart. Il s’agit d’un modèle théorique, pas d’un ajustement de données.
:::

:::note
La logistique modélise les cotes binaires ; Cox les risques instantanés. Pour la prédiction, valider discrimination, calibration et performance sur des données indépendantes et évaluer l'utilité décisionnelle. Pour un contraste causal marginal de risques, envisager la standardisation ou une méthode adaptée sous hypothèses d'identification.
:::
<!-- /step -->

<!-- step:title="OR et RR sont distincts" -->
Pour des probabilités 0,40 et 0,60, RR=1,5, tandis que OR=(0,60/0,40)/(0,40/0,60)=2,25. Pour une probabilité de base p_0 et un OR spécifié, p_1=OR·p_0/(1−p_0+OR·p_0). Le changement de probabilité dépend du risque initial.

:::pitfall
Ne pas traduire directement l'OR par « risque multiplié par ». OR et RR bruts sont proches lorsque les deux risques sont faibles ; la comparaison d'estimands ajustés différents demande davantage de précautions. Rapporter probabilités absolues ou contrastes pour des profils pertinents et leur incertitude.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Définir issue binaire, horizon, population et objectif.
- La logistique modélise les log-cotes puis revient à la probabilité.
- Exponentier le contraste pertinent de log-cotes pour obtenir un OR conditionnel.
- Ajuster n'identifie pas automatiquement un effet causal ; les OR sont non collapsibles.
- Examiner adéquation et validation indépendante ; distinguer OR, RR et variations absolues de probabilité.
<!-- /step -->
