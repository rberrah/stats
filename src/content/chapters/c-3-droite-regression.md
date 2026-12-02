---
id: "c-3-droite-regression"
slug: "c-3-droite-regression"
title: "La droite de régression : estimation et prédiction"
description: "Comment la méthode des moindres carrés ajuste la droite y = ax + b, ce que valent pente et prédiction, et pourquoi extrapoler hors du domaine observé est dangereux."
track: "section-C"
order: 33
duration: "12 min"
programItem: "C-3"
tags: ["régression", "moindres carrés", "pente", "prédiction", "extrapolation"]
level: "intermediate"
sources: ["galton-1886", "armitage-berry", "schwartz"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "La droite de régression de la PAS sur l'âge est y = 0,80 x + 97 (x en années, y en mmHg). Comment interpréter la pente 0,80 ?"
    options:
      - "La moyenne ajustée de PAS est supérieure de 0,80 mmHg par année d'âge supplémentaire"
      - "L'âge explique environ 80 % de la variabilité observée de la PAS dans l'échantillon"
      - "En moyenne, chaque mmHg de PAS supplémentaire correspond à 0,80 année d'âge"
    correct: 0
  - prompt: "Pourquoi la méthode s'appelle-t-elle « moindres carrés » ?"
    options:
      - "Elle minimise la somme des carrés des écarts verticaux des points à la droite"
      - "Elle minimise la somme des carrés des écarts horizontaux des points à la droite"
      - "Elle minimise la somme des carrés des distances perpendiculaires à la droite"
    correct: 0
---

<!-- step:title="Une droite pour résumer la tendance" -->
La corrélation décrit une liaison linéaire dans l'échantillon, sans garantir l'utilité prédictive ($r \approx 0{,}91$). Reste à savoir *comment*. On veut une règle : « à tel âge, telle PAS attendue ». Géométriquement, on cherche **la droite qui passe au mieux à travers le nuage**.

Mais « au mieux » selon quel critère ? Une infinité de droites traversent un nuage. Il faut une définition précise du meilleur ajustement — et c'est là qu'intervient la méthode des moindres carrés.

La droite s'écrit :

$$y = a\,x + b$$

où $a$ est la **pente** (de combien $y$ change quand $x$ augmente d'une unité) et $b$ l'**ordonnée à l'origine** (la valeur de $y$ prédite quand $x = 0$).
<!-- /step -->

<!-- step:title="La droite des moindres carrés" viz="RegressionMechanism" -->
Pour chaque individu, l'écart vertical entre son point et la droite s'appelle le **résidu** : c'est l'écart d'ajustement dans l'échantillon, non une erreur prédictive évaluée indépendamment. Une bonne droite rend ces résidus globalement petits.

La méthode des **moindres carrés** choisit la droite qui rend **minimale la somme des carrés des résidus**. Pourquoi les carrés ? Pour que les écarts positifs et négatifs ne s'annulent pas, et pour pénaliser lourdement les grosses erreurs.

Cette droite a deux propriétés remarquables : elle passe toujours par le point moyen $(\bar{x}, \bar{y})$, et sa pente se calcule directement à partir des mêmes sommes que $r$ :

$$a = \dfrac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}, \qquad b = \bar{y} - a\,\bar{x}$$

:::howto
**Comment lire le schéma.** L'atelier conserve les cinq observations illustratives de C-1. Modifiez la pente et la PAS ajustée à 50 ans, puis comparez les résidus verticaux et leur somme des carrés au minimum. Ajustez la droite, puis déplacez l'âge de prédiction pour distinguer IC de la moyenne et intervalle individuel calculés sur l'ajustement optimal.
:::
<!-- /step -->

<!-- step:title="Pente et ordonnée : le calcul" -->
Sur nos cinq adultes, nous avions $\sum (x_i-\bar{x})(y_i-\bar{y}) = 800$ et $\sum (x_i-\bar{x})^2 = 1000$, avec $\bar{x} = 50$ et $\bar{y} = 137$. D'où :

$$a = \dfrac{800}{1000} = 0{,}80 \qquad b = 137 - 0{,}80 \times 50 = 97$$

La droite est donc :

$$y = 0{,}80\,x + 97$$

**La pente est le résultat le plus important.** Ici $a = 0{,}80$ mmHg par année : dans le modèle ajusté, un an d'âge supplémentaire correspond à une PAS moyenne supérieure de $0{,}80$ mmHg, sans interprétation causale ou longitudinale individuelle. L'ordonnée $b = 97$ mmHg serait la PAS « prédite » à l'âge $0$ — une valeur formelle, dénuée de sens biologique ici, sur laquelle nous reviendrons.

:::note
Ne confondez pas $a$ et $r$. La **pente** $a$ a une unité (mmHg par an) et dépend des échelles ; le coefficient $r$ est un nombre pur, sans unité. Une pente forte n'implique pas une corrélation forte, et inversement : un nuage très dispersé peut avoir une pente marquée mais un $r$ médiocre.
:::
<!-- /step -->

<!-- step:title="Prédire — et avec quelle incertitude" -->
La droite sert à prédire. Pour un patient de 45 ans :

$$\hat{y} = 0{,}80 \times 45 + 97 = 133 \text{ mmHg}$$

Mais ce $133$ est une **moyenne attendue**, pas une certitude. Les points réels s'écartaient de la droite ; un nouveau patient de 45 ans en fera autant. On mesure cette dispersion résiduelle par l'**écart-type des résidus** :

$$s_{\text{res}} = \sqrt{\dfrac{\sum (y_i - \hat{y}_i)^2}{n-2}} = \sqrt{\dfrac{136}{3}} \approx 6{,}7 \text{ mmHg}$$

Sous les hypothèses du modèle linéaire à erreurs indépendantes normales de variance commune, l'IC à 95 % de la moyenne en $x_0$ a pour demi-largeur $t_{0.975,n-2}s_{\text{res}}\sqrt{h}$, avec $h=1/n+(x_0-\bar{x})^2/S_{xx}$. L'intervalle de prédiction individuel utilise $t_{0.975,n-2}s_{\text{res}}\sqrt{1+h}$. À 45 ans, $h=0{,}225$ et $t\approx3{,}182$ : IC de la moyenne **[122,84 ; 143,16] mmHg**, intervalle de prédiction **[109,28 ; 156,72] mmHg**. Prendre ± deux écarts-types résiduels négligerait l'incertitude d'ajustement et le petit effectif. Exemple illustratif, non validé cliniquement.

:::key
Distinguer **IC de la moyenne conditionnelle** et **intervalle de prédiction individuel**. Sous le modèle, ils s'élargissent avec la dispersion résiduelle et la distance au centre du prédicteur ; le second inclut aussi la variabilité individuelle.
:::
<!-- /step -->

<!-- step:title="Piège : l'extrapolation" -->
La droite $y = 0{,}80\,x + 97$ a été ajustée entre 30 et 70 ans. Rien n'autorise à l'utiliser en dehors.

Prédisons la PAS d'un nouveau-né ($x = 0$) : le modèle annonce $97$ mmHg — une extrapolation sans validité démontrée. Prédisons celle d'une personne âgée de 120 ans ($x = 120$) : $0{,}80 \times 120 + 97 = 193$ mmHg, ou pour un âge de 200 ans, une valeur absurde. Les données ne soutiennent pas directement la relation hors de la plage observée ; même dans cette plage, la linéarité doit être évaluée.

:::pitfall
**Extrapoler, c'est prolonger la droite là où aucune donnée ne la soutient.** C'est l'erreur la plus fréquente et la plus grave de la régression : le calcul reste possible, il donne un nombre, mais ce nombre n'a aucune garantie. Ne prédisez jamais hors du domaine des $x$ observés sans le dire explicitement.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- La régression cherche la **droite des moindres carrés** : celle qui minimise la somme des carrés des résidus (écarts verticaux points-droite).
- Elle passe par le point moyen $(\bar{x}, \bar{y})$ ; sa **pente** $a$ dit de combien $y$ varie par unité de $x$, son ordonnée $b$ la valeur prédite en $x = 0$.
- **Pente $a$ ≠ coefficient $r$** : $a$ a une unité et dépend des échelles, $r$ est un nombre pur.
- Une prédiction $\hat{y} = a x + b$ est une **moyenne attendue**, toujours entachée d'incertitude (écart-type des résidus $s_{\text{res}}$).
- **Ne jamais extrapoler** hors de la plage des $x$ observés : la droite y devient une pure spéculation.
<!-- /step -->
