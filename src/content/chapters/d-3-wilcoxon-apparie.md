---
id: "d-3-wilcoxon-apparie"
slug: "d-3-wilcoxon-apparie"
title: "Séries appariées : le test T de Wilcoxon"
description: "Pour des mesures avant/après sur les mêmes sujets : calculer les différences intra-paires, ranger leurs valeurs absolues, sommer les rangs par signe — un test de rangs signés sous hypothèse de symétrie."
track: "section-D"
order: 43
duration: "11 min"
programItem: "D-3"
tags: ["Wilcoxon apparié", "séries appariées", "avant-après", "rangs signés", "T"]
level: "intermediate"
sources: ["wilcoxon-1945", "hodges-lehmann-1956", "altman", "pratt-1959"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Dans le test T de Wilcoxon pour séries appariées, sur quoi porte le classement en rangs ?"
    options:
      - "Sur les valeurs de départ, avant tout calcul de différence"
      - "Sur les valeurs absolues des différences de chaque paire"
      - "Sur les différences en gardant leur signe pour le classement"
    correct: 1
  - prompt: "Dans la convention usuelle Wilcox, que fait-on d'une différence exactement nulle ?"
    options:
      - "On lui attribue le rang 1, comme à la plus petite différence"
      - "On la compte deux fois, une fois positive et une fois négative"
      - "On l'écarte du classement des différences et on réduit l'effectif effectif d'autant"
    correct: 2
---

<!-- step:title="Deux mesures sur le même sujet" -->
Certaines expériences ne comparent pas deux groupes de sujets, mais deux mesures prises sur **les mêmes sujets** : une pression artérielle avant et après un traitement, une douleur mesurée à gauche et à droite chez chaque patient, un dosage réalisé le matin puis le soir. On parle de **séries appariées**.

Cet appariement est une chance : chaque sujet est **son propre témoin**. Une composante additive stable peut s'annuler dans les différences ; toute variabilité entre sujets ne disparaît pas.

Lorsque les différences intra-paires sont normales et les paires indépendantes, ce cas peut relever du **$t$ apparié**. Pour une question de localisation sous hypothèse de symétrie des différences indépendantes, on peut envisager le **test T de Wilcoxon pour séries appariées** — à ne pas confondre avec le Mann-Whitney du chapitre précédent, qui, lui, concerne des groupes indépendants.
<!-- /step -->

<!-- step:title="L’idée : ranger les différences signées" viz="SignedRankMechanism" -->
Le raisonnement se fait en quatre gestes.

1. **Calculer la différence** $d$ pour chaque paire (par exemple après moins avant).
2. **Écarter les différences nulles selon la convention Wilcox** : une différence nulle ne contribue pas aux rangs signés selon cette convention ; elle reste dans la description des données. On réduit l'effectif $n$ en conséquence.
3. **Ranger les valeurs absolues** $|d|$, de la plus petite (rang 1) à la plus grande. Attribuer le rang moyen aux amplitudes ex æquo. On oublie provisoirement le signe.
4. **Rattacher le signe à chaque rang**, puis sommer séparément :
   - $W_+$ = somme des rangs des différences **positives**,
   - $W_-$ = somme des rangs des différences **négatives**.

Sous H₀ de différences indépendantes symétriques autour de zéro, les signes sont équiprobables conditionnellement aux amplitudes non nulles.

La statistique de test est la **plus petite des deux** :

$$T = \min(W_+,\, W_-)$$
:::howto
L’atelier reprend les huit paires illustratives ci-dessous. Changez les différences des sujets 4 et 7, créez un zéro ou un ex æquo, puis inversez la soustraction. Pour les n amplitudes non nulles, il énumère exactement les $2^n$ configurations de signes et compte les sommes au moins aussi éloignées du centre que celle observée. Les valeurs modifiées sont hypothétiques.
:::
<!-- /step -->

<!-- step:title="Un exemple chiffré complet" -->
On mesure la **pression artérielle systolique** (mmHg) chez huit patients hypertendus, avant puis après quatre semaines d'un nouveau traitement.

| Patient | Avant | Après | $d$ (après − avant) | $|d|$ |
|---|---|---|---|---|
| 1 | 158 | 149 | −9 | 9 |
| 2 | 145 | 142 | −3 | 3 |
| 3 | 162 | 150 | −12 | 12 |
| 4 | 150 | 151 | +1 | 1 |
| 5 | 171 | 155 | −16 | 16 |
| 6 | 148 | 141 | −7 | 7 |
| 7 | 165 | 165 | 0 | — |
| 8 | 155 | 150 | −5 | 5 |

La différence du patient 7 est nulle : elle est écartée du classement avec la convention de Wilcox, mais le patient reste dans le descriptif. L'effectif effectif du test est $n = 7$.

**Rangs des valeurs absolues** (de la plus petite à la plus grande) :

| $|d|$ | 1 | 3 | 5 | 7 | 9 | 12 | 16 |
|---|---|---|---|---|---|---|---|
| Signe | + | − | − | − | − | − | − |
| Rang | 1 | 2 | 3 | 4 | 5 | 6 | 7 |

Une seule différence est positive (patient 4, rang 1). D'où :

$$W_+ = 1 \qquad W_- = 2+3+4+5+6+7 = 27$$

Contrôle : $W_+ + W_- = 28 = \frac{7 \times 8}{2}$. ✓ La statistique retenue est $T = \min(1,\,27) = 1$.
<!-- /step -->

<!-- step:title="La décision : lire la table du T de Wilcoxon" -->
Un T petit traduit un déséquilibre des rangs signés ; un T grand ne démontre pas l'absence de changement.

Comme pour Mann-Whitney, on compare $T$ à une **valeur critique** tabulée. La règle est identique :

:::key
On rejette l'hypothèse nulle (« les différences indépendantes sont symétriques autour de zéro ») lorsque le $T$ observé est **inférieur ou égal** à la valeur critique de la table bilatérale sans amplitudes liées, pour l’effectif non nul $n$ retenu.
:::

Pour $n = 7$, au risque bilatéral $\alpha = 0{,}05$, la table donne une valeur critique de **2**. Notre $T = 1 \le 2$ : on **rejette** l'hypothèse nulle. La valeur p exacte bilatérale conditionnelle aux amplitudes non nulles vaut 0,03125. Cela apporte des éléments contre H₀, sans établir un effet causal du traitement. Six patients sur huit ont vu leur tension baisser, un seul est monté — et de 1 mmHg —, un n'a pas bougé ; les baisses concentrent l'essentiel des rangs, ce que le hasard seul expliquerait mal.
<!-- /step -->

<!-- step:title="Ce que le T apparié capte (et ce qu'il ignore)" -->
Le test T de Wilcoxon est plus fin qu'un simple **test des signes**, qui se contenterait de compter combien de patients montent et combien descendent (ici 1 contre 6). En rangeant les différences par **amplitude**, Wilcoxon tient compte du fait que les baisses observées sont, pour la plupart, **importantes** (−9, −12, −16) tandis que la seule hausse est **minuscule** (+1). Cette prise en compte de l'ampleur relative peut améliorer la puissance sous certaines alternatives symétriques, sans garantie universelle.

Il reste néanmoins non paramétrique : il n'utilise pas la **valeur** exacte des différences, seulement leur **classement**. Une baisse de 16 mmHg ne compte pas « comme 16 » mais « comme la plus grande » : elle reçoit le rang 7, un point c'est tout.

:::note
Information utilisée pour des données appariées (pas une hiérarchie universelle de puissance) : **test des signes** (compte seulement les sens) < **T de Wilcoxon** (tient compte de l'ordre des amplitudes) < **$t$ apparié** (utilise les valeurs exactes, cible la moyenne ; l’inférence exacte à petit effectif suppose la normalité des différences).
:::
<!-- /step -->

<!-- step:title="Piège : la symétrie et le sens de la différence" -->
Deux précautions valent d'être soulignées.

**Le sens de la soustraction ne change pas la décision bilatérale** : que vous calculiez « après − avant » ou « avant − après », vous ne faites qu'échanger $W_+$ et $W_-$. Or $T$ est le **minimum** des deux : il ne change pas. En revanche, pour *interpréter* le résultat (le traitement fait-il baisser ou monter ?), gardez en tête la convention choisie.

:::pitfall
Préciser la convention des zéros (Wilcox les omet du classement ; Pratt les inclut dans le classement, puis retire leurs rangs des sommes signées (Pratt, 1959, DOI 10.1080/01621459.1959.10501526)) et des ex æquo. Les tables sans ex æquo ne sont pas automatiquement valides pour les amplitudes liées. À l'inverse, méfiez-vous d'un test appliqué à des différences fortement **asymétriques** — le T de Wilcoxon suppose une distribution des différences à peu près symétrique autour de sa médiane. Si cette symétrie manque manifestement, un test des signes peut être adapté si la question porte sur la probabilité d’un changement positif parmi les différences non nulles ; il ne teste pas automatiquement le même paramètre.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Le test **T de Wilcoxon apparié** utilise les différences de deux mesures sur **les mêmes sujets** (avant / après), mais ne teste pas la même hypothèse que le **$t$ apparié**.
- Méthode : calculer les **différences** $d$, **écarter les nulles**, **ranger les $|d|$**, puis sommer les rangs par signe en $W_+$ et $W_-$ ; la statistique est $T = \min(W_+, W_-)$.
- Sur notre exemple ($n = 7$ après exclusion du rang de la différence nulle) : $W_+ = 1$, $W_- = 27$, donc $T = 1$ ; valeur critique $= 2$ à 5 % bilatéral, on **rejette** l'hypothèse nulle.
- Décision : **rejet si $T \le$ valeur critique** de la table.
- Il peut être plus puissant que le test des signes sous certaines alternatives ; il suppose des différences indépendantes et une symétrie pour l'interprétation en localisation.
<!-- /step -->
