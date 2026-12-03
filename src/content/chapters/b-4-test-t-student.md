---
id: "b-4-test-t-student"
slug: "b-4-test-t-student"
title: "Comparaison de deux moyennes : le test t de Student"
description: "Comparer les moyennes de deux groupes indépendants : la statistique t, les degrés de liberté, la table et les conditions d'application."
track: "section-B"
order: 24
duration: "14 min"
programItem: "B-4"
tags: ["test t", "Student", "comparaison de moyennes", "degrés de liberté"]
level: "beginner"
sources: ["student-1908", "welch-1947", "armitage-berry", "fay-proschan-2010"]
reviewed_on: "2026-07-09"
quiz:
  - prompt: "Dans le test t de comparaison de deux moyennes, que représente le dénominateur s_d ?"
    options:
      - "L'erreur-standard de la différence des moyennes : l'ampleur des fluctuations du numérateur sous le seul effet du hasard."
      - "L'écart-type des valeurs individuelles, mesurant la dispersion des patients de chaque groupe autour de leur propre moyenne."
      - "La différence observée entre les deux moyennes, c'est-à-dire le signal que l'on trouve au numérateur du rapport."
    correct: 0
  - prompt: "Parmi ces conditions, laquelle N'EST PAS requise pour appliquer le test t classique à deux échantillons ?"
    options:
      - "Les deux groupes comportent exactement le même nombre de sujets."
      - "Les données sont approximativement normales (ou l'effectif assez grand)."
      - "Les deux variances sont comparables (égalité des variances requise)."
    correct: 0
---

<!-- step:title="La question la plus fréquente en biologie" -->
Un nouvel antihypertenseur baisse-t-il davantage la pression que le placebo ? Le temps de coagulation diffère-t-il entre deux réactifs ? Presque toute expérience se ramène à comparer **deux moyennes** : celle du groupe traité et celle du groupe témoin.

On peut observer un écart entre les deux moyennes même si les moyennes de population sont égales. La vraie question n'est pas « y a-t-il un écart ? »  mais : **cet écart est-il trop grand pour être le simple fruit du hasard d'échantillonnage ?** Le test $t$ de Student répond précisément à cela.
<!-- /step -->

<!-- step:title="L'idée : comparer l'écart à sa propre fluctuation" -->
Reprenons B-1 : même si les deux populations avaient exactement la même moyenne, deux échantillons donneraient des moyennes légèrement différentes, par pur hasard. Le test consiste à **rapporter l'écart observé à l'ampleur de ces fluctuations naturelles**.

$$t = \frac{\bar{x}_1 - \bar{x}_2}{s_d}$$

- Le **numérateur** $\bar{x}_1 - \bar{x}_2$ est le signal : l'écart entre les deux moyennes.
- Le **dénominateur** $s_d$ est le bruit : l'erreur-standard de cette différence, soit de combien la différence fluctuerait si le hasard seul jouait.

Une grande valeur absolue de t est plus inhabituelle sous H₀. La décision dépend des degrés de liberté et du seuil α choisi, pas d'un seuil universel de 2.
<!-- /step -->

<!-- step:title="Le dénominateur : erreur-standard de la différence" viz="WelchMechanism" -->
On combine d'abord la dispersion des deux groupes en une **variance commune** $s^2$ (moyenne pondérée par les degrés de liberté) :

$$s^2 = \frac{(n_1-1)\,s_1^2 + (n_2-1)\,s_2^2}{n_1 + n_2 - 2}$$

puis l'erreur-standard de la différence :

$$s_d = \sqrt{s^2\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}$$

La statistique $t$ se compare à la **loi de Student** à $\nu = n_1 + n_2 - 2$ degrés de liberté. Cette loi ressemble à la loi normale mais avec des queues un peu plus épaisses, d'autant plus marquées que $\nu$ est petit.

:::howto
**Comment lire le schéma.** L’atelier reprend les résumés illustratifs du cours et compare Student à Welch. Modifiez effectifs et écarts-types à différence de moyennes constante. Welch utilise $SE_W=\sqrt{s_1^2/n_1+s_2^2/n_2}$ et les degrés de liberté approchés de Welch–Satterthwaite, $\nu=(s_1^2/n_1+s_2^2/n_2)^2/[(s_1^2/n_1)^2/(n_1-1)+(s_2^2/n_2)^2/(n_2-1)]$ ; Student agrège les variances. Avec des effectifs égaux, les deux erreurs-standard coïncident, mais leurs degrés de liberté peuvent différer. Essayez un petit groupe très dispersé : les conclusions peuvent diverger. Ne choisissez pas la méthode pour obtenir p < 0,05.
:::
<!-- /step -->

<!-- step:title="Un exemple chiffré complet" -->
On compare la baisse de pression systolique (mmHg) obtenue par deux traitements.

