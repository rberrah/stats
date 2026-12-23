---
id: "b-3-precision-moyenne"
slug: "b-3-precision-moyenne"
title: "Précision d'une moyenne ; comparaison à une valeur théorique"
description: "Intervalle de confiance d'une moyenne, comparaison à une valeur de référence, et calcul du nombre de sujets nécessaires."
track: "section-B"
order: 23
duration: "13 min"
programItem: "B-3"
tags: ["intervalle de confiance", "moyenne", "précision", "nombre de sujets"]
level: "intermediate"
sources: ["student-1908", "cochran-sampling", "armitage-berry"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Un intervalle de confiance à 95 % d'une moyenne vaut [4,3 ; 4,9] mmol/L. Interprétation correcte ?"
    options:
      - "95 % des patients de la population ont une valeur comprise entre 4,3 et 4,9 mmol/L : l'intervalle décrit la dispersion réelle des individus."
      - "Il y a 95 % de chances que la mesure du prochain patient tombe entre 4,3 et 4,9 mmol/L : c'est une prédiction individuelle."
      - "L'intervalle estime la vraie moyenne ; sous les hypothèses, le procédé la contient dans 95 % des échantillons répétés."
    correct: 2
  - prompt: "Pour diviser par deux la largeur d'un intervalle de confiance d'une moyenne, il faut :"
    options:
      - "multiplier le nombre de sujets par quatre, car la précision progresse comme la racine de n."
      - "doubler le nombre de sujets, car la largeur diminue proportionnellement à leur nombre."
      - "multiplier le nombre de sujets par seize, la précision ne progressant que très lentement."
    correct: 0
  - prompt: "Transfert (exemple fictif) : avec 100 sujets, la largeur est de 0,60 mmol/L. Dans une nouvelle population, l'écart-type augmente de 50 %. Quel effectif vise une largeur de 0,30 mmol/L, à quantile critique constant ?"
    options:
      - "400 sujets"
      - "900 sujets"
      - "600 sujets"
    correct: 1
---

<!-- step:title="Une moyenne sans sa précision ne veut rien dire" -->
Un laboratoire annonce que la CRP moyenne de son échantillon de patients est de 8 mg/L. Question immédiate : **à quel point peut-on s'y fier ?** À dispersion et plan comparables, une moyenne calculée sur 4 patients est généralement moins précise que sur 900. Un grand effectif ne corrige pas un biais de sélection.

Donner une moyenne sans indiquer sa précision, c'est donner une adresse sans le numéro de rue. L'outil qui exprime cette précision est l'**intervalle de confiance** : une fourchette de valeurs plausibles pour la vraie moyenne $\mu$ de la population.
<!-- /step -->

<!-- step:title="Construire l'intervalle de confiance" viz="MeanConfidence" -->
On sait (chapitre B-1) que la moyenne observée $\bar{x}$ fluctue autour de $\mu$ avec une erreur-standard $s/\sqrt{n}$. L'intervalle de confiance à 95 % encadre $\bar{x}$ de part et d'autre :

$$\bar{x} \pm t \cdot \frac{s}{\sqrt{n}}$$

Le coefficient $t$ est le quantile à 97,5 % de Student, avec $n-1$ degrés de liberté. La couverture nominale est exacte sous échantillonnage indépendant normal. Pour un grand échantillon, $t \approx 2$ (précisément 1,96) ; pour un petit échantillon, $t$ est un peu plus grand (par exemple 2,26 pour $n = 10$).

:::howto
**Comment lire le schéma.** Le graphique reprend le résumé fictif de glycémie de l'exemple suivant (moyenne 5,2 mmol/L et écart-type 0,6). Modifiez l'effectif et l'écart-type : comparez l'intervalle de Student à celui obtenu en remplaçant son quantile par 1,96. Pour n=5, utiliser 1,96 avec un écart-type estimé ne couvre la vraie moyenne que dans environ 87,84 % des études normales indépendantes ; Student couvre 95 %. La dispersion individuelle n'est pas l'erreur-standard. L'illustration tient la moyenne fixe : ce ne sont pas des échantillons supplémentaires observés.
:::
<!-- /step -->

<!-- step:title="Un exemple chiffré" -->
On mesure la glycémie à jeun chez $n = 25$ volontaires. On trouve $\bar{x} = 5{,}2$ mmol/L et $s = 0{,}6$ mmol/L. L'erreur-standard vaut :

$$\frac{s}{\sqrt{n}} = \frac{0{,}6}{\sqrt{25}} = \frac{0{,}6}{5} = 0{,}12 \text{ mmol/L}$$

Pour $n-1 = 24$ degrés de liberté, la table donne $t \approx 2{,}06$. D'où la demi-largeur :

$$2{,}06 \times 0{,}12 \approx 0{,}25 \text{ mmol/L}$$

L'intervalle de confiance à 95 % est donc :

$$5{,}2 \pm 0{,}25 \;\Rightarrow\; [\,4{,}95\;;\;5{,}45\,] \text{ mmol/L}$$

L'IC à 95 % de la moyenne de population est [4,95 ; 5,45] mmol/L. Le niveau de confiance décrit la couverture du procédé sous ses hypothèses, non une probabilité attachée à cet intervalle.
<!-- /step -->

<!-- step:title="Comparer à une valeur théorique" -->
Souvent, on veut savoir si une moyenne s'écarte d'une **valeur de référence** connue $\mu_0$ : la norme d'un dosage, une valeur cible, un standard réglementaire.

La règle est simple et se lit directement sur l'intervalle de confiance :

:::key
Si la valeur de référence $\mu_0$ **tombe à l'intérieur** de l'intervalle de confiance, le test bilatéral correspondant ne rejette pas l'égalité à 5 % ; cela ne démontre ni égalité ni équivalence. Si $\mu_0$ **tombe en dehors**, l'écart est significatif au risque de 5 %.
:::

Suite de l'exemple : prenons comme référence illustrative de glycémie à jeun $\mu_0 = 5{,}0$ mmol/L. Elle **appartient** à l'intervalle [4,95 ; 5,45]. Conclusion : la glycémie moyenne de cet échantillon ne diffère pas significativement de cette référence. Formellement, cela revient à calculer $t = (\bar{x}-\mu_0)/(s/\sqrt{n})$ et à le comparer à la table — les deux approches donnent toujours la même décision.
<!-- /step -->

<!-- step:title="Combien de sujets faut-il ?" -->
La demi-largeur de l'intervalle est $i = t \cdot s/\sqrt{n}$. Fixez d'abord la précision $i$ que vous voulez atteindre, puis renversez la formule pour trouver l'effectif :

$$n \approx \left(\frac{t \cdot s}{i}\right)^2$$

Exemple : vous visez une glycémie moyenne connue à ±0,10 mmol/L près (donc $i = 0{,}10$), en supposant $s \approx 0{,}6$ et $t \approx 2$ :

$$n \approx \left(\frac{2 \times 0{,}6}{0{,}10}\right)^2 = 12^2 = 144 \text{ sujets}$$

Remarquez le carré : viser une précision **deux fois** plus fine (passer de 0,20 à 0,10) exige **quatre fois** plus de sujets. C'est une approximation de dimensionnement : le quantile de Student dépend de n et il faut anticiper la variance, arrondir au supérieur et tenir compte des pertes et du plan d'étude.
<!-- /step -->

<!-- step:title="Piège classique" -->
:::pitfall
L'intervalle de confiance à 95 % **ne contient pas 95 % des patients**. Il encadre la **moyenne** de la population, pas les individus. Un IC très étroit (grand $n$) coexiste parfaitement avec des patients très dispersés : il dit seulement qu'on connaît bien le centre, pas que tout le monde est proche du centre. Pour décrire l'étalement des individus, c'est l'écart-type $s$ qu'il faut citer, pas l'intervalle de confiance de la moyenne.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Une moyenne se donne toujours avec sa **précision** : l'intervalle de confiance $\bar{x} \pm t\,s/\sqrt{n}$.
- Le coefficient $t$ (table de Student, $n-1$ ddl) vaut environ 2 pour un grand échantillon, un peu plus pour un petit.
- **Comparaison à une référence** $\mu_0$ : si $\mu_0$ est dans l'IC, pas de différence significative ; si elle est dehors, différence au risque de 5 %.
- **Nombre de sujets** : $n \approx (t\,s/i)^2$ ; diviser la largeur par 2 exige de **quadrupler** l'effectif.
- L'IC de la moyenne encadre le **centre** de la population, jamais l'étalement des individus.
<!-- /step -->
