<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {onMount} from 'svelte';
  import { language } from '$lib/preferences.js';
  import ExerciseBlock from '$lib/components/ui/ExerciseBlock.svelte';
  import NntReciprocal from '$lib/components/ui/NntReciprocal.svelte';
  import PairedPrecision from '$lib/components/ui/PairedPrecision.svelte';
  import { localizedExercisesForChapter } from '$lib/content/exercises.js';
  import topics from '$lib/content/bilingual-basics.json';
  const t=(fr,en)=>$language==='en'?en:fr;
  let lang=$derived($language==='en'?'en':'fr');
  let answers=$state({});
  let revealed=$state({});
  let reasoning=$state(''), calculation=$state(''), interpretation=$state(''), ready=$state(false);
  const reviewKey='stats-recovery-exercise-v2';
  let survivalDraft=$state(['','','']);
  let diagnosticDraft=$state(['','','']);
  let rmstWindowClaim=$state('');
  let nntClaim=$state('');
  let diagnosticTransfer=$state('');
  let diagnosticFirst=$state('');
  const diagnosticRows=[.10,.01].map(prevalence=>{const tp=1000*prevalence*191/212,fp=1000*(1-prevalence)*75/357;return {p:prevalence*100,tp,fp,ppv:100*tp/(tp+fp)}});
  const diagnosticInterval=p=>{const se=191/212,fpr=75/357,d=p*se+(1-p)*fpr,ppv=p*se/d;const a=p*(1-p)*fpr/d**2,b=-p*se*(1-p)/d**2;const margin=1.96*Math.sqrt(a*a*se*(1-se)/212+b*b*fpr*(1-fpr)/357);return [100*Math.max(0,ppv-margin),100*Math.min(1,ppv+margin)]};
  const decimal=(x,d=1)=>new Intl.NumberFormat(lang,{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:false}).format(x);
  const diagnosticSelect=(value)=>{if(!diagnosticFirst)diagnosticFirst=value;diagnosticTransfer=value};
  const diagnosticLabel=v=>v==='lower'?t('Elle diminue','It decreases'):v==='higher'?t('Elle augmente','It increases'):t('Elle reste identique','It stays the same');
  let nntExercises=$derived(localizedExercisesForChapter('g-2-risque-relatif-odds-ratio',lang));
  let rmstWindowExercises=$derived(localizedExercisesForChapter('g-8-survie-kaplan-meier',lang));
  onMount(()=>{try{const data=JSON.parse(localStorage.getItem(reviewKey)||'null');if(data){reasoning=typeof data.reasoning==='string'?data.reasoning:'';calculation=typeof data.calculation==='string'?data.calculation:'';interpretation=typeof data.interpretation==='string'?data.interpretation:'';}}catch{}try{const d=JSON.parse(localStorage.getItem('stats-ncctg-exercise-v1')||'null');if(Array.isArray(d)&&d.length===3&&d.every(v=>typeof v==='string'))survivalDraft=d;}catch{}try{const d=JSON.parse(localStorage.getItem('stats-wisconsin-exercise-v1')||'null');if(Array.isArray(d)&&d.length===3&&d.every(v=>typeof v==='string'))diagnosticDraft=d;}catch{}try{const d=JSON.parse(localStorage.getItem('stats-wisconsin-population-v1')||'null');if(d&&['same','lower','higher'].includes(d.first)&&['same','lower','higher'].includes(d.current)){diagnosticFirst=d.first;diagnosticTransfer=d.current;}}catch{}ready=true;});
  $effect(()=>{const data={reasoning,calculation,interpretation};if(ready)try{localStorage.setItem(reviewKey,JSON.stringify(data))}catch{}});
  $effect(()=>{const snapshot=survivalDraft.map(v=>v);if(ready)try{localStorage.setItem('stats-ncctg-exercise-v1',JSON.stringify(snapshot))}catch{}});
  $effect(()=>{const snapshot=diagnosticDraft.map(v=>v);if(ready)try{localStorage.setItem('stats-wisconsin-exercise-v1',JSON.stringify(snapshot))}catch{}});
  $effect(()=>{const d={first:diagnosticFirst,current:diagnosticTransfer};if(ready)try{localStorage.setItem('stats-wisconsin-population-v1',JSON.stringify(d))}catch{}});
  function resetCase(){reasoning=calculation=interpretation='';}
  const order=[0,1,1,0,1,0,1,0,1,1,0];