- Groupe A : $n_1 = 10$, $\bar{x}_1 = 18{,}0$, $s_1 = 5{,}0$
- Groupe B : $n_2 = 10$, $\bar{x}_2 = 12{,}0$, $s_2 = 4{,}0$

Variance commune :

$$s^2 = \frac{9 \times 25 + 9 \times 16}{10 + 10 - 2} = \frac{225 + 144}{18} = \frac{369}{18} = 20{,}5$$

Erreur-standard de la différence :

$$s_d = \sqrt{20{,}5 \times \left(\tfrac{1}{10}+\tfrac{1}{10}\right)} = \sqrt{20{,}5 \times 0{,}2} = \sqrt{4{,}1} \approx 2{,}02$$

Statistique de test :

$$t = \frac{18{,}0-12{,}0}{\sqrt{4{,}1}}\approx 2{,}96$$

Avec $\nu = 18$ degrés de liberté, la valeur seuil de la table à 5 % (bilatéral) est **2,10**. Comme $2{,}96 > 2{,}10$, on **rejette** l'hypothèse d'égalité : la différence observée de 6 mmHg est statistiquement significative (p bilatérale ≈ 0,0083).
<!-- /step -->

<!-- step:title="Lire la table de Student" -->
La table donne, pour chaque nombre de degrés de liberté $\nu$ et chaque risque $\alpha$, la valeur seuil que $|t|$ doit dépasser. Quelques repères utiles (bilatéral, $\alpha = 5\%$) :

- $\nu = 10 \rightarrow 2{,}23$
- $\nu = 20 \rightarrow 2{,}09$
- $\nu = 30 \rightarrow 2{,}04$
- $\nu \to \infty \rightarrow 1{,}96$ (la loi normale)

Deux enseignements : le seuil **diminue** quand $\nu$ augmente (plus de données, moins d'exigence sur $t$), et il converge vers la valeur 1,96 de la loi normale pour les grands échantillons.

:::note
**Pourquoi le seuil dépasse-t-il 1,96 ?** Avec la loi normale, on faisait comme si l'on connaissait l'écart-type des fluctuations. Ici, on ne le connaît pas : on l'**estime** à partir du même (petit) échantillon, via $s$. Cette estimation est elle-même incertaine — d'autant plus que $n$ est petit — et cette incertitude *supplémentaire* épaissit les queues de la loi de Student. Il faut donc un seuil un peu **plus grand** que 1,96 pour tenir le risque à 5 %. Quand $n$ grandit, $s$ devient une mesure fiable de $\sigma$ : la loi de Student rejoint la loi normale et le seuil retombe sur 1,96. Le « ≈ 2 » usuel n'est donc que le 1,96 de la loi normale, un peu gonflé par notre ignorance de $\sigma$.
:::
<!-- /step -->

<!-- step:title="Les conditions d'application" -->
Le test $t$ classique repose sur trois hypothèses :

1. **Indépendance** des observations au sein et entre les groupes.
2. **Normalité** approximative des données dans chaque groupe — nécessaire pour une loi exacte à petit effectif ; une approximation peut être adéquate aux grands effectifs, sans seuil universel de 30.
3. **Égalité des variances** (homoscédasticité) : les deux groupes ont des dispersions comparables, ce qui justifie de les fondre en un $s^2$ commun.

:::pitfall
Si les variances sont franchement différentes, le calcul du $s^2$ commun n'est plus légitime : on emploie alors une variante (test de Welch) qui n'agrège pas les variances et ajuste les degrés de liberté. Une valeur p non significative au test F ne démontre pas l'égalité des variances. Ne choisissez pas Student ou Welch uniquement selon ce prétest : spécifiez la méthode a priori. Welch est souvent un choix raisonnable pour des groupes indépendants. Pour approfondir les hypothèses et le choix entre tests de moyennes et tests de rangs : Fay et Proschan (2010), DOI 10.1214/09-SS051. Et n'oubliez pas la condition la plus élémentaire : le test compare des **groupes indépendants** — pour des mesures appariées, c'est le test des couples (B-5) qu'il faut.
:::
<!-- /step -->

<!-- step:title="À retenir" -->
- Le test $t$ compare l'**écart des moyennes** au **bruit** attendu : $t = (\bar{x}_1 - \bar{x}_2)/s_d$.
- $s_d$ est l'erreur-standard de la différence, bâtie sur une **variance commune** $s^2$ pondérée par les degrés de liberté.
- On compare $|t|$ à la **table de Student** à $\nu = n_1 + n_2 - 2$ degrés de liberté ; le seuil tend vers 1,96 pour $n$ grand.
- Conditions : **indépendance**, **normalité** (souple si $n$ grand), **égalité des variances**.
- Variances inégales → test de Welch ; données appariées → test des couples (B-5), pas le $t$ à deux échantillons.
<!-- /step -->
