---
id: "b-5-series-appariees"
slug: "b-5-series-appariees"
title: "Séries appariées : la méthode des couples"
description: "Quand chaque sujet est son propre témoin : analyser les différences intra-paires pour éliminer la variabilité entre sujets."
track: "section-B"
order: 25
duration: "12 min"
programItem: "B-5"
tags: ["séries appariées", "test t apparié", "méthode des couples", "avant-après"]
level: "intermediate"
sources: ["student-1908", "armitage-berry", "schwartz"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Quel est l'avantage décisif d'un plan apparié (avant/après chez les mêmes sujets) par rapport à deux groupes indépendants ?"
    options:
      - "Une corrélation positive intra-paire peut réduire la variance des différences et améliorer la puissance."
      - "Il double le nombre de mesures recueillies et accroît d'autant la taille effective de l'échantillon finalement analysé."
      - "Il dispense de toute hypothèse de normalité, puisqu'on compare désormais chaque sujet à lui-même seul."
    correct: 0
  - prompt: "Sur quelle grandeur porte réellement le calcul dans un test t apparié ?"
    options:
      - "Sur les moyennes des deux séries prises séparément, comparées l'une à l'autre."
      - "Sur la différence intra-paire d, dont on teste si la moyenne s'écarte de zéro."
      - "Sur le rapport des variances des deux séries, à la manière d'un test F."
    correct: 1
---

<!-- step:title="Chaque sujet, son propre témoin" -->
On veut évaluer un régime hypocholestérolémiant. Première stratégie : deux groupes indépendants (traités contre témoins), comparés par un test $t$ (B-4). Deuxième stratégie : mesurer le cholestérol **chez les mêmes patients avant et après** le régime.

Dans ce second plan, chaque patient sert de **référence à lui-même**. On ne compare plus des personnes différentes entre elles, mais un état à un autre état **chez la même personne**. C'est le principe des **séries appariées**, ou méthode des couples.

Les paires peuvent aussi être des sujets rapprochés artificiellement : jumeaux, œil droit / œil gauche, ou patients appariés sur l'âge et le sexe. L'appariement doit refléter le plan d'étude, non un tri arbitraire des observations.
<!-- /step -->

<!-- step:title="L'idée-force : neutraliser la variabilité entre sujets" -->
Pourquoi ce plan est-il si puissant ? Parce que la plus grosse source de bruit en biologie, c'est la **différence entre individus**. Un patient peut avoir un cholestérol de base à 2,8 g/L, un autre à 1,6 g/L — un gouffre qui n'a rien à voir avec le traitement.

En comparant chaque patient **à lui-même**, une composante de variabilité de base additive stable s'annule dans la différence. Peu importe le niveau de départ : seul compte le **changement individuel**. Les différences restent sensibles aux réponses hétérogènes, aux erreurs de mesure et aux autres changements dans le temps.

:::key
Apparier, c'est transformer un problème à deux séries en un problème à **une seule série** : celle des différences intra-paires. Une corrélation intra-paire positive peut réduire la variance des différences ; toute la variabilité entre sujets ne disparaît pas.
:::
<!-- /step -->

<!-- step:title="La mécanique : le test t apparié" -->
Pour chaque paire $i$, on calcule la différence :

$$d_i = x_i^{\text{après}} - x_i^{\text{avant}}$$

On ne s'occupe ensuite **que** de ces différences. Question : leur moyenne $\bar{d}$ diffère-t-elle de zéro ? Sous H₀, la moyenne de population des différences est nulle. Ce n'est pas une hypothèse causale générale. Le test devient une simple comparaison d'une moyenne à la valeur théorique 0 (voir B-3) :

$$t = \frac{\bar{d}}{s_d / \sqrt{n}}$$

où $s_d$ est l'écart-type des différences et $n$ le nombre de paires. On compare $t$ à la table de Student à $\nu = n - 1$ degrés de liberté.

Remarquez le nombre de degrés de liberté : $n - 1$, où $n$ est le nombre de **paires**, et non $n_1 + n_2 - 2$ comme dans le test à deux échantillons.
<!-- /step -->

<!-- step:title="Un exemple chiffré" -->
Cholestérol total (g/L) chez 6 patients, avant et après régime :

| Patient | Avant | Après | $d$ |
|---|---|---|---|
| 1 | 2,60 | 2,40 | −0,20 |
| 2 | 2,10 | 2,05 | −0,05 |
| 3 | 2,90 | 2,55 | −0,35 |
| 4 | 1,80 | 1,70 | −0,10 |
| 5 | 2,40 | 2,10 | −0,30 |
| 6 | 2,20 | 2,00 | −0,20 |

Moyenne des différences : $\bar{d} = -1{,}20 / 6 = -0{,}20$ g/L. L'écart-type des $d_i$ vaut environ $s_d \approx 0{,}1140$ g/L. Erreur-standard :

$$\frac{s_d}{\sqrt{n}} = \frac{0{,}1140}{\sqrt{6}} \approx 0{,}04655$$

$$t = \frac{-0{,}20}{0{,}04655} \approx -4{,}30$$

Avec $\nu = 5$ degrés de liberté, le seuil à 5 % est 2,57. Comme $|{-4{,}30}| > 2{,}57$, la baisse de 0,20 g/L est **significative** : p bilatérale ≈ 0,0077. Cela indique une baisse au cours du temps, pas nécessairement un effet causal du régime.
<!-- /step -->

<!-- step:title="Le gain de puissance, concrètement" viz="PairingMechanism" -->
Frappant : les cholestérols de base allaient de 1,80 à 2,90 g/L — une dispersion colossale. Traiter ces observations comme indépendantes serait une analyse inadaptée.

Les différences $d_i$ s'étendent de −0,35 à −0,05. La variance de la différence est la somme des deux variances moins deux fois la covariance. Une corrélation positive peut améliorer la précision et la puissance, mais le gain n'est pas garanti si la corrélation est faible ou négative.

:::howto
L'atelier conserve les six paires observées dans cet exemple illustratif. Dans un second panneau, faites varier la corrélation hypothétique à moyennes et écarts-types marginaux fixés : observez l'erreur-standard et l'IC. Cette expérience de moments ne change pas les données du tableau et ne constitue pas un nouveau test sur des patients.
:::
<!-- /step -->

<!-- step:title="Piège classique" -->
:::pitfall
Ne traitez **jamais** des données appariées comme deux groupes indépendants : appliquer le test $t$ à deux échantillons sur un « avant/après » modifie l'erreur-standard et peut invalider l'inférence. À l'inverse, n'appariez pas artificiellement des sujets qui n'ont rien à voir : l'appariement doit refléter un lien réel (même sujet, jumeaux, membres appariés). Enfin, la normalité porte sur les **différences** $d_i$ ; les paires doivent être indépendantes entre elles.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- **Série appariée** : chaque sujet (ou paire) est son propre témoin — avant/après, jumeaux, œil droit/gauche…
- On ne calcule qu'une seule série : les **différences intra-paires** $d_i$.
- Le test devient une comparaison de $\bar{d}$ à zéro : $t = \bar{d}/(s_d/\sqrt{n})$, à $\nu = n-1$ degrés de liberté ($n$ = nombre de paires).
- Avantage majeur : une corrélation intra-paire positive peut réduire la variance des différences et améliorer la puissance.
- Piège : ne pas analyser un plan apparié comme deux groupes indépendants ; la normalité concerne les **différences**.
<!-- /step -->
