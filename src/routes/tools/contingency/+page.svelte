<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {language} from '$lib/preferences.js';
  import {contingency,MAX_N} from '$lib/tools/contingency.js';
  import {rCode,csvReport} from '$lib/tools/contingency-report.js';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=3)=>n===null||!Number.isFinite(n)?'—':n!==0&&Math.abs(n)<10**(-d)?n.toExponential(3).replace('.', $language==='fr'?',':'.'):n.toLocaleString($language==='en'?'en-US':'fr-FR',{maximumFractionDigits:d});
  const pFmt=n=>n<1e-300?t('inférieure à 10⁻³⁰⁰','below 10⁻³⁰⁰'):n<.0001?n.toExponential(3).replace('.', $language==='fr'?',':'.'):fmt(n,6);
  const rec=['482','1622','1110','3211'],rare=['1','9','8','2'],zero=['0','10','5','5'];
  let counts=$state([...rec]),preset=$state('recovery');
  let design=$state('independent');
  let method=$state('pearson');
  function load(id,values){counts=[...values];preset=id;design='independent';}
  function compute(values){
    if(values.some(v=>!/^\d+$/.test(v.trim())))return {error:'counts'};
    try{return {data:contingency(values.map(Number))};}catch(e){return {error:e.message};}
  }
  let outcome=$derived(compute(counts)),result=$derived(outcome.data);
  let reproducible=$derived(result&&design==='independent'?rCode(counts.map(Number),method,result.zero):'');
  function download(name,contents,type){const url=URL.createObjectURL(new Blob([contents],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  const ci=(v,d=3)=>v?'['+fmt(v[0],d)+' ; '+fmt(v[1],d)+']':'—';
  let labels=$derived([t('Groupe 1 : événement','Group 1: event'),t('Groupe 1 : sans événement','Group 1: no event'),t('Groupe 2 : événement','Group 2: event'),t('Groupe 2 : sans événement','Group 2: no event')]);
</script>
<svelte:head><title>Stats Explain · {t('Comparer deux proportions','Compare two proportions')}</title></svelte:head>
<p><a href={base+'/tools/?lang='+$language}>{t('Retour aux outils','Back to tools')}</a></p>
<p class="eyebrow">{t('Outil interactif · tableau de contingence','Interactive tool · contingency table')}</p>
<h1>{t('Comparer deux proportions','Compare two proportions')}</h1>
<p class="measure">{t('Deux groupes indépendants, critère binaire. Saisissez les effectifs pour comparer les effets et les tests.','Two independent groups, binary outcome. Enter counts to compare effects and tests.')}</p>
<section class="card inputs">
  <h2>{t('1. Définir les données','1. Define the data')}</h2>
  <table class="counts"><caption>{t('Effectifs observés','Observed counts')}</caption><thead><tr><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('Événement','Event')}</th><th scope="col">{t('Sans événement','No event')}</th></tr></thead><tbody>
  {#each [0,1] as i}<tr><th scope="row">{i+1}</th>{#each [0,1] as j}{@const k=2*i+j}<td><input inputmode="numeric" aria-label={labels[k]} value={counts[k]} oninput={e=>{counts[k]=e.currentTarget.value;if(preset!=='custom')design='unknown';preset='custom';}}/></td>{/each}</tr>{/each}</tbody></table>
  <div class="actions">
    <button class="btn btn-outline" onclick={()=>load('recovery',rec)}>{t('RECOVERY (publié)','RECOVERY (published)')}</button>
    <button class="btn btn-outline" onclick={()=>load('rare',rare)}>{t('Petit effectif (fictif)','Small sample (fictional)')}</button>
    <button class="btn btn-outline" onclick={()=>load('zero',zero)}>{t('Cellule nulle (fictif)','Zero cell (fictional)')}</button>
  </div>
  <p class="muted">{preset==='recovery'?t('RECOVERY : décès à 28 jours, dexaméthasone vs soins usuels. Effectifs agrégés observés, sans reconstruction du suivi.','RECOVERY: 28-day deaths, dexamethasone vs usual care. Observed aggregate counts, no reconstruction of follow-up.'):preset==='custom'?t('Données saisies par l’utilisateur : provenance non vérifiée.','User-entered counts: provenance unverified.'):t('Exemple fictif, uniquement pédagogique.','Fictional example, for teaching only.')}</p>

  <p class="muted">{t('Entiers non négatifs ; total maximal :','Nonnegative integers; maximum total:')} {fmt(MAX_N,0)}. {t('Les lignes et colonnes doivent avoir un total positif. Utilisez uniquement des données publiques ou fictives. Calcul local, sans envoi des effectifs.','Every row and column must have a positive total. Use public or fictional data only. Local calculation, no count upload.')}</p>
  {#if outcome.error}<p role="status" class="feedback">{outcome.error==='counts'?t('Saisissez quatre entiers non négatifs.','Enter four nonnegative integers.'):outcome.error==='limit'?t('Le total dépasse la limite de calcul.','The total exceeds the computation limit.'):t('Une ligne ou une colonne est vide : aucun test calculé.','A row or column is empty: no test calculated.')}</p>{/if}
</section>
{#if result}
  <section class="card" id="diagnostics">
    <h2>{t('2. Vérifier les conditions','2. Check assumptions')}</h2>
    <label>{t('Quel plan a produit ce tableau ?','Which design generated this table?')} <select data-testid="binary-design" bind:value={design}><option value="independent">{t('Deux groupes indépendants, issue binaire','Two independent groups, binary outcome')}</option><option value="paired">{t('Deux mesures appariées','Paired measurements')}</option><option value="casecontrol">{t('Échantillonnage cas-témoins','Case-control sampling')}</option><option value="unknown">{t('Autre plan ou plan incertain','Other or uncertain design')}</option></select></label>
    {#if design!=='independent'}<p class="feedback" role="status">{design==='paired'?t('Ne pas interpréter ces tests : il faut une table de transitions et une analyse appariée.','Do not interpret these tests: a transition table and paired analysis are required.'):design==='casecontrol'?t('Les risques, RR et différences de proportions ne sont pas des risques de population sous ce plan. L’OR exige un échantillonnage approprié.','Risks, RR and proportion differences do not estimate population risks under this design. OR requires appropriate sampling.'):t('Ne pas conclure avant d’avoir établi le plan et l’indépendance.','Do not conclude before establishing design and independence.')}</p>{/if}
    <p>{t('Si les deux mesures proviennent des mêmes sujets, utilisez plutôt le calculateur apparié.','If both measurements come from the same subjects, use the paired calculator instead.')} <a href={base+'/tools/paired-binary/?lang='+$language}>{t('Test de McNemar','McNemar test')}</a>.</p>
    <p>{t('Sous H₀, la proportion est identique dans les deux groupes. Chaque effectif attendu est total ligne × total colonne / N. Le calcul ne vérifie pas l’indépendance des observations : celle-ci dépend du plan d’étude.','Under H₀, the proportions are equal. Each expected count is row total × column total / N. Independence is a study-design assumption; it cannot be checked from the table alone.')}</p>
    {#if design==='independent'}
    <table><caption>{t('Effectifs attendus sous H₀','Expected counts under H₀')}</caption><thead><tr><th scope="col">{t('Groupe','Group')}</th><th scope="col">{t('Événement','Event')}</th><th scope="col">{t('Sans événement','No event')}</th></tr></thead><tbody>{#each [0,1] as i}<tr><th scope="row">{i+1}</th><td>{fmt(result.expected[2*i],2)}</td><td>{fmt(result.expected[2*i+1],2)}</td></tr>{/each}</tbody></table>
    <p class="feedback" data-testid="assumption-note">{result.sparse?t('Au moins un effectif attendu est inférieur à 5 : l’approximation du χ² peut être fragile. Envisagez Fisher selon le protocole.','At least one expected count is below 5: the chi-square approximation may be unreliable. Consider Fisher according to the protocol.'):t('Tous les effectifs attendus sont au moins égaux à 5 : la règle pédagogique usuelle est satisfaite, sous réserve des autres hypothèses.','All expected counts are at least 5: the usual teaching rule is satisfied, subject to the other assumptions.')}</p>
    {/if}
    <p>{t('Pour des mesures appariées, des grappes, des pondérations ou un plan complexe, ces tests ne sont pas adaptés sans autre analyse.','These tests are not appropriate for paired observations, clusters, weights or a complex design without further analysis.')}</p>
  </section>
  {#if design==='independent'}
  <section class="card" id="interpret-results">
    <h2>{t('3. Comparer les tests','3. Compare tests')}</h2>
    <table><caption>{t('Tests bilatéraux, même tableau','Two-sided tests, same table')}</caption><thead><tr><th scope="col">{t('Méthode','Method')}</th><th scope="col">χ²</th><th scope="col">{t('Valeur p','p-value')}</th></tr></thead><tbody>
      <tr><th scope="row">{t('Pearson sans correction','Uncorrected Pearson')}</th><td>{fmt(result.chi2)}</td><td data-testid="pearson-p">{pFmt(result.pearsonP)}</td></tr>
      <tr><th scope="row">{t('Correction de Yates','Yates correction')}</th><td>{fmt(result.yates)}</td><td data-testid="yates-p">{pFmt(result.yatesP)}</td></tr>
      <tr><th scope="row">{t('Fisher exact','Fisher exact')}</th><td>—</td><td data-testid="fisher-p">{pFmt(result.fisherP)}</td></tr>
    </tbody></table>
    <p>{t('Pearson et Yates utilisent une approximation du χ² à un degré de liberté. Fisher conditionne sur les marges et somme les probabilités des tableaux au moins aussi improbables que celui observé. Le résultat bilatéral peut différer d’autres conventions.','Pearson and Yates use a chi-square approximation with one degree of freedom. Fisher conditions on the margins and sums probabilities of tables no more probable than the observed table. Other two-sided conventions may differ.')}</p>
    <p>{t('Ne choisissez pas le test qui donne la plus petite valeur p. Définissez la méthode selon le plan, les hypothèses et le protocole ; une valeur p ne mesure ni la taille d’effet ni sa pertinence.','Do not choose the test giving the smallest p-value. Specify the method based on design, assumptions and protocol; a p-value does not measure effect size or its relevance.')}</p>
    <h2>{t('4. Examiner les effets','4. Examine effects')}</h2>
    <p>{t('Proportions observées et contrastes groupe 1 vs groupe 2. Interprétation en termes de risques uniquement si le plan d’étude le permet ; pas de risque relatif direct dans une étude cas-témoins.','Observed proportions and group 1 vs group 2 contrasts. Interpret these as risks only when the design supports it; no direct risk ratio in a case-control study.')}</p>
    {#each [result.risk1,result.risk2] as value,i}<div class="bar-label">{t('Groupe','Group')} {i+1} : {fmt(value*100,2)} %</div><div class="bar" aria-hidden="true"><span style:width={100*value+'%'}></span></div>{/each}
    <table><caption>{t('Estimations brutes et IC à 95 % approximatifs','Crude estimates and approximate 95% CIs')}</caption><thead><tr><th scope="col">{t('Mesure','Measure')}</th><th scope="col">{t('Estimation','Estimate')}</th><th scope="col">{t('IC 95 %','95% CI')}</th></tr></thead><tbody>
      <tr><th scope="row">{t('Différence (points de %)','Difference (percentage points)')}</th><td>{fmt(result.rd*100,2)}</td><td>{ci(result.rdCI?.map(x=>100*x),2)}</td></tr>
      <tr><th scope="row">{t('Rapport de proportions (RR)','Proportion ratio (RR)')}</th><td data-testid="rr-estimate">{fmt(result.rr)}</td><td>{ci(result.rrCI)}</td></tr>
      <tr><th scope="row">{t('Rapport des cotes (OR)','Odds ratio (OR)')}</th><td data-testid="or-estimate">{fmt(result.or)}</td><td>{ci(result.orCI)}</td></tr>
    </tbody></table>
    {#if result.zero}<p class="feedback">{t('Au moins une cellule est nulle : les IC de Wald et log-Wald sont masqués. Un rapport dont le dénominateur est nul est noté « — » (non fini ou indéfini), sans correction automatique de 0,5.','At least one cell is zero: Wald and log-Wald CIs are suppressed. A ratio with zero denominator is shown as “—” (nonfinite or undefined); no automatic 0.5 correction.')}</p>{/if}
    <p>{t('IC de Wald pour la différence et log-Wald pour les rapports. Ces approximations peuvent être mauvaises avec petits effectifs ou proportions extrêmes ; utiliser une méthode adaptée avant une analyse réelle. Les bornes de Wald ne sont pas tronquées. Les très petits nombres non nuls sont affichés en notation scientifique ; zéro est un résultat distinct.','Wald CI for the difference and log-Wald CIs for ratios. These approximations can be poor for small samples or extreme proportions; use a suitable method before a real analysis. Wald limits are not clipped. Very small nonzero values are displayed in scientific notation; zero is a distinct result.')}</p>
  </section>
  {/if}
{/if}
<section class="card">
  <h2>{t('5. Reproduire et approfondir','5. Reproduce and learn more')}</h2>
  {#if result && design==='independent'}
    <label>{t('Méthode définie pour le rapport','Method specified for report')} <select data-testid="report-method" bind:value={method}><option value="pearson">Pearson</option><option value="fisher">Fisher</option></select></label>
    <p>{t('Valeur p de la méthode retenue','p-value for selected method')} : {pFmt(method==='pearson'?result.pearsonP:result.fisherP)}. {t('Ce choix doit être motivé par le protocole, pas par la valeur p.','This choice should follow the protocol, not the p-value.')}</p>
    <div class="actions"><button class="btn btn-outline" onclick={()=>download('stats-2x2.R',reproducible,'text/plain;charset=utf-8')}>{t('Télécharger le code R','Download R code')}</button><button class="btn btn-outline" onclick={()=>download('stats-2x2.csv',csvReport(counts.map(Number),result,method),'text/csv;charset=utf-8')}>{t('Exporter les résultats CSV','Export CSV results')}</button></div>
    <details><summary>{t('Code R reproductible (copier le code)','Reproducible R code (copy code)')}</summary><pre tabindex="0"><code>{reproducible}</code></pre></details>
    <p class="muted">{t('Le script R reproduit les calculs bruts, pas le modèle ajusté de RECOVERY. Le CSV contient les effectifs, estimations et IC disponibles. Si une valeur p est trop petite pour être représentée, sa cellule reste vide avec un indicateur de sous-dépassement numérique et une borne supérieure ; le logarithme de p de Fisher est aussi conservé. Aucun fichier individuel n’est envoyé.','The R script reproduces crude calculations, not the adjusted RECOVERY model. CSV includes counts, estimates and available CIs. If a p-value is too small to represent, its cell is empty with an underflow flag and an upper bound; Fisher’s log p-value is also retained. No individual file is uploaded.')}</p>
  {/if}
  <p>{t('Contrôlez les options : les résultats de BiostaTGV, AnaStats ou R peuvent dépendre de la correction et de la définition bilatérale. Le moteur a été comparé aux fonctions SciPy sur des tableaux de référence, pas directement aux calculateurs externes.','Match the options: results from BiostaTGV, AnaStats or R can depend on correction and the two-sided definition. The engine was compared with SciPy functions on reference tables, not directly with external calculators.')}</p>
  <p><a href="https://biostatgv.sentiweb.fr/?module=tests%2Fchideux" hreflang="fr">BiostaTGV (FR)</a> · <a href="https://www.anastats.fr/telechargements/" hreflang="fr">AnaStats (FR)</a> · <a href={base+'/learn/?lang='+$language+'#tests'}>{t('Cours : choix du test','Lesson: test selection')}</a> · <a href={base+'/game/?lang='+$language+'#recovery-study'}>{t('Parcours RECOVERY','RECOVERY journey')}</a></p>
  <p><a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">RECOVERY Collaborative Group, NEJM 2021</a></p>
</section>
<style>
  .card{max-width:950px;margin:var(--space-5) 0}
  .actions{display:flex;flex-wrap:wrap;gap:var(--space-2)}
  table{width:100%;border-collapse:collapse;font-size:var(--text-sm);table-layout:fixed;margin:var(--space-4) 0}
  caption{text-align:left;font-weight:600;margin-bottom:var(--space-2)}
  th,td{padding:var(--space-2);border-bottom:1px solid var(--border-strong);text-align:left;overflow-wrap:anywhere}
  input{width:100%;min-width:0;min-height:44px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:var(--radius);padding:.5rem;font:inherit;font-variant-numeric:tabular-nums}
  .feedback{background:var(--bg-secondary);border-left:3px solid var(--accent-pk);padding:var(--space-3);border-radius:var(--radius)}
  .bar{height:20px;background:var(--bg-secondary);border:1px solid var(--border-strong);border-radius:var(--radius);overflow:hidden;margin-bottom:var(--space-3)}.bar span{display:block;height:100%;background:var(--accent-pk)}
  .bar-label{font-size:var(--text-sm);font-weight:600}
  @media(max-width:480px){th,td{padding:5px;font-size:.82rem}}
select{font:inherit;min-height:44px;max-width:100%;background:var(--bg-primary);color:var(--text-primary)}pre{overflow:auto;max-width:100%}summary{cursor:pointer;min-height:44px}</style>
