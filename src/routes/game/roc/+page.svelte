<script>
  // @ts-nocheck
  import {base} from '$app/paths';
  import {language} from '$lib/preferences.js';
  import data from '$lib/game/wisconsin-roc.json';
  import {roc,predictive,atThreshold} from '$lib/game/roc.js';
  import {onMount} from 'svelte';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(v,d=1)=>v===null?'—':v.toLocaleString($language==='en'?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const pct=v=>v===null?'—':fmt(100*v)+' %';
  const result=roc(data.bins), initial=result.points.indexOf(atThreshold(result,15));
  let index=$state(initial), prevalence=$state(10), step=$state(0), guess=$state(''), answer=$state(''), done=$state([]), checked=$state(false), hint=$state(false),ready=$state(false);
  let p=$derived(result.points[index]),q=$derived(predictive(p,prevalence/100));
  const best=result.points.filter(p=>p.se>=.90).reduce((a,b)=>b.sp>a.sp||b.sp===a.sp&&b.se>a.se?b:a);
  let correct=$derived(step===0?answer==='reference':step===1?String(guess).trim()!==''&&Math.abs(Number(String(guess).replace(',','.'))-100*p.se)<.15:step===2?p.se>=.9&&Math.abs(p.sp-best.sp)<1e-12:answer==='conditional');
  function setCutoff(v){if(v==='all')index=0;else {const i=Number(v);if(Number.isInteger(i)&&i>=0&&i<result.points.length)index=i;}checked=false;guess='';}
  function move(i){step=i;answer='';guess='';checked=false;hint=false;}
  function verify(){checked=true;if(correct&&!done.includes(step))done=[...done,step];}
  function reset(){index=initial;prevalence=10;done=[];move(0);}
  const x=v=>52+v*290,y=v=>312-v*290;
  const curve=result.points.map((p,i)=>(i?'L':'M')+x(p.fpr)+' '+y(p.se)).join(' ');
  onMount(()=>{try{const d=JSON.parse(localStorage.getItem('stats-roc-v1')||'null');if(d){if(Number.isInteger(d.index)&&d.index>=0&&d.index<result.points.length)index=d.index;if(Number.isInteger(d.prevalence)&&d.prevalence>=1&&d.prevalence<=99)prevalence=d.prevalence;if(Number.isInteger(d.step)&&d.step>=0&&d.step<4)step=d.step;done=Array.isArray(d.done)?[...new Set(d.done.filter(v=>Number.isInteger(v)&&v>=0&&v<4))]:[];}}catch{}ready=true;});
  $effect(()=>{const snapshot={index,prevalence,step,done};if(ready)try{localStorage.setItem('stats-roc-v1',JSON.stringify(snapshot))}catch{}});
</script>
<svelte:head><title>Stats Game · {t('Test diagnostique et ROC','Diagnostic test and ROC')}</title></svelte:head>
<p><a href={base+'/game/?lang='+$language}>{t('Retour aux parcours','Back to journeys')}</a></p>
<h1>{t('Évaluer un test diagnostique','Evaluate a diagnostic test')}</h1>
<p>{t('Mission : évaluer le pouvoir discriminant du rayon nucléaire moyen mesuré sur des cytoponctions mammaires. La cohorte Wisconsin contient 569 observations : 212 malignes et 357 bénignes.','Mission: assess discrimination using mean nuclear radius measured in breast fine-needle aspirates. The Wisconsin cohort contains 569 observations: 212 malignant and 357 benign.')}</p>
<p><a href={data.articleUrl}>Wolberg et al., Arch Surg 1995;130:511–516</a> · <a href={data.datasetUrl}>{t('Données UCI · CC BY 4.0','UCI data · CC BY 4.0')}</a></p>
<p>{t('Analyse secondaire univariée et descriptive de la cohorte de développement publiée, non reproduction du classifieur multivarié original. Aucune validation indépendante de ce seuil. Les données utilisées sont des comptes par valeur du rayon, sans autres caractéristiques individuelles.','Secondary descriptive univariate analysis of the published development cohort, not a reproduction of the original multivariable classifier. No independent validation of this cutoff. Data are counts by radius value, without other individual characteristics.')}</p>
<section class="card">
  <div class="actions"><strong>{t('Missions validées','Completed missions')} : {done.length}/4</strong><progress max="4" value={done.length} aria-label={t('Progression','Progress')}></progress><button class="btn btn-outline" onclick={reset}>{t('Recommencer','Reset')}</button></div>
  <div class="actions">{#each [t('Protocole','Design'),t('Calculer','Calculate'),t('Choisir un seuil','Choose cutoff'),t('Interpréter','Interpret')] as name,i}<button class="btn btn-outline" aria-current={step===i?'step':undefined} onclick={()=>move(i)}>{i+1}. {name}</button>{/each}</div>
  {#if step===0}
    <h2>{t('Définir le critère de référence','Define the reference outcome')}</h2>
    <p>{t('Quel critère sert de référence pour calculer sensibilité et spécificité ?','Which outcome is used as the reference for sensitivity and specificity?')}</p>
    <fieldset><legend>{t('Votre choix','Your choice')}</legend>
      <label><input type="radio" name="mission" value="radius" bind:group={answer} onchange={()=>checked=false}/> {t('Le rayon nucléaire lui-même','Nuclear radius itself')}</label>
      <label><input type="radio" name="mission" value="reference" bind:group={answer} onchange={()=>checked=false}/> {t('Le diagnostic malin/bénin fourni dans le jeu de données','The malignant/benign diagnosis supplied in the dataset')}</label>
    </fieldset>
  {:else if step===1}
    <h2>{t('Calculer la sensibilité','Calculate sensitivity')}</h2>
    <p>{t('Utilisez la matrice de confusion ci-dessous au seuil sélectionné. Quel pourcentage des observations malignes est classé positif ?','Use the confusion matrix below at the selected cutoff. What percentage of malignant observations is classified positive?')}</p>
    <label>{t('Sensibilité (%)','Sensitivity (%)')} <input inputmode="decimal" bind:value={guess} oninput={()=>checked=false}/></label>
  {:else if step===2}
    <h2>{t('Choisir un seuil sous contrainte','Choose a cutoff under a constraint')}</h2>
    <p>{t('Contrainte pédagogique fixée avant l’exercice : sensibilité ≥ 90 %. Déplacez le seuil pour maximiser la spécificité parmi les points admissibles. Plusieurs points peuvent avoir une spécificité identique. Ce seuil est sélectionné et évalué sur la même cohorte.','Teaching constraint fixed before the exercise: sensitivity ≥ 90%. Move the cutoff to maximize specificity among eligible points. Multiple points may have identical specificity. This cutoff is selected and evaluated on the same cohort.')}</p>
  {:else}
    <h2>{t('Interpréter les valeurs prédictives','Interpret predictive values')}</h2>
    <p>{t('Diminuez la prévalence dans l’explorateur sans changer le seuil. Que se passe-t-il ?','Lower the prevalence in the explorer without changing the cutoff. What happens?')}</p>
    <fieldset><legend>{t('Votre choix','Your choice')}</legend>
      <label><input type="radio" name="mission" value="auc" bind:group={answer} onchange={()=>checked=false}/> {t('L’AUC baisse nécessairement avec la prévalence','AUC necessarily decreases with prevalence')}</label>
      <label><input type="radio" name="mission" value="conditional" bind:group={answer} onchange={()=>checked=false}/> {t('À sensibilité/spécificité fixes, la VPP tend à baisser ; les performances doivent être validées dans la population cible','At fixed sensitivity/specificity, PPV tends to decrease; performance needs validation in the target population')}</label>
    </fieldset>
  {/if}
  <div class="actions"><button class="btn btn-outline" onclick={()=>hint=!hint}>{t('Indice facultatif','Optional hint')}</button><button class="btn btn-primary" onclick={verify}>{t('Vérifier','Check')}</button></div>
  {#if hint}<p>{[t('Le diagnostic est distinct du score.','The diagnosis is distinct from the score.'),t('Sensibilité = VP / (VP + FN).','Sensitivity = TP / (TP + FN).'),t('Comparez la spécificité parmi les points avec au moins 90 % de sensibilité.','Compare specificity among points with at least 90% sensitivity.'),t('Utilisez le théorème de Bayes.','Use Bayes’ theorem.')][step]}</p>{/if}
  {#if checked}<p class="feedback" role="status">{correct?t('Exact.','Correct.'):t('À revoir : utilisez les effectifs et les contraintes de la mission.','Review the counts and the mission constraints.')} {#if correct&&step===2}{t('Spécificité maximale admissible','Maximum eligible specificity')}: {pct(best.sp)}.{/if}</p>{/if}
</section>
<section class="card" id="interpret-results">
  <h2>{t('Construire et lire la ROC','Construct and read the ROC')}</h2>
  <label>{t('Seuil (positif si rayon ≥ seuil)','Cutoff (positive if radius ≥ cutoff)')}: {p.threshold===null?t('aucun positif','none positive'):fmt(p.threshold,2)}<input aria-label={t('Seuil ROC','ROC cutoff')} type="range" min="0" max={result.points.length-1} bind:value={index} oninput={()=>{checked=false;guess='';}}/></label>
  <label>{t('Choisir précisément un seuil observé','Select an exact observed cutoff')} <select aria-label={t('Seuil exact','Exact cutoff')} value={index} onchange={e=>setCutoff(e.currentTarget.value)}>{#each result.points as pt,i}<option value={i}>{pt.threshold===null?t('Aucun positif','None positive'):fmt(pt.threshold,2)}</option>{/each}</select></label>
  <p>{t('Le premier point ne classe personne positif ; le dernier classe tout le monde positif. Les pas correspondent aux valeurs observées, pas à une interpolation des patients.','The first point classifies nobody positive; the last classifies everyone positive. Steps follow observed values, not interpolated patients.')}</p>
  <div class="visual"><svg viewBox="0 0 370 360" role="img" aria-label={t('Courbe ROC empirique, axe faux positifs et vrais positifs','Empirical ROC, false positive and true positive axes')}>
    {#each [0,.25,.5,.75,1] as v}<line x1={x(0)} x2={x(1)} y1={y(v)} y2={y(v)} stroke="var(--border-subtle)"/><text x="45" y={y(v)+4} text-anchor="end">{fmt(v,2)}</text><text x={x(v)} y="332" text-anchor="middle">{fmt(v,2)}</text>{/each}
    <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="var(--text-secondary)" stroke-dasharray="4 4"/>
    <path d={curve} fill="none" stroke="var(--accent-pk)" stroke-width="2.5"/><circle cx={x(p.fpr)} cy={y(p.se)} r="5" fill="var(--accent-pd)" stroke="var(--text-primary)"/>
    <text x="197" y="350" text-anchor="middle">1 − {t('Spécificité','Specificity')}</text><text x="13" y="167" transform="rotate(-90 13 167)" text-anchor="middle">{t('Sensibilité','Sensitivity')}</text>
  </svg>
  <div><h3>AUC = {fmt(result.auc,3)}</h3><p>{t('Probabilité qu’une observation maligne ait un score supérieur à une bénigne, en comptant la moitié des ex æquo.','Probability a malignant observation ranks above a benign one, counting half of ties.')}</p><table><caption>{t('Matrice de confusion observée','Observed confusion matrix')}</caption><thead><tr><th></th><th>{t('Malin','Malignant')}</th><th>{t('Bénin','Benign')}</th></tr></thead><tbody><tr><th>{t('Test +','Test +')}</th><td>{p.tp}</td><td>{p.fp}</td></tr><tr><th>{t('Test −','Test −')}</th><td>{p.fn}</td><td>{p.tn}</td></tr></tbody></table><p>{t('Sensibilité','Sensitivity')}: <strong>{pct(p.se)}</strong> · {t('Spécificité','Specificity')}: <strong>{pct(p.sp)}</strong></p></div></div>
  <h3>{t('Transporter les valeurs prédictives','Transport predictive values')}</h3>
  <label>{t('Prévalence hypothétique','Hypothetical prevalence')}: {prevalence}% <input aria-label={t('Prévalence','Prevalence')} type="range" min="1" max="99" bind:value={prevalence}/></label>
  <div class="summary"><p>{t('VPP','PPV')} = <strong>{pct(q.ppv)}</strong></p><p>{t('VPN','NPV')} = <strong>{pct(q.npv)}</strong></p></div>
  <p>{t('Les valeurs prédictives sont calculées sous l’hypothèse que sensibilité et spécificité se transportent sans changement. Un tiret indique une valeur non définie (aucun positif ou aucun négatif). La prévalence observée de 212/569 dans cette cohorte ne représente pas un dépistage en population générale.','Predictive values assume unchanged transportability of sensitivity and specificity. A dash means undefined (no positives or no negatives). The observed prevalence of 212/569 in this cohort does not represent general population screening.')}</p>
  <p>{t('Le seuil est exploratoire ; une étude externe, les coûts des erreurs, la calibration éventuelle et le contexte d’utilisation doivent guider une décision réelle. Aucune recommandation diagnostique.','The cutoff is exploratory; external validation, error costs, calibration where appropriate and context of use must inform real decisions. No diagnostic recommendation.')}</p>
  <p><a href={base+'/learn/?lang='+$language+'#diagnostic'}>{t('Revoir les méthodes diagnostiques','Review diagnostic methods')}</a></p>
</section>
<style>
.card{max-width:950px;margin:1.2rem 0;scroll-margin:1rem}.actions{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin:.8rem 0}.actions button[aria-current]{border:2px solid var(--accent-pk)}progress{accent-color:var(--accent-pk)}label{display:block;margin:.7rem 0}fieldset{border:1px solid var(--border-strong);padding:.8rem;border-radius:var(--radius)}input,select{font:inherit;max-width:100%;accent-color:var(--accent-pk)}select{background:var(--bg-primary);color:var(--text-primary);padding:.5rem;border:1px solid var(--border-strong);min-height:44px}input:not([type=radio],[type=range]){background:var(--bg-primary);color:var(--text-primary);padding:.5rem;border:1px solid var(--border-strong)}input[type=radio]{width:20px;height:20px;vertical-align:middle}.visual{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:1rem;align-items:center}svg{width:100%;height:auto;max-width:450px;font-size:12px}svg text{fill:var(--text-primary)}table{width:100%;border-collapse:collapse;font-size:.95rem}th,td{border:1px solid var(--border-strong);padding:.45rem;text-align:center}.summary,.feedback{background:var(--bg-secondary);padding:.8rem;border-radius:var(--radius)}.summary{display:flex;flex-wrap:wrap;gap:1rem}.summary strong{font-size:1.4rem}
</style>
