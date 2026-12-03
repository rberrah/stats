---
id: "g-9-modele-cox"
slug: "g-9-modele-cox"
title: "Le modèle de Cox et le hazard ratio"
description: "Passer de deux courbes à un modèle : le risque instantané, le modèle à risques proportionnels de Cox, le hazard ratio et son interprétation, l'ajustement et l'hypothèse des risques proportionnels."
track: "section-G"
order: 69
duration: "14 min"
programItem: "G-9"
tags: ["modèle de Cox", "hazard ratio", "risque instantané", "risques proportionnels", "ajustement"]
level: "advanced"
sources: ["cox-1972", "collett-survival", "suissa-immortal"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Sous un modèle à risques proportionnels, un HR=0,70 pour une exposition binaire signifie :"
    options:
      - "Un risque instantané conditionnel inférieur de 30 % à la référence à un temps donné."
      - "Une survie cumulée égale à 70 % de la référence."
      - "Un risque instantané inférieur de 70 %."
    correct: 0
  - prompt: "Que signifie la proportionnalité pour des covariables fixes ?"
    options:
      - "Le rapport des risques instantanés est constant dans le temps."
      - "Le risque de base est constant dans le temps."
      - "Les effets s'ajoutent au risque de base."
    correct: 0
  - prompt: "Qu'apporte Cox au-delà d'un log-rank non ajusté ?"
    options:
      - "Il traite la censure contrairement au log-rank."
      - "Il estime des HR conditionnels avec covariables."
      - "Il résout automatiquement non-proportionnalité et confusion."
    correct: 1
---

<!-- step:title="Du test à la mesure d'association" -->
Le log-rank fournit une comparaison globale. Pour décrire l'association des covariables au délai d'événement, on peut modéliser les risques instantanés. Cox estime des HR conditionnels ; pour l'interprétation clinique, considérer aussi survie absolue à des horizons pertinents et moyenne restreinte. Un HR n'est pas un risque relatif cumulé.
<!-- /step -->

<!-- step:title="Le risque instantané" -->
Le hazard est le taux instantané d'événement conditionnellement à l'absence d'événement jusqu'au temps t :

$$h(t)=\lim_{\Delta t\downarrow0}\dfrac{P(t\le T<t+\Delta t\mid T\ge t)}{\Delta t}$$

Pour des délais continus, c'est une intensité par unité de temps, non une probabilité ; elle peut dépasser un. Le hazard cumulé H(t), intégrale du taux instantané, détermine la survie par S(t)=exp(−H(t)). Il ne faut pas le confondre avec la probabilité cumulée de l'événement, 1−S(t). La comparaison conditionne sur l'ensemble à risque, dont la composition évolue.
<!-- /step -->

<!-- step:title="Le modèle à risques proportionnels" viz="CoxPartialLikelihood" -->
Pour des prédicteurs fixes x,

$$h(t\mid x)=h_0(t)\exp(\beta_1x_1+\cdots+\beta_kx_k)$$

Le risque de base est non spécifié ; les coefficients sont estimés par vraisemblance partielle avec une méthode pour les événements simultanés. On peut ensuite estimer le hazard cumulé de base pour prédire la survie. Les covariables continues nécessitent une forme fonctionnelle adaptée.

:::key
Pour deux profils fixes, leur rapport des risques instantanés est constant dans le temps sous ce modèle. Le risque de base peut varier. Covariables ou coefficients dépendants du temps nécessitent un modèle étendu et modifient l'interprétation.
:::

**D'où vient le coefficient estimé ?** Lorsqu'un décès survient, la comparaison se fait parmi les personnes encore à risque juste avant ce temps. Pour un seul prédicteur binaire (x=1 pour ECOG 2–3), la probabilité conditionnelle que le décès appartienne au groupe 1 est proportionnelle à son poids. En notant n_0 et n_1 les effectifs à risque, on obtient

$$p_1(t;\beta)=\dfrac{n_1(t)e^\beta}{n_0(t)+n_1(t)e^\beta}$$

Avec d décès au même jour, dont d_1 dans le groupe 1, la contribution de Breslow à la log-vraisemblance partielle est

$$\ell_t(\beta)=d_1\beta-d\log(n_0+n_1e^\beta)$$

Son score est d_1 − d p_1. En additionnant ces contributions à chaque date d'événement, on cherche le coefficient où le score total s'annule et la log-vraisemblance est maximale. Le risque de base s'élimine de la comparaison conditionnelle ; il n'est pas nécessaire de spécifier une loi exponentielle de survie. Avec des ex æquo, Breslow est une approximation : la variance du log-rank classique n'est pas exactement l'information de cette vraisemblance.

:::howto
Dans l'illustration NCCTG, déplacez β et le jour d'événement. À β=0, les poids sont égaux et le score total est le contraste observé − attendu du log-rank, orienté ici vers ECOG 2–3. Cherchez ensuite le maximum : β≈0,689 et HR≈1,992. Ce calcul est une réanalyse univariée du suivi complet, non le modèle publié par les auteurs. Le maximum ne prouve pas les hypothèses, et n'est pas une prédiction individuelle.
:::
<!-- /step -->

<!-- step:title="Interpréter un hazard ratio" viz="HazardMechanism" -->
Pour x binaire et autres covariables fixées,

$$HR=\dfrac{h_0(t)e^{\beta}}{h_0(t)}=e^\beta$$

HR=1 indique des risques instantanés modélisés égaux, HR=0,70 un hazard conditionnel inférieur de 30 %, HR=1,40 un hazard supérieur de 40 %. Ce ne sont pas des variations relatives de probabilité cumulée. Exemple illustratif d'anticoagulant : HR=0,70 (IC95 % 0,55–0,89) exclut un au seuil correspondant sous le modèle ajusté ; cela ne suffit pas à établir intérêt clinique ou causalité.

:::howto
L'illustration adjacente construit des courbes théoriques à partir d'un hazard de référence constant et d'un HR modifiable avant et après 180 jours ; ce n'est ni un ajustement de Cox ni une reproduction de l'exemple d'anticoagulant. Pour profils fixes sous PH, S_1(t) est S_0(t) à la puissance HR. L'écart vertical n'est pas nécessairement constant. Des KM empiriques peuvent se croiser par hasard ; la séparation visuelle ne démontre pas la proportionnalité.
:::
<!-- /step -->

<!-- step:title="Ajustement et interprétation" -->
Un coefficient décrit un contraste conditionnel, aux autres covariables modélisées fixées en l'absence d'interactions pertinentes. Exemple illustratif : HR brut=0,60 puis HR ajusté sur âge et stade=0,82 :

$$HR_{\text{ajusté}}=0{,}82$$

Cette variation ne quantifie pas la confusion supprimée : le HR est non collapsible et les ensembles à risque évoluent. Une interprétation causale requiert estimand, plan et hypothèses d'identification. L'exposition dépendante du temps peut corriger le classement du temps immortel, non automatiquement la confusion dépendante du temps. Le HR ajusté n'est pas toujours une mesure causale appropriée, même en essai randomisé.
<!-- /step -->

<!-- step:title="Évaluer la proportionnalité" -->
Examiner les tendances temporelles des résidus de Schoenfeld mis à l'échelle et utiliser des tests adaptés, en considérant puissance et multiplicité des diagnostics. Pour profils fixes comparables, les courbes log-moins-log de survie peuvent être approximativement parallèles sous PH ; les KM brutes n'ont pas besoin d'un écart vertical constant. Les courbes de groupes non ajustées ne reflètent pas nécessairement la PH conditionnelle.

:::pitfall
Ni des KM non croisées ni un test diagnostique non significatif ne prouvent PH. Un HR unique peut masquer des différences précoces et tardives si PH échoue. Envisager effets dépendants du temps préspécifiés, stratification, survie à horizon fixe ou moyenne restreinte ; examiner aussi forme fonctionnelle, censure et observations influentes.
:::
Dans NCCTG, la réanalyse sur les mêmes 227 cas compare quatre modèles de Cox (Breslow pour les ex æquo). Le HR ECOG brut est 1,99 ; avec âge et sexe enregistré, il est 1,91 (IC95 % 1,34–2,71). Le test global d'interactions avec log(t/100) donne p=0,070 environ, et le test de l'âge quadratique p=0,633. Ces alternatives précises ne suffisent pas à établir les hypothèses, ni une validation externe. Le Game permet d'examiner les quatre modèles et de rédiger une conclusion prudente.
<!-- /step -->

<!-- step:title="À retenir" -->
- Le hazard est un taux conditionnel, pas une probabilité cumulée.
- Cox multiplie un risque de base non spécifié par un prédicteur exponentiel.
- HR=e^β pour un contraste unitaire dans un modèle log-hazard additif.
- HR conditionnel, risque relatif, différence de survie et effet causal sont distincts.
- Examiner proportionnalité et autres hypothèses ; rapporter incertitude et mesures absolues pertinentes.
<!-- /step -->