</script>
<svelte:head><title>Stats Explain · Practice / Exercices</title></svelte:head>
<h1>{t('Exercices indépendants','Independent practice')}</h1>
<section class="card" id="recovery-reasoning">
<p class="eyebrow">{t('Étude publiée · exercice de raisonnement','Published study · reasoning exercise')}</p>
<h2>{t('RECOVERY : que signifie réellement le résultat ?','RECOVERY: what does the result actually mean?')}</h2>
<p>{t('À 28 jours : 482 décès sur 2 104 patients assignés à la dexaméthasone ; 1 110 sur 4 321 sous soins usuels. Rapport de taux ajusté sur l’âge publié : 0,83 [0,75–0,93].','At day 28: 482 deaths among 2,104 assigned dexamethasone; 1,110 among 4,321 assigned usual care. Published age-adjusted rate ratio: 0.83 [0.75–0.93].')} <a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">PMID 32678530</a>.</p>
<p>{t('Rédigez votre analyse en trois points : définir la comparaison et justifier une méthode ; calculer le RR brut et la différence de risque ; expliquer pourquoi le rapport publié diffère et ce que les données ne permettent pas de conclure.','Draft an analysis in three points: define the comparison and justify a method; compute the crude RR and risk difference; explain why the published ratio differs and what cannot be concluded from these data.')}</p>
<p class="muted">{t('Réponses libres, non notées automatiquement. Elles restent dans ce navigateur ; ne saisissez pas de données de patients.','Free-text answers are not automatically graded. They stay in this browser; do not enter patient data.')}</p>
<label>{t('1. Plan, contraste et choix de méthode','1. Design, contrast and method choice')}<textarea rows="4" bind:value={reasoning}></textarea></label>
<label>{t('2. Calculs, unités et incertitude','2. Calculations, units and uncertainty')}<textarea rows="4" bind:value={calculation}></textarea></label>
<label>{t('3. Interprétation et limites','3. Interpretation and limitations')}<textarea rows="4" bind:value={interpretation}></textarea></label>
<button class="btn btn-outline" onclick={resetCase}>{t('Effacer mes réponses','Clear my answers')}</button>
<details><summary>{t('Comparer avec une correction détaillée','Compare with a detailed worked answer')}</summary>
<p>{t('1. Deux groupes randomisés indépendants, décès observés à 28 jours, comparaison selon l’affectation. Un χ² de Pearson brut ou Fisher répond à l’égalité des proportions observées ; ni l’un ni l’autre ne reconstruit le suivi individuel.','1. Two independent randomized groups, observed deaths by day 28, comparison by assignment. Crude Pearson or Fisher tests equality of observed proportions; neither reconstructs individual follow-up.')}</p>
<p>{t('2. Risques 22,91 % et 25,69 % ; RR ≈ 0,89 ; différence ≈ −2,78 points. IC95 % brut approximatif du RR ≈ [0,81 ; 0,98]. L’effet absolu est distinct de la réduction relative.','2. Risks 22.91% and 25.69%; RR ≈ 0.89; difference ≈ −2.78 percentage points. Approximate crude RR 95% CI ≈ [0.81, 0.98]. Absolute and relative effects differ.')}</p>
<p>{t('3. L’article estime un rapport de taux ajusté sur l’âge à partir des temps de suivi. La table ne permet ni de reproduire cet ajustement ni d’estimer une interaction ; l’effet moyen ne garantit pas un bénéfice individuel.','3. The article estimates an age-adjusted rate ratio using follow-up times. The table cannot reproduce adjustment or estimate an interaction; an average effect does not guarantee individual benefit.')}</p>
<h3>{t('Grille d’autoévaluation','Self-review rubric')}</h3>
<ul><li>{t('Ai-je défini le critère à 28 jours et distingué affectation randomisée de traitement reçu ?','Did I define the day-28 endpoint and distinguish randomized assignment from treatment received?')}</li>
<li>{t('Ai-je justifié Pearson ou Fisher par le plan et les attendus, sans choisir le test selon la valeur p ?','Did I justify Pearson or Fisher using design and expected counts, rather than choosing by p-value?')}</li>
<li>{t('Ai-je donné le signe, les unités, un IC et distingué importance clinique et significativité ?','Did I report the sign, units and a CI, and distinguish clinical importance from significance?')}</li>
<li>{t('Ai-je distingué le RR brut du rapport de taux ajusté et reconnu que les temps, la censure et les covariables manquent ?','Did I distinguish the crude RR from the adjusted rate ratio and recognize that event times, censoring and covariates are missing?')}</li></ul>
<p>{t('Une conclusion acceptable peut retenir l’un ou l’autre des tests bruts, pourvu que son choix et ses limites soient justifiés. Le texte libre doit être apprécié qualitativement.','An acceptable conclusion may use either crude test if the choice and limitations are justified. Free text must be assessed qualitatively.')}</p>
<p><a href={base+'/chapitres/g-2-risque-relatif-odds-ratio/?lang='+lang}>{t('Cours : mesures d’effet','Course: effect measures')}</a> · <a href={base+'/tools/contingency/?lang='+lang}>{t('Vérifier les calculs','Check calculations')}</a></p>
</details></section>
<section class="card" id="recovery-nnt-practice">
<p class="eyebrow">{t('RECOVERY · estimation et incertitude','RECOVERY · estimation and uncertainty')}</p>
<h2>{t('Une estimation de NNT n’est pas une garantie','An NNT estimate is not a guarantee')}</h2>
<p>{t('À partir de 482/2 104 et 1 110/4 321 décès observés à J28, la réduction absolue brute vaut 2,7798 points ; IC95 % de Wald : [0,5613 ; 4,9982] points. La transformation concerne ces proportions, pas le rapport de taux ajusté publié.', 'From 482/2,104 and 1,110/4,321 deaths observed by day 28, crude absolute risk reduction is 2.7798 percentage points; Wald 95% CI: [0.5613, 4.9982] pp. The transformation concerns these proportions, not the published adjusted rate ratio.')} <a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">PMID 32678530</a>.</p>
<ExerciseBlock items={nntExercises}/>
<NntReciprocal {lang}/>
<fieldset>
<legend>{t('Le NNT ponctuel est proche de 36. Quelle formulation restitue son incertitude ?', 'The point NNT is close to 36. Which statement communicates its uncertainty?')}</legend>
{#each [['precise',t('Le traitement évite exactement un décès pour chaque groupe de 36 patients.', 'Treatment prevents exactly one death in every group of 36 people.')],['interval',t('NNT brut ≈36, intervalle continu ≈20–178 à J28 ; résultat moyen et incertain, pas de garantie individuelle.', 'Crude NNT ≈36, continuous interval ≈20–178 at day 28; an uncertain average, not an individual guarantee.')],['adjusted',t('L’intervalle est celui du rapport de taux ajusté 0,83 [0,75–0,93].', 'The interval comes from the adjusted rate ratio 0.83 [0.75–0.93].')]] as option}
<label><input type="radio" name="recovery-nnt-claim" value={option[0]} bind:group={nntClaim}/> {option[1]}</label>
{/each}
</fieldset>
{#if nntClaim}<p role="status" data-testid="nnt-feedback">{nntClaim==='interval'?t('Correct : l’inverse change d’ordre et amplifie l’incertitude près de zéro. L’intervalle asymptotique non ajusté décrit le résultat moyen de cet essai à J28 et ne justifie pas une prescription.', 'Correct: reciprocation reverses the endpoints and magnifies uncertainty near zero. The unadjusted large-sample interval describes the trial’s average day-28 result and does not justify a prescription.'):nntClaim==='precise'?t('Incorrect : 36 arrondit une estimation moyenne, et l’intervalle est large. On ne peut pas identifier une personne qui bénéficiera du traitement.', 'Incorrect: 36 rounds an average estimate, and its interval is wide. It does not identify a person who will benefit.'):t('Incorrect : le NNT est l’inverse de la réduction absolue du risque, non l’inverse du rapport de taux. Les effectifs ne reconstruisent pas les temps ni l’ajustement.', 'Incorrect: NNT is the reciprocal of absolute risk reduction, not of a rate ratio. The counts cannot reconstruct follow-up times or adjustment.')}</p>{/if}
<p><a href={base+'/chapitres/g-2-risque-relatif-odds-ratio/?lang='+lang}>{t('Revoir le NNT','Review NNT')}</a> · <a href={base+'/game/?lang='+lang+'#recovery-guided'}>{t('Revenir au Game RECOVERY','Return to the RECOVERY Game')}</a></p>
</section>
<section class="card" id="ncctg-reasoning">
<p class="eyebrow">{t('NCCTG · réanalyse de données publiques','NCCTG · public-data reanalysis')}</p>
<h2>{t('Relire un rapport de survie contradictoire','Review a flawed survival report')}</h2>
<p>{t('Sur 227 patients, à 365 jours, S(ECOG 0–1)=47,10 % (56 à risque) et S(ECOG 2–3)=21,02 % (9 à risque). Log-rank sur suivi complet : χ²=15,964. Cox âge + sexe enregistré : HR ECOG 1,906 [1,342–2,708] ; test global PH p=0,070.','Among 227 participants, at day 365 S(ECOG 0–1)=47.10% (56 at risk) and S(ECOG 2–3)=21.02% (9 at risk). Full-follow-up log-rank χ²=15.964. Cox adjusted for age and recorded sex: ECOG HR 1.906 [1.342–2.708]; global PH test p=0.070.')} <a href="https://pubmed.ncbi.nlm.nih.gov/8120560/">PMID 8120560</a>.</p>
<p>{t('Rapport fictif à corriger : « Le groupe ECOG 2–3 a 91 % de risque de décès en plus à un an. Le modèle est validé, et l’état ECOG cause la différence. »','Fictional report to correct: “ECOG 2–3 has a 91% higher one-year risk of death. The model is validated, and ECOG causes the difference.”')}</p>
{#each [t('1. Estimands, censure et effectifs à risque','1. Estimands, censoring and risk sets'),t('2. HR, IC et diagnostics','2. HR, CI and diagnostics'),t('3. Conclusion clinique prudente et prochaine analyse','3. Cautious clinical conclusion and next analysis')] as label,i}<label>{label}<textarea rows="4" bind:value={survivalDraft[i]}></textarea></label>{/each}
<p class="muted">{t('Texte libre non noté automatiquement ; enregistré localement. Pas de données personnelles.','Free text not automatically graded; stored locally. No personal data.')}</p>
<button class="btn btn-outline" onclick={()=>survivalDraft=['','','']}>{t('Effacer mes réponses NCCTG','Clear my NCCTG answers')}</button>
<details><summary>{t('Correction argumentée','Worked reasoning')}</summary>
<p>{t('1. KM estime la survie sous hypothèse de censure indépendante ; différence descriptive 26,08 points en faveur du groupe 0–1. Les 9 sujets à risque invitent à la prudence. Le log-rank compare les hazards globalement ; il ne teste pas la différence à un an.','1. KM estimates survival under independent censoring; descriptive difference 26.08 pp in favor of ECOG 0–1. Nine at risk warrants caution. Log-rank compares hazards globally, not the one-year contrast.')}</p>
<p>{t('2. HR 1,906 décrit un hazard instantané environ 91 % plus élevé, conditionnel à l’âge et au sexe, sous le modèle PH. L’IC de Wald exclut 1, mais p=0,070 ne prouve pas PH ; il s’agit d’un test précis d’interactions avec log(t/100), pas de cox.zph par défaut.','2. HR 1.906 describes an approximately 91% higher instantaneous hazard conditional on age and sex under PH. The Wald CI excludes 1, but p=0.070 does not prove PH; this is a specific log(t/100) interaction test, not default cox.zph.')}</p>
<p>{t('3. Association pronostique secondaire, pas effet causal. Examiner résidus de Schoenfeld, forme fonctionnelle, influence, censure et validation externe ; si nécessaire envisager des effets temporels ou une survie absolue à horizon justifié. Ne pas proposer une décision individuelle à partir de cette seule analyse.','3. Secondary prognostic association, not a causal effect. Inspect Schoenfeld residuals, functional form, influence, censoring and external validation; consider time-varying effects or absolute survival at a justified horizon if needed. Do not propose an individual decision from this analysis alone.')}</p></details>
<p><a href={base+'/game/survival/?lang='+lang+'&horizon=365#interpret-results'}>{t('Vérifier les courbes KM','Check KM curves')}</a> · <a href={base+'/game/cox/?lang='+lang+'&horizon=365#interpret-results'}>{t('Comparer les modèles Cox','Compare Cox models')}</a> · <a href={base+'/chapitres/g-9-modele-cox/?lang='+lang}>{t('Revoir les hypothèses','Review assumptions')}</a></p>
</section>
<section class="card" id="rmst-window-practice">
<p class="eyebrow">{t('NCCTG · moyenne restreinte, horizon et estimand','NCCTG · restricted mean, horizon and estimand')}</p>
<h2>{t('Comparer deux fenêtres de survie','Compare two survival windows')}</h2>
<p>{t('Réutilisez les deux estimations du Game issues des mêmes courbes Kaplan–Meier (ECOG 0–1 et 2–3). Les valeurs sont arrondies ; la comparaison est descriptive.', 'Reuse the two estimates from the Game based on the same Kaplan–Meier curves (ECOG 0–1 and 2–3). Values are rounded; the comparison is descriptive.')} <a href="https://pubmed.ncbi.nlm.nih.gov/8120560/">PMID 8120560</a>.</p>
<ExerciseBlock items={rmstWindowExercises}/>
<fieldset>
<legend>{t('Quelle conclusion correspond à votre deuxième calcul ?', 'Which conclusion corresponds to your second calculation?')}</legend>
{#each [['point',t('La différence de survie ponctuelle à J365 est 28,24 points.', 'The point survival difference at day 365 is 28.24 pp.')],['window',t('La différence moyenne des probabilités de survie sur J180–J365 est d’environ 28,24 points.', 'The average survival-probability difference over days 180–365 is about 28.24 pp.')],['causal',t('Le groupe ECOG 0–1 gagne 52,25 jours de vie grâce à son état ECOG.', 'The ECOG 0–1 group gains 52.25 days of life because of its ECOG status.')]] as option}
<label><input type="radio" name="rmst-window-claim" value={option[0]} bind:group={rmstWindowClaim}/> {option[1]}</label>
{/each}
</fieldset>
{#if rmstWindowClaim}<p role="status" data-testid="rmst-window-feedback">{rmstWindowClaim==='window'?t('Correct : on a divisé une différence d’aire par la durée de la fenêtre. La comparaison porte sur les groupes initiaux, pas sur les seuls survivants à J180.','Correct: you divided an area difference by the window duration. The comparison concerns the original groups, not only those who survived day 180.'):rmstWindowClaim==='point'?t('Incorrect : 28,24 est une moyenne temporelle ; la différence ponctuelle à J365 est 26,08 points. Reprenez le dénominateur de 185 jours.','Incorrect: 28.24 is a time average; the point difference at day 365 is 26.08 pp. Revisit the 185-day denominator.'):t('Incorrect : une différence d’aire descriptive entre groupes pronostiques non randomisés n’est pas un effet causal ni un gain sur la vie entière.','Incorrect: a descriptive area difference between nonrandomized prognostic groups is neither a causal effect nor a lifetime gain.')}</p>{/if}
<p><a href={base+'/chapitres/g-8-survie-kaplan-meier/?lang='+lang}>{t('Revoir la moyenne restreinte','Review restricted mean survival')}</a> · <a href={base+'/game/survival/?lang='+lang+'&horizon=365#interpret-results'}>{t('Revenir au Game NCCTG','Return to the NCCTG Game')}</a></p>
</section>
<section class="card" id="wisconsin-reasoning">
<p class="eyebrow">{t('Wisconsin · résultats réels, scénarios hypothétiques','Wisconsin · real results, hypothetical scenarios')}</p>
<h2>{t('Relire une décision diagnostique','Review a diagnostic decision')}</h2>
<p>{t('Sur 569 observations, le rayon nucléaire moyen donne AUC=0,9375. Au seuil 13,61 : VP=191, FN=21, FP=75, VN=282. Au seuil 14,99 : VP=162, FN=50, FP=14, VN=343.','Across 569 observations, mean nuclear radius gives AUC=0.9375. At cutoff 13.61: TP=191, FN=21, FP=75, TN=282. At cutoff 14.99: TP=162, FN=50, FP=14, TN=343.')} <a href="https://pubmed.ncbi.nlm.nih.gov/7748089/">PMID 7748089</a>.</p>
<p>{t('Rapport fictif à corriger : « Le seuil 13,61 est meilleur car la sensibilité est élevée et l’AUC excellente. La performance est donc validée pour le dépistage. »','Fictional report to correct: “Cutoff 13.61 is better because sensitivity is high and AUC is excellent. Performance is therefore validated for screening.”')}</p>
{#each [t('1. Définir les deux critères et calculer Se/Sp','1. Define the two criteria and calculate sensitivity/specificity'),t('2. Projeter les erreurs pour 1 000 personnes à 10 % de prévalence ; comparer les pertes si FN=10 × FP','2. Project errors per 1,000 people at 10% prevalence; compare losses if FN costs 10 × FP'),t('3. Distinguer discrimination, utilité et validation externe','3. Distinguish discrimination, utility and external validation')] as label,i}<label>{label}<textarea rows="4" bind:value={diagnosticDraft[i]}></textarea></label>{/each}
<p class="muted">{t('Texte libre non noté automatiquement ; enregistré localement. Pas de données personnelles.','Free text not automatically graded; stored locally. No personal data.')}</p>
<button class="btn btn-outline" onclick={()=>diagnosticDraft=['','','']}>{t('Effacer mes réponses Wisconsin','Clear my Wisconsin answers')}</button>
<details><summary>{t('Correction argumentée','Worked reasoning')}</summary>
<p>{t('1. Seuil 13,61 : Se=90,09 %, Sp=78,99 % ; seuil 14,99 : Se=76,42 %, Sp=96,08 %. Le premier répond à une contrainte Se≥90 %, le second à Sp≥95 %.','1. Cutoff 13.61: Se=90.09%, Sp=78.99%; cutoff 14.99: Se=76.42%, Sp=96.08%. The first meets a Se≥90% constraint, the second a Sp≥95% constraint.')}</p>
<p>{t('2. À 10 % de prévalence et exactitude maintenue, 13,61 donne environ 9,91 FN et 189,08 FP attendus (perte 288,13) ; 14,99 donne 23,58 FN et 35,29 FP (perte 271,14). Parmi tous les seuils, 14,19 minimise cette perte fictive (266,91). Les nombres fractionnaires sont des espérances.','2. At 10% prevalence and fixed accuracy, 13.61 gives about 9.91 expected FN and 189.08 FP (loss 288.13); 14.99 gives 23.58 FN and 35.29 FP (loss 271.14). Across all thresholds, 14.19 minimizes this hypothetical loss (266.91). Fractional counts are expectations.')}</p>
<p>{t('3. AUC décrit le classement par paires, pas la performance à un seuil ni son utilité. Les seuils ont été choisis et évalués dans la même cohorte ; les projections supposent Se/Sp transportables. Préspécifier l’usage, valider sur une population indépendante représentative, examiner l’incertitude et les conséquences réelles. Aucune recommandation de dépistage.','3. AUC describes pairwise ranking, not performance or utility at a cutoff. Thresholds were selected and evaluated in the same cohort; projections assume transportable accuracy. Prespecify intended use, validate in an independent representative population, examine uncertainty and actual consequences. No screening recommendation.')}</p></details>
<fieldset><legend>{t('Avant la correction : à 1 % de prévalence, que devient la VPP ?','Before checking: at 1% prevalence, what happens to PPV?')}</legend>
{#each [['same',t('Elle reste identique','It stays the same')],['lower',t('Elle diminue','It decreases')],['higher',t('Elle augmente','It increases')]] as option}
<label><input type="radio" name="diagnostic-transfer" value={option[0]} checked={diagnosticTransfer===option[0]} onchange={()=>diagnosticSelect(option[0])}/> {option[1]}</label>
{/each}
{#if diagnosticTransfer}<p role="status" data-testid="diagnostic-population-feedback">{diagnosticTransfer==='lower'?t('Correct : à sensibilité et spécificité fixes, les vrais positifs deviennent plus rares par rapport aux faux positifs.','Correct: with fixed sensitivity and specificity, true positives become rarer relative to false positives.'):diagnosticTransfer==='same'?t('Non : la sensibilité et la spécificité sont conditionnelles au statut de maladie ; la VPP dépend aussi de la prévalence.','Not quite: sensitivity and specificity are conditional on disease status; PPV also depends on prevalence.'):t('Non : réduire la prévalence réduit les vrais positifs attendus et augmente les faux positifs attendus à effectif constant.','Not quite: lowering prevalence reduces expected true positives and increases expected false positives at fixed population size.')}</p>{/if}
</fieldset>
{#if diagnosticTransfer}<section data-testid="diagnostic-population-result" aria-label={t('Transfert : même seuil, deux populations','Transfer: same cutoff, two populations')}>
<h3>{t('Même seuil, deux populations','Same cutoff, two populations')}</h3>
<p data-testid="diagnostic-population-history">{t('Premier choix : ','First choice: ')}{diagnosticLabel(diagnosticFirst)} · {t('Choix actuel : ','Current choice: ')}{diagnosticLabel(diagnosticTransfer)}</p>
<p>{t('Prédisez la VPP au seuil 13,61 si la prévalence passe de 10 % à 1 %. La sensibilité et la spécificité sont supposées constantes, non mesurées dans ces populations fictives.','Predict PPV at cutoff 13.61 when prevalence falls from 10% to 1%. Sensitivity and specificity are assumed constant, not measured in these hypothetical populations.')}</p>
<div class="diagnostic-projections">{#each diagnosticRows as row}<article class="diagnostic-projection"><h4>{t('Prévalence','Prevalence')} : {row.p}%</h4><dl><div><dt>{t('VP attendus / 1 000','Expected TP / 1,000')}</dt><dd>{decimal(row.tp)}</dd></div><div><dt>{t('FP attendus / 1 000','Expected FP / 1,000')}</dt><dd>{decimal(row.fp)}</dd></div><div><dt>{t('VPP','PPV')}</dt><dd>{decimal(row.ppv)} %</dd></div></dl></article>{/each}</div>
<figure data-testid="diagnostic-population-figure" style="margin:1rem 0;min-width:0">
<figcaption>{t('Composition des résultats positifs attendus : échelle commune de 0 à 300 personnes sur 1 000 (projection fictive).','Composition of expected positive results: common scale from 0 to 300 people per 1,000 (hypothetical projection).')}</figcaption>
{#each diagnosticRows as row}
<p><strong>{row.p}%</strong> — {t('VP / FP','TP / FP')}: {decimal(row.tp)} / {decimal(row.fp)}</p>
<div aria-hidden="true" style="display:flex;height:1.5rem;width:100%;border:1px solid currentColor;box-sizing:border-box">
<div data-expected="tp" style:width={row.tp/3+'%'} style="background:#007c83"></div><div data-expected="fp" style:width={row.fp/3+'%'} style="background:#b45309"></div>
</div>
{/each}
<p>{t('Vert : vrais positifs ; orange : faux positifs. Les longueurs représentent des effectifs attendus, pas des observations.','Teal: true positives; orange: false positives. Lengths represent expected counts, not observations.')}</p>
</figure>
<p>{t('La VPP diminue : les faux positifs deviennent beaucoup plus nombreux que les vrais positifs parmi les résultats positifs. Une AUC inchangée ne garantit pas une VPP inchangée. Ces projections utilisent les proportions observées Wisconsin ci-dessus ; elles ne constituent ni une validation externe ni un intervalle de confiance.','PPV falls: false positives greatly outnumber true positives among positive results. Unchanged AUC does not guarantee unchanged PPV. These projections use the observed Wisconsin proportions above; they are neither external validation nor a confidence interval.')}</p><details data-testid="diagnostic-uncertainty"><summary>{t('Que mesure cet intervalle ?','What does this interval measure?')}</summary><p>{t('IC à 95 % approximatifs de la VPP (méthode delta, prévalence fixée, deux strates binomiales indépendantes).','Approximate 95% PPV confidence intervals (delta method, fixed prevalence, two independent binomial strata).')}</p><figure style="margin:1rem 0;min-width:0" data-testid="diagnostic-interval-figure"><figcaption>{t('VPP (%) : point estimé et IC à 95 %, échelle commune de 0 à 100 %.','PPV (%): point estimate and 95% CI, common 0–100% scale.')}</figcaption>{#each diagnosticRows as row}{@const ci=diagnosticInterval(row.p/100)}<p>{t('Prévalence','Prevalence')} {row.p}% : {decimal(row.ppv,2)} % (IC/CI {decimal(ci[0],2)}–{decimal(ci[1],2)} %)</p><div aria-hidden="true" style="position:relative;height:1.5rem;border:1px solid currentColor"><div style="position:absolute;top:45%;height:3px;background:currentColor" style:left={ci[0]+'%'} style:width={(ci[1]-ci[0])+'%'}></div><div style="position:absolute;top:20%;height:60%;width:3px;background:currentColor" style:left={row.ppv+'%'}></div></div>{/each}<div style="display:flex;justify-content:space-between"><span>0%</span><span>50%</span><span>100%</span></div></figure><p>{t('Ces intervalles propagent uniquement l’incertitude des proportions observées (191/212 et 75/357). Ils ne couvrent ni un changement de performances dans une autre population ni l’incertitude sur sa prévalence.','These intervals propagate only sampling uncertainty in the observed proportions (191/212 and 75/357). They do not cover changes in performance in another population or uncertainty in its prevalence.')}</p></details><button class="btn btn-outline" data-testid="diagnostic-population-reset" onclick={()=>{diagnosticFirst='';diagnosticTransfer=''}}>{t('Réinitialiser la prédiction','Reset prediction')}</button></section>{/if}
<p><a href={base+'/game/roc/?lang='+lang+'#interpret-results'}>{t('Vérifier dans le Game','Check in the Game')}</a> · <a href={base+'/chapitres/g-4-courbe-roc/?lang='+lang}>{t('Revoir le choix du seuil','Review cutoff selection')}</a> · <a href={base+'/chapitres/g-3-test-diagnostique/?lang='+lang}>{t('Revoir les valeurs prédictives','Review predictive values')}</a></p>
</section>
<h2>{t('Entraînement complémentaire','Complementary drills')}</h2>
<p>{t('Choisissez une réponse, puis examinez le raisonnement. Les cas sont fictifs et indépendants des études du Game.','Choose an answer, then review the reasoning. The cases are fictional and independent of the Game studies.')}</p>
<p><a class="btn btn-outline" href={base+'/exercices/?lang='+lang+'#banque-fr'}>{t('Banque de questions et de calculs','Quiz and calculation bank')}</a></p>
{#each topics as topic,i}
  <section class="card" id={topic.id}>
    <h2>{topic[lang][0]}</h2>
    <fieldset><legend>{topic[lang][2]}</legend>
      {#each (order[i]===0?[3,4]:[4,3]) as n}
        <label><input type="radio" name={topic.id} checked={answers[topic.id]===n} onchange={()=>{answers[topic.id]=n;revealed[topic.id]=false;}}/> {topic[lang][n]}</label>
      {/each}
    </fieldset>
    <button class="btn btn-primary" disabled={answers[topic.id]===undefined} onclick={()=>revealed[topic.id]=true}>{t('Vérifier','Check')}</button>
    {#if revealed[topic.id]}<div role="status" class="feedback" data-testid={'primer-feedback-'+topic.id}>
      <strong>{answers[topic.id]===3?t('Exact.','Correct.'):t('À revoir.','Review your answer.')}</strong>
      <p><b>{t('Pourquoi cette réponse est adaptée :','Why this answer fits:')}</b> {topic[lang][3]} {topic[lang][5]}</p>
      <p><b>{t('Pourquoi l’autre réponse ne convient pas :','Why the other answer does not fit:')}</b> {topic[lang][4]} {topic.wrong[lang]}</p>
    </div>{#if topic.id==='pairing-transfer'}<PairedPrecision {lang}/>{/if}{/if}
    <p><a href={base+'/learn/?lang='+lang+'#'+topic.id}>{t('Revoir la méthode','Review the method')}</a></p>
  </section>
{/each}
<button class="btn btn-outline" onclick={()=>{answers={};revealed={};}}>{t('Recommencer','Reset exercises')}</button>
<style>.card{max-width:900px;margin:1rem 0;scroll-margin:1rem}fieldset{border:0;padding:0;margin:1rem 0}legend{font-weight:600}label{display:block;padding:.5rem 0}input{accent-color:var(--accent-pk);width:20px;height:20px;vertical-align:middle}.feedback{margin-top:1rem;padding:1rem;background:var(--bg-secondary);border-left:3px solid var(--accent-pk);border-radius:var(--radius)}textarea{display:block;width:100%;font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);padding:.6rem;border-radius:var(--radius)}summary{cursor:pointer;min-height:44px;margin-top:1rem}.muted{color:var(--text-secondary);font-size:var(--text-sm)}textarea{min-height:96px}.diagnostic-projections{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:.75rem;margin:1rem 0}.diagnostic-projection{min-width:0;border:1px solid var(--border-strong);padding:.75rem;border-radius:var(--radius)}.diagnostic-projection h4{margin:0 0 .4rem}.diagnostic-projection dl{margin:0}.diagnostic-projection dl div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.5rem;padding:.25rem 0;align-items:start}.diagnostic-projection dt{min-width:0;overflow-wrap:break-word}.diagnostic-projection dd{margin:0;font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}</style>
