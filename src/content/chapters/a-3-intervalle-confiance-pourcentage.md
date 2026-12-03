---
id: "a-3-intervalle-confiance-pourcentage"
slug: "a-3-intervalle-confiance-pourcentage"
title: "Précision d'un pourcentage : l'intervalle de confiance"
description: "Encadrer la vraie proportion à partir d'une fréquence observée, et en déduire le nombre de sujets nécessaire."
track: "section-A"
order: 13
duration: "12 min"
programItem: "A-3"
tags: ["intervalle de confiance", "précision", "nombre de sujets", "estimation"]
level: "beginner"
sources: ["wilson-1927", "cochran-sampling", "altman", "brown-cai-dasgupta-2001"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "L'intervalle de confiance à 95 % d'un pourcentage f observé sur n sujets est environ :"
    options:
      - "f ± 1,96 × √(f(1−f)/n)"
      - "f ± 1,96 × f(1−f)/n"
      - "f ± 1,96 × √(f(1−f))"
    correct: 0
  - prompt: "Un IC à 95 % de [11 % ; 19 %] signifie que :"
    options:
      - "la vraie proportion a exactement 95 % de chances d'être entre 11 % et 19 %"
      - "il y a 95 % de chances que le prochain patient soit dans cet intervalle"
      - "la méthode produit des intervalles contenant la vraie proportion dans environ 95 % des études répétées, sous ses hypothèses"
    correct: 2
  - prompt: "Pour diviser par deux la largeur d'un intervalle de confiance, il faut environ :"
    options:
      - "multiplier le nombre de sujets par 4"
      - "multiplier le nombre de sujets par 2"
      - "diviser le nombre de sujets par 2"
    correct: 0
---

<!-- step:title="Renverser la question du test" -->
Les chapitres précédents partaient d'une proportion vraie connue ($p$ ou $p_0$) pour prévoir les fluctuations de $f$. En pratique, c'est l'inverse : on **observe** $f$ et l'on ignore $p$.

Un exemple. Un service teste la tolérance d'un nouveau médicament : sur **300 patients**, **45 signalent un effet indésirable**, soit $f = 0{,}15$, c'est-à-dire 15 %.

Annoncer « 15 % » sans préciser son incertitude serait incomplet : ce chiffre repose sur un échantillon et aurait été un peu différent avec 300 autres patients. La vraie question n'est pas « combien exactement ? » mais **« dans quelle fourchette se trouve raisonnablement la vraie proportion ? »**. Cette fourchette est l'*intervalle de confiance*.
<!-- /step -->

<!-- step:title="Construire l'intervalle à 95 %" -->
Le raisonnement reprend l'écart-réduit. Sous approximation normale, $f$ tombe à moins de 1,96 écart-type de $p$ dans environ 95 % des échantillons. En renversant cette phrase, on encadre $p$ autour de $f$. Comme on ne connaît pas $p$, on estime l'écart-type avec la fréquence observée elle-même :

$$\text{IC}_{95\%} = f \pm 1{,}96 \sqrt{\dfrac{f(1-f)}{n}}$$

La quantité $\sqrt{f(1-f)/n}$ est l'erreur-standard estimée ; le facteur 1,96 fixe le niveau de confiance à 95 %.

:::recall
**Le 1,96, encore lui.** Il vaut pour une confiance de 95 % parce qu'il laisse 2,5 % de chaque côté de la loi normale (5 % au total). Voulez-vous une fourchette « à 99 % » ? Remplacez 1,96 par **2,58**, et elle s'élargit. À 90 %, prenez **1,64**. L'origine de ces valeurs est détaillée au chapitre A‑1.
:::

Sur nos 300 patients :

$$\sqrt{\dfrac{0{,}15 \times 0{,}85}{300}} = \sqrt{0{,}000425} \approx 0{,}0206$$

$$1{,}96 \times 0{,}0206 \approx 0{,}040$$

$$\text{IC}_{95\%} = 0{,}15 \pm 0{,}040 = [\,0{,}11\ ;\ 0{,}19\,]$$

L'intervalle de confiance approché du taux d'effets indésirables est **[11 % ; 19 %]**. La demi-largeur, 4 points, décrit la *précision* de l'estimation. Cet IC de Wald peut avoir une couverture médiocre aux petits effectifs ou près de 0 et 1 ; un IC de Wilson est alors généralement préférable.
<!-- /step -->

<!-- step:title="Ce que l'intervalle veut (et ne veut pas) dire" viz="IntervalleConfiance" -->
:::howto
**Comment lire le schéma.** Chaque trait horizontal est l'intervalle de confiance d'un échantillon différent, tous tirés de la même population. La ligne verticale est la vraie proportion $p$. Rééchantillonnez, puis basculez entre Wald et Wilson sur les **mêmes** 25 tirages. Les traits en tirets manquent la vraie proportion. La couverture calculée au-dessus additionne les probabilités binomiales de tous les résultats possibles : elle ne fluctue pas avec ces 25 tirages. Essayez p = 1 % et n = 20 ; Wald couvre environ 18,21 % et Wilson 98,31 %. Les deux visent 95 %, sans garantir exactement 95 %.
:::

L'interprétation correcte porte sur la **méthode**, pas sur un intervalle unique : « si l'on répétait l'étude un grand nombre de fois, environ 95 % des intervalles ainsi construits contiendraient la vraie proportion $p$ si la méthode est bien calibrée ».

:::pitfall
Un IC à 95 % ne signifie **pas** que 95 % des patients sont dans l'intervalle (il porte sur *une proportion*, pas sur des individus), ni que $p$ « a 95 % de chances » d'être dans *cet* intervalle-ci : une fois calculé, l'intervalle contient $p$ ou ne le contient pas. La probabilité qualifie le procédé, pas le résultat obtenu.
:::

**Pourquoi Wilson peut mieux se comporter.** Pour un nombre de succès binomial, Wilson inverse le test de score : l'erreur-standard est calculée sous la valeur candidate $p_0$. Il conserve les valeurs satisfaisant

$$|f-p_0|\leq 1.96\sqrt{p_0(1-p_0)/n}.$$

Si aucun événement n'est observé sur 20 sujets, Wald donne [0 ; 0] %, tandis que Wilson donne environ [0 ; 16,11] %. Zéro observation n'est pas preuve d'un risque nul. Wilson reste un intervalle approximatif ; sa couverture discrète peut être supérieure ou inférieure à 95 %. L'atelier suppose des observations de Bernoulli indépendantes.

**Transfert aux Games :** Wisconsin utilise Wilson pour la sensibilité et la spécificité à un seuil exploratoire ; ces IC ponctuels ne corrigent pas la sélection du seuil. RECOVERY utilise un IC log-Wald du RR et un IC de Wald de la différence de risques, non un IC de proportion unique. NCCTG utilise des IC ponctuels de Kaplan–Meier tenant compte de la censure ; une proportion brute ne remplace pas l'estimateur de survie. Dans chaque cas, choisir l'intervalle à partir de l'estimand et du plan, non du résultat.
<!-- /step -->

<!-- step:title="Lien avec le test, et rôle de la largeur" -->
Intervalle de confiance et test disent **presque** la même chose sous deux angles. En règle générale, si une valeur théorique $p_0$ tombe **en dehors** de l'IC à 95 %, le test bilatéral de « $p = p_0$ » est significatif à 5 % — et réciproquement. L'équivalence n'est toutefois **pas exacte** pour un pourcentage : l'IC estime l'erreur-standard sur la fréquence observée $f$, alors que le test l'estime sous $H_0$ sur $p_0$. Au voisinage d'une borne, les deux peuvent donc diverger.

Ainsi, notre IC $[11\%\,;\,19\%]$ exclut par exemple 8 % : comparer nos 15 % à une référence de 8 % donnerait un test significatif. Il inclut en revanche 13 % : une référence de 13 % serait compatible avec nos données.

La largeur de l'intervalle mesure la précision, et elle dépend de $n$ sous la racine. Pour **diviser la largeur par deux**, il faut **quadrupler l'effectif** : la précision se paie cher.
<!-- /step -->

<!-- step:title="Combien de sujets pour la précision voulue ?" -->
On peut retourner la formule *avant* l'étude pour dimensionner l'échantillon. Si l'on vise une demi-largeur $i$ (précision souhaitée) autour d'une proportion attendue $f$ :

$$n = \dfrac{1{,}96^2 \; f\,(1-f)}{i^2}$$

Supposons que l'on veuille estimer notre taux d'effets indésirables (attendu autour de 15 %) à **± 3 points** près ($i = 0{,}03$) :

$$n = \dfrac{1{,}96^2 \times 0{,}15 \times 0{,}85}{0{,}03^2} = \dfrac{3{,}84 \times 0{,}1275}{0{,}0009} \approx 544$$

Il faudrait environ **545 patients**. Quand on n'a aucune idée de $f$, on prend le cas le plus défavorable $f = 0{,}5$ (qui maximise $f(1-f)$), ce qui gonfle l'effectif requis.

:::key
La précision d'un pourcentage se pilote *avant* l'étude : fixez la demi-largeur $i$ voulue, et $n = 1{,}96^2 f(1-f)/i^2$ donne le nombre de sujets nécessaire.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Rapporter l'incertitude d'un pourcentage avec un intervalle adapté au plan. Formule approximative de Wald : $f \pm 1{,}96\sqrt{f(1-f)/n}$.
- L'IC à 95 % encadre la **vraie proportion** ; l'interprétation porte sur la méthode : une procédure bien calibrée couvre $p$ dans environ 95 % des études répétées.
- Il ne décrit ni la dispersion des individus, ni une probabilité attachée à l'intervalle une fois calculé.
- IC et test sont deux faces d'une même pièce : $p_0$ hors de l'IC ≈ test significatif à 5 % (équivalence non exacte pour un pourcentage — voir plus haut).
- Diviser la largeur par 2 exige de **quadrupler $n$** ; on dimensionne l'étude avec $n = 1{,}96^2 f(1-f)/i^2$.
<!-- /step -->
