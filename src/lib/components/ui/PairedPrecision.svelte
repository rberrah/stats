<script>
  // @ts-nocheck
  import {pairedPrecision,pairedMoments} from '$lib/game/paired-precision.js';
  let {lang='fr'}=$props();
  const t=(fr,en)=>lang==='en'?en:fr;
  let rho=$state(-.5);
  let result=$derived(pairedPrecision(rho));
  const options=[-.5,0,.75];
  const fmt=(n,d=2)=>n.toLocaleString(lang==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const width=n=>100*n/1.6;
  let transferChoice=$state(null);
  let firstChoice=$state(null);
  let designChoice=$state(null);
  let firstDesign=$state(null);
  const designOptions=[25,50,100];
  const designSE=n=>pairedMoments(n,4,4,-.5).paired;
  function answerDesign(n){if(firstDesign===null)firstDesign=n;designChoice=n;}

  let robustChoice=$state(null);
  let missingChoice=$state(null);
  let biasChoice=$state(null);
  let sensitivityChoice=$state(null);
  let interpretationChoice=$state(null);
  let interpretationFirst=$state(null);
  function interpretationLabel(c){return c==='yes'?t('Oui, grâce à la précision','Yes, because precision improves'):c==='no'?t('Non, examiner les absences','No, examine missingness'):t('La précision ne change pas','Precision is unchanged');}
  function chooseInterpretation(c){if(interpretationFirst===null)interpretationFirst=c;interpretationChoice=c;}
  const sensitivityMean=m=>(4*2+m)/5;
  const missingOptions=[75,90,94];
  const complete=n=>Math.floor(n*4/5);
  const missingSE=n=>pairedMoments(complete(n),4,4,-.5).paired;
  const robustOptions=[25,50,75];
  const robustSE=(n,r)=>pairedMoments(n,4,4,r).paired;
  const unequal=pairedMoments(25,12,8,1);
  function answerTransfer(choice){if(firstChoice===null)firstChoice=choice;transferChoice=choice;}
</script>
<figure class="precision" data-testid="paired-precision-visual">
 <figcaption><strong>{t('Comparer trois corrélations à effectif et dispersion constants','Compare three correlations with fixed sample size and dispersion')}</strong></figcaption>
 <p>{t('25 paires fictives · deux écarts-types de 4 unités. La différence moyenne reste inchangée. Seule la covariance varie.','25 fictional pairs · two standard deviations of 4 units. The mean difference is unchanged. Only covariance varies.')}</p>
 <div class="choices" role="group" aria-label={t('Corrélation intra-individuelle','Within-person correlation')}>
 {#each options as option}<button type="button" class:active={rho===option} aria-pressed={rho===option} data-testid={'paired-rho-'+option} onclick={()=>rho=option}>ρ = {fmt(option)}</button>{/each}
 </div>
 <p data-testid="paired-covariance">{t('Covariance (unités²)','Covariance (units²)')} = {fmt(result.covariance,0)} · {t('Variance des différences (unités²)','Variance of differences (units²)')} = 32 − ({fmt(2*result.covariance,0)}) = {fmt(result.variance,0)}.</p>
 <div class="plot">
  <strong>{t('Erreur standard de la différence moyenne (unités)','Standard error of the mean difference (units)')}</strong>
  <div class="row"><span>{t('Analyse appariée','Paired analysis')}</span><strong data-testid="paired-se">{fmt(result.paired)}</strong></div>
  <div class="track" aria-hidden="true"><span class="bar paired" style:width={width(result.paired)+'%'}></span></div>
  <div class="row"><span>{t('Covariance ignorée','Covariance ignored')}</span><strong data-testid="ignored-se">{fmt(result.ignoring)}</strong></div>
  <div class="track" aria-hidden="true"><span class="bar ignored" style:width={width(result.ignoring)+'%'}></span></div>
  <div class="axis" aria-hidden="true"><span>0</span><span>{fmt(.8,1)}</span><span>{fmt(1.6,1)}</span></div>
 </div>
 <p class="feedback" aria-live="polite" data-testid="paired-precision-result">
 {#if rho<0}{t('En ignorant une covariance négative, on sous-estime ici l’erreur standard. La comparaison indépendante n’est pas conservatrice.','Ignoring negative covariance underestimates the standard error here. The independent comparison is not conservative.')}
 {:else if rho>0}{t('En ignorant une covariance positive, on surestime ici l’erreur standard. L’analyse des différences conserve cette information.','Ignoring positive covariance overestimates the standard error here. Analysis of within-person differences preserves that information.')}
 {:else}{t('Avec une covariance nulle, les deux expressions donnent la même erreur standard. Cela ne démontre ni indépendance générale, ni la validité de tout autre test.','With zero covariance, the two expressions give the same standard error. This does not establish general independence or validate any other test.')}
 {/if}
 </p>
 <p data-testid="paired-relative-error">{t('Écart relatif si la covariance est ignorée (par rapport à l’ES appariée)','Relative error when covariance is ignored (relative to paired SE)')}: {fmt(100*(result.ignoring/result.paired-1),1)} %. {t('Un signe négatif indique une sous-estimation, un signe positif une surestimation.','A negative sign indicates underestimation; a positive sign indicates overestimation.')}</p>
 <p>{t('Expression : ES = √(s₁² + s₂² − 2ρs₁s₂)/√n. Il s’agit d’une comparaison de moments hypothétiques, pas d’un test effectué sur des patients.','Expression: SE = √(s₁² + s₂² − 2ρs₁s₂)/√n. This compares hypothetical moments; no patient-level test is performed.')}</p>
 <section class="transfer" data-testid="paired-unequal-transfer">
  <h4>{t('Transfert : corrélation parfaite, dispersions différentes','Transfer: perfect correlation, different dispersions')}</h4>
  <p>{t('25 paires fictives. Les écarts-types avant et après valent 12 et 8 mg/L. Si ρ = +1, l’erreur standard de la différence moyenne devient-elle nulle ?','25 hypothetical pairs. Before and after SDs are 12 and 8 mg/L. If ρ = +1, does the standard error of the mean difference become zero?')}</p>
  <div class="choices" role="group" aria-label={t('Prédiction','Prediction')}>
    <button type="button" class:active={transferChoice==='yes'} aria-pressed={transferChoice==='yes'} data-testid="paired-unequal-yes" onclick={()=>answerTransfer('yes')}>{t('Oui','Yes')}</button>
    <button type="button" class:active={transferChoice==='no'} aria-pressed={transferChoice==='no'} data-testid="paired-unequal-no" onclick={()=>answerTransfer('no')}>{t('Non','No')}</button>
  </div>
  {#if transferChoice!==null}
   <p role="status" data-testid="paired-unequal-feedback">{transferChoice==='yes'?t('À revoir : les deux dispersions ne sont pas égales.','Revise: the two dispersions are unequal.'):t('Exact : une incertitude subsiste.','Correct: uncertainty remains.')} {t('Même quand ρ = +1, ES = |12 − 8| / √25 = 0,8 mg/L.','Even when ρ = +1, SE = |12 − 8| / √25 = 0.8 mg/L.')}</p>
   <div class="plot" data-testid="paired-unequal-plot">
    <strong>{t('Erreur standard (mg/L) : avec et sans covariance','Standard error (mg/L): with and without covariance')}</strong>
    <div class="row"><span>{t('Analyse appariée','Paired analysis')}</span><strong data-testid="paired-unequal-se">{fmt(unequal.paired)}</strong></div>
    <div class="track" aria-hidden="true"><span class="bar paired" style:width={25*unequal.paired+'%'}></span></div>
    <div class="row"><span>{t('Covariance ignorée','Covariance ignored')}</span><strong data-testid="paired-unequal-ignored">{fmt(unequal.ignoring)}</strong></div>
    <div class="track" aria-hidden="true"><span class="bar ignored" style:width={25*unequal.ignoring+'%'}></span></div>
    <div class="axis" aria-hidden="true"><span>0</span><span>2</span><span>4</span></div>
   </div>
   <p>{t('Une corrélation de +1 indique un alignement linéaire parfait, pas des variations de même amplitude. La différence peut donc encore varier.','A correlation of +1 means perfect linear alignment, not identical magnitudes of change. Differences can still vary.')}</p>
   <p>{t('Première prédiction','First prediction')}: {firstChoice==='yes'?t('Oui','Yes'):t('Non','No')} · {t('Prédiction actuelle','Current prediction')}: {transferChoice==='yes'?t('Oui','Yes'):t('Non','No')}</p>
  {/if}
 </section>
 <section class="transfer" data-testid="paired-design-transfer">
  <h4>{t('Planifier une précision cible','Plan for target precision')}</h4>
  <p>{t('Simulation pédagogique : écarts-types de 4 mg/L, corrélation supposée −0,5. Quel est le plus petit effectif proposé donnant une ES au plus égale à 0,8 mg/L ?','Teaching simulation: SDs of 4 mg/L, assumed correlation −0.5. Which is the smallest offered sample size giving SE at most 0.8 mg/L?')}</p>
  <div class="choices" role="group" aria-label={t('Nombre de paires','Number of pairs')}>
   {#each designOptions as n}<button type="button" aria-pressed={designChoice===n} class:active={designChoice===n} onclick={()=>answerDesign(n)}>{n}</button>{/each}
  </div>
  {#if designChoice!==null}
   <p role="status">{designChoice===100?t('Exact : 100 est le plus petit choix proposé satisfaisant la cible.','Correct: 100 is the smallest offered choice meeting the target.'):t('À revoir : cette taille laisse une ES supérieure à la cible.','Revise: this sample size leaves SE above the target.')} {t('ES choisie','Selected SE')}: {fmt(designSE(designChoice))} mg/L.</p>
   <div class="plot">
    {#each designOptions as n}
     <div class="row"><span>{n} {t('paires','pairs')}</span><strong>{fmt(designSE(n))} mg/L</strong></div>
     <div class="track" aria-hidden="true"><span class="bar paired" style:width={100*designSE(n)/1.6+'%'}></span></div>
    {/each}
    <div class="axis"><span>0</span><span>{fmt(.8,1)} ({t('cible','target')})</span><span>{fmt(1.6,1)} mg/L</span></div>
   </div>
   <p>{t('Le minimum théorique est 75 paires : n ≥ 48/0,8². Ce calcul conditionnel de précision ne constitue pas un calcul de puissance et dépend de la covariance supposée.','The theoretical minimum is 75 pairs: n ≥ 48/0.8². This conditional precision calculation is not a power calculation and depends on the assumed covariance.')}</p>
   <p>{t('Première prédiction','First prediction')}: {firstDesign} · {t('Prédiction actuelle','Current prediction')}: {designChoice}</p>
   <button type="button" onclick={()=>{designChoice=null;firstDesign=null;}}>{t('Réinitialiser','Reset')}</button>
  {/if}
 </section>
 <section class="transfer" data-testid="paired-robust-design">
  <h4>{t('Exercice : anticiper une corrélation incertaine','Exercise: plan for uncertain correlation')}</h4>
  <p>{t('Simulation pédagogique, sans données observées : deux écarts-types de 4 mg/L, corrélation anticipée +0,5 mais plausible entre −0,5 et +0,5. Quel effectif garantit une ES ≤ 0,8 mg/L dans cet intervalle ?','Teaching simulation, no observed data: both SDs 4 mg/L, anticipated correlation +0.5 but plausible range −0.5 to +0.5. Which sample size ensures SE ≤ 0.8 mg/L throughout this range?')}</p>
  <div class="choices" role="group" aria-label={t('Effectif robuste','Robust sample size')}>
   {#each robustOptions as n}<button type="button" class:active={robustChoice===n} aria-pressed={robustChoice===n} onclick={()=>robustChoice=n}>{n} {t('paires','pairs')}</button>{/each}
  </div>
  {#if robustChoice!==null}
   <p role="status">{robustChoice===75?t('Exact : le scénario défavorable respecte la cible.','Correct: the worst-case scenario meets the target.'):robustChoice===25?t('25 suffit seulement sous la corrélation optimiste.','25 suffices only under the optimistic correlation.'):t('50 suffit à corrélation nulle, mais pas à −0,5.','50 suffices at zero correlation, but not at −0.5.')}</p>
   <div class="plot">
    <strong>{t('ES selon la corrélation (mg/L), cible 0,8','SE by correlation (mg/L), target 0.8')}</strong>
    {#each [.5,0,-.5] as r}
     <div class="row"><span>ρ = {fmt(r,1)}</span><strong>{fmt(robustSE(robustChoice,r))} mg/L · {robustSE(robustChoice,r)<=.8+1e-12?t('cible atteinte','target met'):t('cible dépassée','above target')}</strong></div>
     <div class="track" aria-hidden="true"><span class="bar paired" style:width={width(robustSE(robustChoice,r))+'%'}></span></div>
    {/each}
    <div class="axis"><span>0</span><span>{fmt(.8,1)}</span><span>{fmt(1.6,1)} mg/L</span></div>
   </div>
   <p>{t('La variance des différences augmente lorsque la corrélation diminue. Le minimum robuste est 48/0,8² = 75 paires complètes. Cette garantie est conditionnelle aux moments supposés ; elle ne couvre ni les données manquantes ni une dispersion supérieure.','Difference variance increases as correlation decreases. The robust minimum is 48/0.8² = 75 complete pairs. This guarantee is conditional on assumed moments; it does not cover missing data or larger dispersion.')}</p>
   <button type="button" onclick={()=>robustChoice=null}>{t('Réinitialiser','Reset')}</button>
  {/if}
 </section>
 <section class="transfer" data-testid="paired-missing-design">
  <h4>{t('Transfert : anticiper les paires incomplètes','Transfer: anticipate incomplete pairs')}</h4>
  <p>{t('Simulation pédagogique : même cible de 0,8 mg/L, mêmes dispersions et corrélation défavorable. Pour planifier prudemment, on retient 80 % des recrutés, arrondis à l’entier inférieur. Quel recrutement minimal parmi les choix conserve 75 paires ?','Teaching simulation: same 0.8 mg/L target, SDs and worst-case correlation. For conservative planning, retain 80% of recruits rounded down to a whole pair. Which smallest offered recruitment retains 75 pairs?')}</p>
  <div class="choices" role="group" aria-label={t('Recrutement','Recruitment')}>
   {#each missingOptions as n}<button type="button" class:active={missingChoice===n} aria-pressed={missingChoice===n} onclick={()=>missingChoice=n}>{n}</button>{/each}
  </div>
  {#if missingChoice!==null}
   <p role="status">{missingChoice===94?t('Exact : 94 × 0,8 donne 75,2 ; en arrondissant prudemment vers le bas, 75 paires.','Correct: 94 × 0.8 gives 75.2; conservatively rounding down gives 75 pairs.'):missingChoice===75?t('75 recrutements ne sont pas 75 paires complètes.','75 recruits are not 75 complete pairs.'):t('90 recrutements ne donnent que 72 paires dans ce scénario prudent.','90 recruits give only 72 pairs in this conservative scenario.')}</p>
   <div class="plot">
    <strong>{t('Paires complètes retenues (sur une échelle de 0 à 100)','Complete pairs retained (scale 0 to 100)')}</strong>
    {#each missingOptions as n}
     <div class="row"><span>{n} {t('recrutés','recruited')}</span><strong>{complete(n)} {t('paires','pairs')} · ES/SE {fmt(missingSE(n))} mg/L</strong></div>
     <div class="track" aria-hidden="true"><span class="bar paired" style:width={complete(n)+'%'}></span><span class="recruit-target" data-testid="recruit-target" style:left="75%"></span></div>
    {/each}
    <div class="axis recruit-axis"><span>0</span><span data-testid="recruit-target-label">75 ({t('cible','target')})</span><span>100</span></div>
   </div>
   <p>{t('Le plancher est une convention prudente, pas une garantie : si 80 % est une borne minimale certaine, le nombre entier de paires est au moins ⌈0,8n⌉. Augmenter le recrutement ne corrige pas un biais de sélection : si les absences dépendent du résultat, examiner le mécanisme de données manquantes et la sensibilité de l’analyse.','Rounding down is a conservative planning convention, not a guarantee: if 80% is a certain lower bound, the integer number of pairs is at least ⌈0.8n⌉. Increasing recruitment does not correct selection bias: if missingness depends on the outcome, examine the missing-data mechanism and analysis sensitivity.')}</p>
   <button type="button" onclick={()=>missingChoice=null}>{t('Réinitialiser','Reset')}</button>
  {/if}
 </section>
 <section class="transfer" data-testid="paired-selection-bias">
  <h4>{t('Transfert : précision ou biais de sélection ?','Transfer: precision or selection bias?')}</h4>
  <p>{t('Scénario fictif, sans données observées : 80 % des patients ont une variation moyenne de 2 mg/L et restent analysables ; les 20 % absents auraient une variation moyenne de 0 mg/L. La moyenne cible est donc 1,6 mg/L. On suppose une variance de 48 (mg/L)² parmi les paires complètes. Que change le passage de 75 à 300 paires complètes si la sélection reste identique ?','Fictional scenario, no observed data: 80% of patients have mean change 2 mg/L and remain analysable; the missing 20% would have mean change 0 mg/L. The target mean is therefore 1.6 mg/L. Assume variance 48 (mg/L)² among complete pairs. What changes from 75 to 300 complete pairs if selection remains identical?')}</p>
  <div class="choices" role="group" aria-label={t('Conséquence du recrutement','Consequence of recruitment')}>
   {#each ['both','precision','neither'] as c}<button type="button" class:active={biasChoice===c} aria-pressed={biasChoice===c} onclick={()=>biasChoice=c}>{c==='both'?t('ES et biais diminuent','SE and bias decrease'):c==='precision'?t('Seule l’ES diminue','Only SE decreases'):t('Rien ne change','Neither changes')}</button>{/each}
  </div>
  {#if biasChoice!==null}
   <p role="status">{biasChoice==='precision'?t('Exact : quadrupler les paires divise l’ES par deux, sans changer le biais.','Correct: quadrupling pairs halves SE without changing bias.'):biasChoice==='both'?t('À revoir : la composition sélectionnée ne change pas, donc le biais persiste.','Revise: the selected composition is unchanged, so bias persists.'):t('À revoir : même avec un biais constant, l’ES diminue avec la racine de l’effectif.','Revise: even with constant bias, SE decreases with the square root of sample size.')}</p>
   <div class="plot">
    <strong>{t('ES et biais signé (mg/L), même échelle 0–1','SE and signed bias (mg/L), common 0–1 scale')}</strong>
    {#each [75,300] as n}
     <div class="row"><span>{n} {t('paires : ES','pairs: SE')}</span><strong>{fmt(Math.sqrt(48/n))} mg/L</strong></div>
     <div class="track" aria-hidden="true"><span class="bar paired" style:width={100*Math.sqrt(48/n)+'%'}></span></div>
     <div class="row"><span>{t('Biais de sélection','Selection bias')}</span><strong>+{fmt(2-1.6)} mg/L</strong></div>
     <div class="track" aria-hidden="true"><span class="bar ignored" style:width="40%"></span></div>
    {/each}
    <div class="axis"><span>0</span><span>{fmt(.5,1)}</span><span>1 mg/L</span></div>
   </div>
   <p>{t('Calcul : 0,8 × 2 + 0,2 × 0 = 1,6 mg/L ; biais = 2 − 1,6 = +0,4 mg/L. Dans une étude réelle, la moyenne des absents est inconnue : documenter les absences et examiner des hypothèses de sensibilité.','Calculation: 0.8 × 2 + 0.2 × 0 = 1.6 mg/L; bias = 2 − 1.6 = +0.4 mg/L. In a real study the missing mean is unknown: document missingness and examine sensitivity assumptions.')}</p>
   <button type="button" onclick={()=>biasChoice=null}>{t('Réinitialiser','Reset')}</button>
  {/if}
 </section>
 <section class="transfer" data-testid="paired-missing-sensitivity">
  <h4>{t('Sensibilité : que savons-nous des absents ?','Sensitivity: what do we know about missing patients?')}</h4>
  <p>{t('Même scénario fictif : 80 % de paires complètes, moyenne 2 mg/L. La moyenne des 20 % absents est inconnue. Quelle hypothèse rend le biais de sélection négatif ?','Same fictional scenario: 80% complete pairs, mean 2 mg/L. The mean of the missing 20% is unknown. Which assumption makes selection bias negative?')}</p>
  <div class="choices" role="group" aria-label={t('Moyenne supposée des absents (mg/L)','Assumed missing mean (mg/L)')}>
   {#each [0,2,4] as m}<button type="button" class:active={sensitivityChoice===m} aria-pressed={sensitivityChoice===m} onclick={()=>sensitivityChoice=m}>{fmt(m,0)} mg/L</button>{/each}
  </div>
  {#if sensitivityChoice!==null}
   <p role="status">{sensitivityChoice===4?t('Exact : les absents auraient une moyenne supérieure ; les paires complètes sous-estiment la cible.','Correct: missing patients would have a higher mean; complete pairs underestimate the target.'):sensitivityChoice===2?t('Biais nul sous cette hypothèse, mais non démontré.','Zero bias under this assumption, but not established.'):t('La cible serait inférieure à 2 mg/L : le biais serait positif.','The target would be below 2 mg/L: bias would be positive.')}</p>
   <div class="plot">
    <strong>{t('Moyenne cible hypothétique (mg/L), échelle 0–3','Hypothetical target mean (mg/L), scale 0–3')}</strong>
    {#each [0,2,4] as m}
     <div class="row"><span>{t('Absents','Missing')}: {m} mg/L</span><strong>{fmt(sensitivityMean(m))} mg/L · {t('biais','bias')} {(2-sensitivityMean(m)>1e-9?'+':'')+fmt(Math.abs(2-sensitivityMean(m))<1e-9?0:2-sensitivityMean(m))} mg/L</strong></div>
     <div class="track" aria-hidden="true"><span class="bar paired" style:width={100*sensitivityMean(m)/3+'%'}></span></div>
    {/each}
    <div class="axis"><span>0</span><span>{fmt(1.5,1)}</span><span>3 mg/L</span></div>
   </div>
   <p>{t('Calcul : moyenne cible = 0,8 × 2 + 0,2 × moyenne des absents. Biais = 2 − cible. Ces scénarios ne sont ni des observations ni un intervalle de confiance ; justifier les hypothèses avec les informations disponibles.','Calculation: target mean = 0.8 × 2 + 0.2 × missing mean. Bias = 2 − target. These scenarios are neither observations nor a confidence interval; justify assumptions using available information.')}</p>
   <button type="button" onclick={()=>sensitivityChoice=null}>{t('Réinitialiser','Reset')}</button>
  {/if}
 </section>
 <section class="transfer" data-testid="paired-interpretation-transfer">
  <h4>{t('Synthèse : quelle conclusion transmettre ?', 'Synthesis: which conclusion should you report?')}</h4>
  <p>{t('Simulation pédagogique, sans données observées : 75 paires complètes, 80 % de rétention, moyenne 2 mg/L, écarts-types 4 mg/L. Une corrélation de +0,5 remplace −0,5. Peut-on maintenant affirmer que la moyenne de tous les patients dépasse 2 mg/L ?', 'Teaching simulation, no observed data: 75 complete pairs, 80% retention, mean 2 mg/L, SDs 4 mg/L. Correlation changes from −0.5 to +0.5. Can we now assert that the mean across all patients exceeds 2 mg/L?')}</p>
  <div class="choices" role="group" aria-label={t('Conclusion scientifique','Scientific conclusion')}>
   {#each ['yes','no','same'] as c}<button type="button" class:active={interpretationChoice===c} aria-pressed={interpretationChoice===c} data-testid={'paired-conclusion-'+c} onclick={()=>chooseInterpretation(c)}>{interpretationLabel(c)}</button>{/each}
  </div>
  {#if interpretationChoice!==null}
   <p role="status">{interpretationChoice==='no'?t('Exact : une ES plus faible ne renseigne pas sur la moyenne des absents.','Correct: a smaller SE does not identify the missing mean.'):interpretationChoice==='yes'?t('À revoir : la covariance réduit l’ES, pas le biais de sélection.','Revise: covariance reduces SE, not selection bias.'):t('À revoir : à dispersion et effectif fixes, la covariance modifie la variance des différences.','Revise: at fixed SDs and sample size, covariance changes difference variance.')}</p>
   <p>{t('Première prédiction :','First prediction:')} {interpretationLabel(interpretationFirst)} · {t('Prédiction actuelle :','Current prediction:')} {interpretationLabel(interpretationChoice)}</p>
   <div class="plot" data-testid="paired-conclusion-plot">
    <strong>{t('Erreur standard des paires complètes (mg/L), échelle 0–1','Complete-pair standard error (mg/L), scale 0–1')}</strong>
    {#each [-.5,.5] as r}
     <div class="row"><span>ρ = {fmt(r,1)}</span><strong>{fmt(robustSE(75,r),3)} mg/L</strong></div>
     <div class="track" aria-hidden="true"><span class="bar paired" style:width={100*robustSE(75,r)+'%'}></span></div>
    {/each}
    <div class="axis"><span>0</span><span>{fmt(.5,1)}</span><span>1 mg/L</span></div>
   </div>
   <p>{t('Pour des moyennes supposées des absents de 0 ou 4 mg/L, la cible reste respectivement 1,6 ou 2,4 mg/L dans les deux scénarios de corrélation. Ces hypothèses ne sont pas un intervalle de confiance. Rapporter séparément la précision et la sensibilité aux absences.','For assumed missing means of 0 or 4 mg/L, the target remains 1.6 or 2.4 mg/L respectively under either correlation scenario. These assumptions are not a confidence interval. Report precision and missingness sensitivity separately.')}</p>
   <button type="button" onclick={()=>{interpretationChoice=null;interpretationFirst=null}}>{t('Réinitialiser','Reset')}</button>
  {/if}
 </section>
</figure>
<style>
 .precision{margin:1rem 0;padding:.75rem;border:1px solid currentColor;border-radius:.5rem;min-width:0;max-width:100%}.choices{display:flex;flex-wrap:wrap;gap:.45rem;margin:.75rem 0}.choices button{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:.3rem;min-height:44px;padding:.4rem .65rem;cursor:pointer}.choices button.active{border:2px solid currentColor;font-weight:700;box-shadow:inset 0 -3px 0 #0891b2}
 .transfer>button{font:inherit;min-height:44px;padding:.4rem .65rem;cursor:pointer}.transfer{margin-top:1.2rem;padding-top:1rem;border-top:1px solid currentColor}.transfer h4{margin:0 0 .4rem}.plot{margin:.65rem 0}.row{display:flex;justify-content:space-between;align-items:baseline;gap:.35rem .7rem;flex-wrap:wrap;margin:.6rem 0 .25rem}.track{height:1.15rem;border:1px solid currentColor;border-radius:.2rem;overflow:hidden}.bar{height:100%;display:block}.paired{background:#0e7490}.ignored{background:#b45309}.axis{display:flex;justify-content:space-between;font-size:.85rem}.feedback{border-inline-start:3px solid #0891b2;padding:.4rem .65rem}
.track:has(.recruit-target){position:relative}.recruit-target{position:absolute;top:0;bottom:0;border-left:2px solid currentColor}.recruit-axis{position:relative}.recruit-axis [data-testid="recruit-target-label"]{position:absolute;left:75%;transform:translateX(-50%);white-space:nowrap}
</style>
