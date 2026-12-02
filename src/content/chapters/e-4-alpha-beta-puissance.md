---
id: "e-4-alpha-beta-puissance"
slug: "e-4-alpha-beta-puissance"
title: "α, β, puissance et taille d'échantillon : la synthèse"
description: "Le risque α qu'on fixe, le risque β qui dépend de l'effet et de l'effectif, la puissance qui les relie, et pourquoi « non significatif » ne veut jamais dire « pas de différence »."
track: "section-E"
order: 54
duration: "12 min"
programItem: "E-4"
tags: ["risque alpha", "risque beta", "puissance", "nombre de sujets", "taille d'échantillon"]
level: "intermediate"
sources: ["neyman-pearson-1933", "fisher-1925", "altman-bland-nonsig", "altman", "schuirmann-1987"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Le risque β (deuxième espèce) dépend de plusieurs facteurs. Lequel N'influence PAS β ?"
    options:
      - "La taille de l'effet réel que l'on cherche à détecter"
      - "L'effectif total de l'échantillon inclus dans l'étude"
      - "La taille de la population, sous échantillonnage indépendant d'une population effectivement grande (correction de population finie négligeable)"
    correct: 2
  - prompt: "Un essai ne trouve pas de différence significative (p > 0,05) entre deux traitements, mais n'incluait que 12 patients. La conclusion correcte est :"
    options:
      - "Les deux traitements sont équivalents, la preuve est faite"
      - "Le test ne rejette pas H₀ ; des différences importantes peuvent rester compatibles avec les données"
      - "Il faut relancer le test avec α = 0,10 pour atteindre le seuil"
    correct: 1
---

<!-- step:title="Deux façons de se tromper" -->
Chaque fois qu'on conclut un test, on peut se tromper de deux manières opposées. Toute cette synthèse consiste à les nommer, les mesurer, et comprendre ce qui les gouverne.

- **Conclure à une différence qui n'existe pas** : le test « détecte » un effet dû au seul hasard de l'échantillonnage. C'est une **erreur de première espèce** : sous H₀, sa probabilité est au plus le niveau nominal α si le test est valide.
- **Rater une différence qui existe** : l'effet est réel mais le test ne le voit pas. C'est l'**erreur de deuxième espèce** : sa probabilité β dépend de l'alternative vraie et du plan.

Ces deux risques ne se comportent pas du tout de la même façon. L'un se décide, l'autre se subit (en partie). C'est cette asymétrie qu'il faut maîtriser.
<!-- /step -->

<!-- step:title="α : un risque que l'on fixe d'avance" -->
Le risque $\alpha$ a une propriété remarquable : c'est **vous** qui le choisissez, avant l'expérience. Par convention on prend le plus souvent $\alpha = 0{,}05$, soit une probabilité de rejet sous H₀ d'au plus 5 % pour un test valide.

La valeur p est la probabilité sous H₀ d'une statistique au moins aussi extrême selon la règle du test. Ce n'est pas la probabilité que le résultat soit dû au hasard ou que H₀ soit vraie. La règle usuelle est p ≤ α.

Baisser $\alpha$ (par exemple à 0,01) rend le test plus **prudent** : moins de faux positifs. Mais rien n'est gratuit — nous allons voir que cette prudence se paie en risque de rater les vraies différences.

:::key
$\alpha$ est **fixé a priori** par l'expérimentateur, indépendamment des données. Préspécifier aussi l'alternative et le contrôle de multiplicité. La calibration effective dépend de la procédure et de ses hypothèses.
:::
<!-- /step -->

<!-- step:title="β : un risque qui dépend de l'effet et de l'effectif" -->
Le risque $\beta$ est d'une tout autre nature : on ne le fixe pas, il **résulte** de la situation. Trois leviers le commandent :

- **La taille de l'effet réel.** Une grosse différence est facile à détecter → $\beta$ petit. Une différence minuscule se noie dans le bruit → $\beta$ grand. Un effet énorme ne se rate presque jamais ; un effet ténu se rate souvent.
- **L'effectif $n$.** Plus l'échantillon est grand, plus la fluctuation d'échantillonnage est faible, plus une vraie différence ressort → $\beta$ diminue quand $n$ augmente. C'est le levier que l'expérimentateur maîtrise le mieux.
- **Le risque $\alpha$ choisi et la variabilité.** Rendre le test plus prudent (baisser $\alpha$) augmente mécaniquement $\beta$ : les deux risques tirent en sens inverse. Et plus les données sont dispersées (grand écart-type), plus $\beta$ grimpe.

:::pitfall
Le compromis concerne le déplacement du seuil à plan et famille de tests fixés. Une meilleure mesure, un appariement pertinent, une meilleure allocation ou davantage d'information peuvent améliorer ce compromis.
:::
<!-- /step -->

<!-- step:title="Visualiser le jeu des deux risques" viz="RisquesAlphaBeta" -->
Le schéma montre les deux distributions en présence : celle attendue **si l'hypothèse nulle est vraie** (pas de différence) et celle attendue **si la différence réelle existe**. Le seuil de décision, fixé par $\alpha$, sépare la zone où l'on conclut « différence » de celle où H₀ n'est pas rejetée. Le schéma représente un test unilatéral à droite.

Les deux courbes se chevauchent : c'est dans ce recouvrement que naissent les deux erreurs. La queue de la courbe nulle qui déborde au-delà du seuil, c'est $\alpha$. La part de la courbe « effet réel » qui reste en deçà du seuil, c'est $\beta$.

:::howto
**Comment lire le schéma.** Déplacez le seuil : le poussez vers la droite réduit $\alpha$ (moins de faux positifs) mais gonfle $\beta$ (plus de faux négatifs) — les deux zones se déplacent en sens inverse. Augmentez la séparation standardisée : à seuil nul fixé, β diminue tandis que α reste constant. Avec une séparation accrue, on peut choisir un nouveau seuil réduisant simultanément α et β. Ce schéma unilatéral n'est pas la région de rejet bilatérale.
:::
<!-- /step -->

<!-- step:title="La puissance : la capacité à voir ce qui existe" -->
On préfère souvent raisonner sur le complément de $\beta$ : la **puissance**, définie par

$$\text{puissance} = 1 - \beta$$

C'est la probabilité de **détecter** une différence quand elle existe vraiment. Une puissance de 0,80 signifie : « pour cet effet vrai spécifié et ce modèle, la probabilité de rejet est de 80 % » (β=20 %), pas pour tout effet non nul. On vise souvent 0,80 ou 0,90 selon les conséquences des erreurs.

Tout ce qui fait baisser $\beta$ fait monter la puissance : un effet plus grand, un échantillon plus grand, une variabilité plus faible. La puissance est donc la **qualité d'un test à détecter**, et c'est une quantité que l'on planifie sous hypothèses, sans garantie de détection.

:::note
Une étude peut être « négative » pour deux raisons opposées : soit parce qu'il n'y a réellement rien, soit parce qu'elle était trop faible pour voir quelque chose. La puissance se planifie avant l'étude ; ensuite interpréter l'estimation et son IC plutôt que la puissance observée calculée à partir de l'effet estimé.
:::
<!-- /step -->

<!-- step:title="Le nombre de sujets nécessaire" -->
Renversons la logique. Au lieu de subir $\beta$, on décide à l'avance de la puissance voulue et on en **déduit l'effectif** à recruter. C'est le calcul du **nombre de sujets nécessaire (NSN)**, pour un plan d'étude nécessitant un dimensionnement sur la puissance.

Pour le lancer, il faut fixer quatre ingrédients :

1. le niveau α, le caractère uni/bilatéral et la multiplicité ;
2. la puissance voulue $1-\beta$ (souvent 0,80) ;
3. la **différence minimale** que l'on juge cliniquement intéressante de détecter ;
4. la variabilité ou les probabilités d'événement anticipées, l'allocation, la dépendance et les pertes attendues.

L'intuition de la formule : l'effectif nécessaire **augmente** avec la variabilité et avec l'exigence de puissance, mais **s'effondre** quand la différence à détecter est grande. Pour une comparaison simple de moyennes à α, puissance et allocation fixés, n varie approximativement comme le carré de l'écart-type divisé par le carré de la différence visée :

$$n \ \propto\ \frac{\sigma^2}{\Delta^2}$$

Traduction concrète : vouloir détecter une différence **deux fois plus petite** exige environ **quatre fois plus** de sujets. C'est pourquoi les petits effets cliniques coûtent des essais gigantesques.

:::key
On ne calcule pas le NSN *après* l'étude pour se rassurer : on le calcule **avant**, pour planifier la puissance conditionnelle aux hypothèses. Arrondir au supérieur, tenir compte des pertes et explorer l'incertitude des hypothèses.
:::
<!-- /step -->

<!-- step:title="« Non significatif » n'est pas « pas de différence »" -->
Voici la confusion la plus lourde de conséquences en lecture d'article, et la synthèse de tout ce chapitre.

Un résultat **non significatif** ($p > \alpha$) signifie seulement : « je n'ai pas réuni assez de preuves pour rejeter l'hypothèse nulle ». Cela ne prouve **pas** que l'hypothèse nulle est vraie. L'absence de preuve n'est pas la preuve de l'absence.

Pourquoi ? Parce qu'un $p$ non significatif peut venir de deux mondes très différents : soit il n'y a réellement aucune différence, soit il y en a une mais l'étude, **trop peu puissante** (effectif trop faible), n'a pas su la voir. L'effectif de 12 ne suffit pas à établir la puissance sans préciser l'effet cible et les hypothèses.

:::pitfall
Conclure « les deux traitements sont équivalents » à partir d'un simple $p > 0{,}05$ est une faute classique. L'équivalence requiert des marges cliniques préspécifiées et une inférence adaptée. Pour deux tests unilatéraux à 5 % (TOST), l'IC à 90 % correspondant doit être entièrement dans les marges, sous les hypothèses de la méthode. Un p de supériorité non significatif est insuffisant.
:::

Le bon réflexe devant un résultat négatif : regarder l'**intervalle de confiance** de la différence et l'**effectif**. Un intervalle large qui englobe des effets cliniquement importants indique une imprécision pour la question clinique, non une équivalence.
<!-- /step -->

<!-- step:title="À retenir" -->
- Deux erreurs : **faux positif** (risque $\alpha$) et **faux négatif** (risque $\beta$).
- $\alpha$ est **fixé a priori** (souvent 0,05) ; il ne dépend pas des données.
- $\beta$ **dépend** de la taille de l'effet, de l'effectif $n$, de la variabilité et de $\alpha$. À $n$ fixé, $\alpha$ et $\beta$ varient en **sens inverse**.
- La **puissance** $= 1 - \beta$ est la probabilité de rejet à une alternative spécifiée ; on vise souvent 0,80 ou 0,90. On l'augmente surtout en augmentant $n$.
- Le **nombre de sujets nécessaire** se calcule *avant* l'étude à partir de $\alpha$, de la puissance, de la différence à détecter et de la variabilité : $n \propto \sigma^2 / \Delta^2$ (viser un effet deux fois plus petit ≈ quatre fois plus de sujets).
- **« Non significatif » ≠ « pas de différence »** : un résultat négatif peut simplement traduire un **manque de puissance**. L'absence de preuve n'est pas la preuve de l'absence.
<!-- /step -->
