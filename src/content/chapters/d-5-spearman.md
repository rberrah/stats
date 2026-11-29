---
id: "d-5-spearman"
slug: "d-5-spearman"
title: "Corrélation des rangs de Spearman"
description: "Calculer une corrélation sur les rangs plutôt que sur les valeurs : le coefficient rₛ capte toute liaison monotone, même non linéaire, et résiste aux valeurs extrêmes."
track: "section-D"
order: 45
duration: "11 min"
programItem: "D-5"
tags: ["Spearman", "corrélation", "rangs", "liaison monotone", "Pearson"]
level: "intermediate"
sources: ["spearman-1904", "altman", "armitage-berry"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Quel type de liaison le coefficient de Spearman rₛ est-il capable de détecter ?"
    options:
      - "Seulement une liaison strictement linéaire, jamais courbe"
      - "Une liaison monotone, même courbe (non linéaire)"
      - "N'importe quelle liaison, même non monotone en U"
    correct: 1
  - prompt: "Comment calcule-t-on le coefficient de Spearman ?"
    options:
      - "En appliquant la formule de Pearson aux rangs des deux variables"
      - "En appliquant la formule de Pearson aux valeurs brutes"
      - "En comptant les paires concordantes moins les discordantes divisé par n"
    correct: 0
---

<!-- step:title="Quand la liaison n'est pas une droite" -->
Le coefficient de corrélation de **Pearson**, noté $r$, mesure à quel point deux variables s'alignent sur une **droite**. C'est un excellent outil… pour décrire une liaison linéaire. La normalité n'est pas nécessaire au calcul, mais le test classique a ses hypothèses.

Mais la biologie regorge de relations **courbes**. La concentration d'un polluant dans l'eau et son accumulation dans le foie d'un poisson croissent ensemble, mais de façon exponentielle. La dose d'un médicament et son effet suivent souvent une courbe qui s'infléchit. Dans ces cas, les deux variables « montent ensemble » sans jamais former une droite : Pearson, qui ne sait mesurer que l'alignement linéaire, décrit alors une autre propriété de la liaison : son alignement linéaire.

Il nous faut un coefficient qui reconnaisse une relation dès lors qu'elle est **monotone** — c'est-à-dire toujours croissante, ou toujours décroissante — sans exiger qu'elle soit droite. C'est exactement ce que fournit la corrélation des rangs de **Spearman**, notée $r_s$.
<!-- /step -->

<!-- step:title="L'idée : la corrélation de Pearson… sur les rangs" -->
La recette est d'une élégance remarquable. On ne change pas de formule : on change de matière première.

- On **range** séparément les valeurs de $X$ (rang de 1 à $n$) et les valeurs de $Y$.
- On applique ensuite la **formule de Pearson**, mais aux **rangs** au lieu des valeurs brutes.

Pourquoi cela résout notre problème ? Parce qu'une relation courbe mais monotone devient **parfaitement linéaire une fois exprimée en rangs** : si $Y$ augmente strictement quand $X$ augmente, sans ex æquo, alors le rang de $Y$ augmente exactement en même temps que le rang de $X$, quelle que soit la courbure. Les rangs redressent la courbe.

Dans le cas commode où il n'y a **aucun ex æquo**, la formule de Pearson sur les rangs se simplifie en une expression très maniable, fondée sur les différences de rangs $d = \text{rang}(X) - \text{rang}(Y)$ de chaque paire :

$$r_s = 1 - \frac{6\sum d^{\,2}}{n\,(n^2 - 1)}$$

Comme $r$, le coefficient $r_s$ varie entre $-1$ (liaison monotone décroissante parfaite) et $+1$ (croissante parfaite), 0 indiquant une corrélation des rangs nulle, non l'indépendance. Avec ex æquo, calculer Pearson sur les rangs moyens.
<!-- /step -->

<!-- step:title="Un exemple chiffré complet" viz="Correlation" -->
On étudie la **bioaccumulation** d'un polluant : sa concentration dans l'eau ($X$, en µg/L) et sa concentration mesurée dans le foie de poissons ($Y$, en mg/kg), sur sept sites.

| Site | $X$ (eau) | $Y$ (foie) | rang $X$ | rang $Y$ | $d$ | $d^2$ |
|---|---|---|---|---|---|---|
| 1 | 2 | 3,1 | 1 | 1 | 0 | 0 |
| 2 | 4 | 5,0 | 2 | 3 | −1 | 1 |
| 3 | 5 | 3,8 | 3 | 2 | +1 | 1 |
| 4 | 8 | 9,5 | 4 | 4 | 0 | 0 |
| 5 | 11 | 22 | 5 | 5 | 0 | 0 |
| 6 | 15 | 60 | 6 | 6 | 0 | 0 |
| 7 | 20 | 150 | 7 | 7 | 0 | 0 |

La relation entre $X$ et $Y$ est fortement **courbe** (les valeurs de $Y$ explosent : 3,1 puis 150). Mais en rangs, elle est presque parfaite : seuls les sites 2 et 3 sont légèrement inversés.

$$\sum d^{\,2} = 0+1+1+0+0+0+0 = 2$$

$$r_s = 1 - \frac{6 \times 2}{7\,(7^2 - 1)} = 1 - \frac{12}{7 \times 48} = 1 - \frac{12}{336} = 1 - 0{,}036 \approx 0{,}96$$

Un $r_s \approx 0{,}96$ : la liaison monotone est presque parfaite.

:::howto
**Comment lire le nuage.** L'explorateur adjacent utilise des données simulées linéaires et affiche Pearson r, pas Spearman ni les sept sites. Pour reproduire cet exemple, suivre le tableau de rangs. Une transformation strictement croissante conserve les rangs mais peut modifier Pearson r.
:::
<!-- /step -->

<!-- step:title="Spearman contre Pearson : la comparaison décisive" -->
Sur ces mêmes données, la corrélation de **Pearson** appliquée aux valeurs brutes vaut environ $0{,}91$ : déjà plus basse que $r_s$, ; les deux statistiques décrivent des propriétés distinctes. Une courbure ou un point influent peut modifier Pearson dans les deux sens. Pourquoi cet écart ?

Pearson décrit l'alignement linéaire, Spearman celui des rangs. Une observation extrême peut influencer l'un ou l'autre si elle modifie l'ordre. Spearman, en travaillant sur les rangs, ignore et la courbure et l'ampleur des écarts : il ne voit que l'ordre, qui, lui, est quasi parfait.

| | Pearson $r$ | Spearman $r_s$ |
|---|---|---|
| Mesure | liaison **linéaire** | liaison **monotone** |
| Calcul sur | les **valeurs** | les **rangs** |
| Sensible aux valeurs extrêmes | potentiellement | invariant si l'ordre est conservé |
| Normalité | non pour le calcul ; hypothèses du test classique | non pour le calcul ; hypothèses du test |

:::key
Retenez le partage des rôles : **Pearson mesure l'alignement sur une droite**, **Spearman mesure la tendance à monter ou descendre ensemble**. Choisir la mesure selon la question scientifique ; les rangs sont insensibles aux changements d'amplitude conservant l'ordre, sans garantie universelle de robustesse.
:::
<!-- /step -->

<!-- step:title="Tester la significativité de rₛ" -->
Un coefficient calculé sur sept sites pourrait n'être qu'un caprice du hasard. Sous observations appariées indépendantes de même loi, le test exact par permutation des rangs teste l'indépendance de X et Y, hypothèse plus forte qu'une corrélation de Spearman nulle.

Pour les petits effectifs, on compare $r_s$ à une **valeur critique** tabulée : on conclut à une liaison significative si $|r_s|$ atteint ou dépasse le seuil critique discret approprié. Pour $n = 7$ au risque bilatéral de 5 %, la table donne un seuil d'environ $0{,}79$ ; notre $r_s \approx 0{,}96$ le franchit largement : la corrélation est significative sous H₀ d'indépendance. Sur les 5040 permutations possibles de sept rangs distincts, 14 sont au moins aussi extrêmes en valeur absolue : p exacte bilatérale = 14/5040 ≈ 0,002778.

Pour de plus grands effectifs, on peut recourir à une approximation (par une loi de Student à $n-2$ degrés de liberté), mais cette approximation n'est pas exacte ici ; prendre en compte ex æquo et dépendance.

:::note
Attention à ne pas confondre **force** et **significativité**. Un $r_s = 0{,}96$ décrit une liaison *forte* ; la valeur p quantifie l'extrémalité sous H₀ et les hypothèses du test. Sur de très grands échantillons, un $r_s$ modeste peut être significatif ; sur de très petits, un $r_s$ élevé peut ne pas l'être.
:::
<!-- /step -->

<!-- step:title="Piège : monotone ne veut pas dire causal, ni « en cloche »" -->
Deux confusions guettent.

**Spearman ne voit que le monotone.** Une relation **en U** — $Y$ baisse puis remonte quand $X$ croît (comme la mortalité en fonction d'une dose, minimale à dose moyenne) — n'est pas monotone. une relation en U symétrique peut donner un $r_s$ nul, alors qu'il existe une liaison bien réelle, mais non monotone. Un coefficient nul ne signifie donc **jamais** « aucune relation », seulement une corrélation des rangs nulle.

:::pitfall
Comme toute corrélation, $r_s \ne$ causalité. Un $r_s$ élevé entre deux variables peut venir d'un **troisième facteur** commun. Et un $r_s \approx 0$ n'exclut pas une liaison forte mais **non monotone** : tracez toujours le nuage de points avant de conclure.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Le coefficient de **Spearman** $r_s$ est la corrélation de **Pearson appliquée aux rangs** de $X$ et de $Y$.
- Il capte toute **liaison monotone**, même **courbe** (non linéaire), et résiste aux **valeurs extrêmes** ; il ne suppose aucune normalité.
- Sans ex æquo : $r_s = 1 - \dfrac{6\sum d^{\,2}}{n(n^2-1)}$, où $d$ est la différence de rangs de chaque paire.
- Sur notre exemple ($n = 7$, relation exponentielle) : $\sum d^2 = 2$, d'où $r_s \approx 0{,}96$, bien au-dessus du seuil critique $\approx 0{,}79$ : liaison **significative**.
- **Pearson** mesure l'alignement **linéaire** ; **Spearman** la **tendance monotone**. Un $r_s$ nul n'exclut ni dépendance ni relation non monotone.
<!-- /step -->
