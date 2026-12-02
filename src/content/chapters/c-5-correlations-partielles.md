---
id: "c-5-correlations-partielles"
slug: "c-5-correlations-partielles"
title: "Liaisons multiples et corrélations partielles"
description: "Comment une troisième variable peut fabriquer ou masquer une corrélation, comment la corrélation partielle la neutralise, et pourquoi corrélation n'est jamais causalité."
track: "section-C"
order: 35
duration: "12 min"
programItem: "C-5"
tags: ["corrélation partielle", "facteur de confusion", "régression multiple", "causalité"]
level: "advanced"
sources: ["rothman", "hill-criteria", "armitage-berry", "hernan-robins-whatif"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "On observe une corrélation r = 0,50 entre café et risque cardiovasculaire. Après avoir tenu compte du tabac, la corrélation partielle chute à 0,02. Que conclure ?"
    options:
      - "La liaison résiduelle linéaire est réduite après ajustement ; c'est compatible avec une confusion par le tabac, sans la démontrer"
      - "À tabac constant, le café garde un effet propre, faible mais bien réel"
      - "La corrélation partielle se trompe, la vraie liaison reste bien r = 0,50"
    correct: 0
  - prompt: "À quoi sert une corrélation partielle entre x et y ?"
    options:
      - "À calculer la corrélation des résidus de régressions linéaires séparées de x et y sur z"
      - "À combiner en une seule valeur moyenne les corrélations de x et de y avec z"
      - "À démontrer que x est bien la cause directe de y, une fois la variable z neutralisée"
    correct: 0
---

<!-- step:title="Une troisième variable qui brouille tout" -->
Dans un exemple fictif, une mesure quantitative du risque cardiovasculaire augmente chez les gros buveurs de café. La corrélation est nette, disons $r = 0{,}50$. Faut-il incriminer le café ?

Pas si vite. Les gros buveurs de café **fument aussi davantage**, et le tabac, lui, est un facteur de risque cardiovasculaire établi. Le tabac est corrélé au café (les deux habitudes vont ensemble) **et** au risque (il l'augmente). Il pourrait donc créer, à lui seul, une liaison apparente entre café et risque — sans que le café y soit pour rien.

Un facteur de confusion dépend de la structure causale, pas seulement d'une corrélation avec exposition et issue. Ajuster sur un médiateur ou un collider peut modifier l'estimand ou introduire un biais. Il est le grand ennemi de l'interprétation des corrélations : il fabrique des liaisons qui n'existent pas, ou en cache qui existent.
<!-- /step -->

<!-- step:title="La corrélation partielle : neutraliser z" viz="PartialMechanism" -->
Comment savoir si le café garde un lien avec le risque **une fois le tabac mis hors jeu** ? L'idéal serait de ne comparer que des fumeurs identiques entre eux. La **corrélation partielle**, notée $r_{xy \cdot z}$, est la corrélation des résidus de deux régressions linéaires de x et y sur z avec constante.

Sa formule combine les trois corrélations sur les mêmes observations, si les variances résiduelles sont non nulles :

$$r_{xy \cdot z} = \dfrac{r_{xy} - r_{xz}\,r_{yz}}{\sqrt{\left(1 - r_{xz}^2\right)\left(1 - r_{yz}^2\right)}}$$

Lisez le numérateur : on **retranche** de la liaison brute $r_{xy}$ la composante de covariance linéaire associée à $z$ ($r_{xz}\,r_{yz}$). Si la covariance résiduelle linéaire est nulle, la corrélation partielle vaut zéro si elle est définie.

:::howto
L’atelier construit huit points fictifs standardisés à partir de trois vecteurs orthogonaux. La corrélation de x et de y avec z reste 0,70. Faites varier la corrélation résiduelle, puis comparez le nuage brut et les résidus des deux régressions. La valeur initiale approxime l’exemple numérique suivant ; les points ne représentent aucun patient.
:::

:::key
La corrélation partielle mesure la liaison résiduelle après **ajustement linéaire** pour z. Elle n'identifie pas un effet causal ni nécessairement une corrélation conditionnelle (l'égalité vaut notamment sous normalité multivariée).
:::
<!-- /step -->

<!-- step:title="Le calcul sur l'exemple café–tabac" -->
Posons $x$ = café, $y$ = risque cardiovasculaire, $z$ = tabac, avec les corrélations simples suivantes :

$\begin{aligned}r_{xy}&=0{,}50 &&(\text{café–risque})\\r_{xz}&=0{,}70 &&(\text{café–tabac})\\r_{yz}&=0{,}70 &&(\text{tabac–risque})\end{aligned}$

La corrélation partielle café–risque après ajustement linéaire pour le tabac vaut :

$$r_{xy \cdot z} = \dfrac{0{,}50 - 0{,}70 \times 0{,}70}{\sqrt{(1 - 0{,}49)(1 - 0{,}49)}} = \dfrac{0{,}50 - 0{,}49}{0{,}51} \approx 0{,}02$$

La liaison résiduelle passe de 0,50 à **0,02**. Ce résultat fictif est compatible avec une confusion par le tabac sous une structure causale appropriée, sans démontrer que toute confusion est éliminée ou que le café n'a pas d'effet causal.
<!-- /step -->

<!-- step:title="Vers la régression multiple" -->
Contrôler un seul facteur de confusion suffit rarement : l'âge, le poids, l'activité physique s'en mêlent aussi. La **régression multiple** généralise l'idée en modélisant $y$ par plusieurs variables à la fois :

$$E[Y\mid X] = b_0 + b_1 x_1 + b_2 x_2 + \dots + b_k x_k$$

Chaque coefficient $b_j$ s'interprète « **toutes les autres variables étant maintenues constantes** » : c'est un contraste conditionnel du modèle additif, non automatiquement un effet causal. Les interactions modifient cette interprétation.

:::note
C'est pourquoi les études cliniques présentent des résultats « ajustés sur l'âge, le sexe, le tabac… » : un ajustement justifié peut réduire la confusion sous les hypothèses d'identification ; un ajustement inapproprié, des erreurs de mesure ou une confusion résiduelle peuvent biaiser l'estimation.
:::
<!-- /step -->

<!-- step:title="Piège : corrélation n'est pas causalité" -->
:::pitfall
C'est **le** piège de toute cette partie. Une corrélation entre $x$ et $y$ peut naître de quatre situations bien différentes :
**1.** $x$ cause $y$ ; **2.** $y$ cause $x$ (le sens inverse !) ; **3.** un facteur de confusion $z$ cause les deux (café–tabac) ; **4.** le pur hasard, surtout si l'on teste beaucoup de paires.
La sélection, notamment le conditionnement sur un collider, peut aussi créer une association. Le coefficient $r$ seul ne distingue pas ces mécanismes. Il mesure une coïncidence de variation, rien de plus.
:::

Corrélation partielle et régression multiple peuvent réduire certains biais avec un ensemble d'ajustement justifié, mais peuvent aussi en introduire. L'identification causale exige un plan et des hypothèses explicites. La randomisation peut contribuer à l’identification sous des hypothèses explicites ; les études observationnelles exigent notamment un ensemble d’ajustement justifié et une analyse des biais. La temporalité, la plausibilité biologique et la reproductibilité éclairent l’interprétation, sans suffire à identifier l’effet. Voir Hernán et Robins, *Causal Inference: What If*, chapitres 6 et 7.
<!-- /step -->

<!-- step:title="À retenir" -->
- Une cause commune $z$ peut créer ou masquer une association entre $x$ et $y$ ; les seules corrélations ne suffisent pas à identifier un facteur de confusion.
- La **corrélation partielle** $r_{xy \cdot z}$ mesure la liaison $x$–$y$ après **ajustement linéaire** pour z, sans identification causale (café–risque : $0{,}50 \to 0{,}02$).
- La **régression multiple** généralise l'idée : chaque coefficient est un contraste conditionnel du modèle, **les autres étant maintenues constantes** — d'où les résultats « ajustés ».
- **Corrélation ≠ causalité** : une liaison peut venir de $x \to y$, de $y \to x$, d'un facteur commun ou du hasard ; $r$ ne les distingue pas.
- L’identification causale exige une question, un plan et des hypothèses explicites, jamais un coefficient de corrélation seul.
<!-- /step -->
