<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {language} from '$lib/preferences.js';
  import {pairedBinary} from '$lib/tools/paired-binary.js';
  import {pairedRCode} from '$lib/tools/reproduction.js';
  import {MAX_N} from '$lib/tools/contingency.js';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=3)=>n===null||!Number.isFinite(n)?'—':n!==0&&Math.abs(n)<10**(-d)?n.toExponential(3).replace('.', $language==='fr'?',':'.'):n.toLocaleString($language==='en'?'en-US':'fr-FR',{maximumFractionDigits:d});
  const pFmt=n=>n===null?'—':n<1e-300?t('inférieure à 10⁻³⁰⁰','below 10⁻³⁰⁰'):n<.0001?n.toExponential(3).replace('.', $language==='fr'?',':'.'):fmt(n,6);
  const initial=['40','25','10','25'],small=['40','4','0','56'],equal=['8','1','1','10'],none=['50','0','0','50'];
  let counts=$state([...initial]),custom=$state(false);
  function load(v){counts=[...v];custom=false;}
  function compute(values){
    if(values.some(v=>!/^\d+$/.test(v.trim())))return {error:'counts'};
    try{return {data:pairedBinary(values.map(Number))};}catch(e){return {error:e.message};}
  }
  let outcome=$derived(compute(counts)),result=$derived(outcome.data);
  const labels=[['Avant négatif, après négatif','Before negative, after negative'],['Avant négatif, après positif','Before negative, after positive'],['Avant positif, après négatif','Before positive, after negative'],['Avant positif, après positif','Before positive, after positive']];
</script>
<svelte:head><title>Stats Explain · {t('Proportions appariées','Paired proportions')}</title></svelte:head>
<p><a href={base+'/tools/?lang='+$language}>{t('Retour aux outils','Back to tools')}</a></p>
<p class="eyebrow">{t('Outil interactif · données appariées','Interactive tool · paired data')}</p>
<h1>{t('Comparer deux proportions appariées','Compare paired proportions')}</h1>
<p class="measure">{t('Deux mesures chez les mêmes sujets. Saisissez les transitions avant/après pour comparer les changements.','Two measurements in the same subjects. Enter before/after transitions to compare changes.')}</p>
<section class="card">
  <h2>{t('1. Définir les paires','1. Define pairs')}</h2>
  <table><caption>{t('Nombre de sujets dans chaque transition','Number of subjects in each transition')}</caption>
  <thead><tr><th scope="col">{t('Avant / Après','Before / After')}</th><th scope="col">{t('Négatif','Negative')}</th><th scope="col">{t('Positif','Positive')}</th></tr></thead>
  <tbody>{#each [0,1] as i}<tr><th scope="row">{i===0?t('Négatif','Negative'):t('Positif','Positive')}</th>{#each [0,1] as j}{@const k=2*i+j}<td class:discordant={i!==j}><input inputmode="numeric" aria-label={labels[k][$language==='en'?1:0]} value={counts[k]} oninput={e=>{counts[k]=e.currentTarget.value;custom=true;}}/></td>{/each}</tr>{/each}</tbody></table>
  <div class="actions">
    <button class="btn btn-outline" onclick={()=>load(initial)}>{t('Exemple initial','Initial example')}</button>
    <button class="btn btn-outline" onclick={()=>load(small)}>{t('Peu de discordances','Few discordances')}</button>
    <button class="btn btn-outline" onclick={()=>load(equal)}>{t('Changements symétriques','Symmetric changes')}</button>
    <button class="btn btn-outline" onclick={()=>load(none)}>{t('Aucun changement','No change')}</button>
  </div>
  <p class="muted">{custom?t('Effectifs saisis par l’utilisateur, provenance non vérifiée.','User-entered counts, provenance unverified.'):t('Exemple fictif, uniquement pédagogique. Le statut positif n’implique pas un bénéfice clinique.','Fictional teaching example. Positive status does not imply clinical benefit.')}</p>

  <p class="muted">{t('Quatre effectifs entiers non négatifs ; total de 1 à','Four nonnegative integer counts; total from 1 to')} {fmt(MAX_N,0)}. {t('Utiliser uniquement des données publiques ou fictives. Calcul local, sans stockage des saisies.','Use public or fictional data only. Local computation, no storage of entered counts.')}</p>
  {#if outcome.error}<p role="status" class="feedback">{outcome.error==='limit'?t('Le total dépasse la limite de calcul.','The total exceeds the computation limit.'):outcome.error==='empty'?t('Au moins une paire est nécessaire.','At least one pair is required.'):t('Saisissez quatre entiers non négatifs.','Enter four nonnegative integers.')}</p>{/if}
</section>
{#if result}
<section class="card" id="diagnostics">
  <h2>{t('2. Repérer les paires discordantes','2. Identify discordant pairs')}</h2>
  <div class="metrics">
    <div><p>{t('Négatif → positif (b)','Negative → positive (b)')}</p><strong>{fmt(result.b,0)}</strong></div>
    <div><p>{t('Positif → négatif (c)','Positive → negative (c)')}</p><strong>{fmt(result.c,0)}</strong></div>
    <div><p>{t('Paires discordantes (b + c)','Discordant pairs (b + c)')}</p><strong data-testid="discordant-count">{fmt(result.m,0)}</strong></div>
  </div>
  {#if result.m}<div class="bar" aria-hidden="true"><span style:width={100*result.b/result.m+'%'}></span></div><p>{t('Parmi les discordances, part négatif → positif','Among discordances, negative → positive share')}: {fmt(100*result.b/result.m,1)} %.</p>{/if}
  <p>{t('Sous H₀, les deux directions de changement ont la même probabilité. Conditionnellement au nombre de discordances m, b suit une loi binomiale B(m, 0,5). Les paires concordantes n’interviennent pas dans le test.','Under H₀, the two change directions have equal probability. Conditional on the number of discordances m, b follows a binomial B(m, 0.5). Concordant pairs do not enter the test.')}</p>
  <p class="feedback" data-testid="discordant-note">{result.m===0?t('Aucune paire discordante : p exacte = 1 par convention ; les statistiques asymptotiques ne sont pas définies. Cela ne démontre pas l’équivalence.','No discordant pairs: exact p = 1 by convention; asymptotic statistics are undefined. This does not establish equivalence.'):result.m<25?t('Peu de paires discordantes : privilégier ici le test binomial exact ; l’approximation asymptotique peut être fragile. Le seuil de 25 est un repère pédagogique, pas une règle universelle.','Few discordant pairs: prefer the exact binomial test here; the asymptotic approximation may be unreliable. The threshold of 25 is a teaching guide, not a universal rule.'):t('L’approximation asymptotique devient généralement meilleure avec davantage de discordances. Vérifier la structure d’appariement et l’indépendance entre les paires.','The asymptotic approximation generally improves with more discordances. Check the pairing structure and independence between pairs.')}</p>
</section>
<section class="card" id="interpret-results">
  <h2>{t('3. Comparer les tests de McNemar','3. Compare McNemar tests')}</h2>
  <table><caption>{t('Tests bilatéraux','Two-sided tests')}</caption><thead><tr><th scope="col">{t('Méthode','Method')}</th><th scope="col">χ²</th><th scope="col">{t('Valeur p','p-value')}</th></tr></thead><tbody>
    <tr><th scope="row">{t('Binomial exact','Exact binomial')}</th><td>—</td><td data-testid="exact-p">{pFmt(result.exactP)}</td></tr>
    <tr><th scope="row">{t('Sans correction','Uncorrected')}</th><td>{fmt(result.chi2)}</td><td data-testid="asymptotic-p">{pFmt(result.asymptoticP)}</td></tr>
    <tr><th scope="row">{t('Correction (statsmodels)','Correction (statsmodels)')}</th><td>{fmt(result.corrected)}</td><td>{pFmt(result.correctedP)}</td></tr>
  </tbody></table>
  <p>{t('Sans correction : χ² = (b − c)² / m. Correction de statsmodels : χ² = (|b − c| − 1)² / m. R applique la même correction si b ≠ c, mais ne la fait pas si b = c. Lorsque b = c et m > 0, statsmodels peut produire une statistique non nulle : c’est un artefact de l’approximation, pas une asymétrie.','Uncorrected: χ² = (b − c)² / m. statsmodels correction: χ² = (|b − c| − 1)² / m. R applies the same correction if b ≠ c, but skips it if b = c. When b = c and m > 0, statsmodels can produce a nonzero statistic: an approximation artifact, not asymmetry.')}</p>
  <p>{t('Le test exact est le double de la probabilité de la queue binomiale inférieure, plafonné à 1. Choisir la méthode avant d’examiner les valeurs p.','The exact test doubles the lower binomial tail probability, capped at 1. Choose the method before examining p-values.')}</p>
  <h2>{t('4. Interpréter le changement','4. Interpret the change')}</h2>
  {#each [result.before,result.after] as p,i}<p class="bar-label">{i===0?t('Avant','Before'):t('Après','After')}: {fmt(100*p,2)} %</p><div class="bar" aria-hidden="true"><span style:width={100*p+'%'}></span></div>{/each}
  <p>{t('Différence après − avant','After − before difference')}: <strong data-testid="paired-difference">{fmt(100*result.difference,2)} {t('points de %','percentage points')}</strong>.</p>
  <p>{t('IC 95 % apparié de Wald (approximatif)','Approximate paired Wald 95% CI')}: {result.ci?'['+fmt(100*result.ci[0],2)+' ; '+fmt(100*result.ci[1],2)+']':'—'} {t('points de %','percentage points')}.</p>
  <p>{t('La différence est (b − c) / N. L’IC utilise la variance des différences individuelles et non celle de deux proportions indépendantes. Il est masqué si une direction de changement est absente ; cette approximation n’est pas un IC associé au test exact. Les bornes ne sont pas tronquées. Les petits effets non nuls sont affichés en notation scientifique.','The difference is (b − c) / N. The CI uses the variance of individual differences, not that of two independent proportions. It is suppressed if either change direction is absent; this approximation is not a CI matched to the exact test. Limits are not clipped. Small nonzero effects are displayed in scientific notation.')}</p>
  <p>{t('Même en présence d’une différence statistique, un avant/après sans groupe témoin ne suffit pas à démontrer un effet causal. Une valeur p élevée ne prouve ni équivalence ni accord des mesures.','Even with a statistical difference, a before/after study without a control group does not establish causality. A high p-value proves neither equivalence nor agreement between measurements.')}</p>
</section>
{/if}
<section class="card"><h2>{t('5. Reproduire et choisir la méthode','5. Reproduce and choose a method')}</h2>
  <p>{t('Pour des groupes indépendants, utiliser l’autre calculateur. McNemar ne s’applique pas à plus de deux mesures, aux données manquantes non traitées ou aux paires corrélées entre elles.','For independent groups, use the other calculator. McNemar is not suitable for more than two measurements, untreated missing data, or correlated pairs.')}</p>
  {#if result}<p>{t('Le script reproduit le contraste, les tests disponibles et l’IC selon les conventions affichées. Les résultats indéfinis restent indéfinis.','The script reproduces the contrast, available tests and CI using the displayed conventions. Undefined results remain undefined.')}</p><details><summary>{t('Code R reproductible','Reproducible R code')}</summary><pre data-testid="paired-r-code"><code>{pairedRCode(counts.map(Number))}</code></pre></details>{/if}
  <p><a href={base+'/tools/contingency/?lang='+$language}>{t('Proportions indépendantes','Independent proportions')}</a> · <a href={base+'/learn/?lang='+$language+'#tests'}>{t('Cours : choix du test','Lesson: test selection')}</a> · <a href="https://biostatgv.sentiweb.fr/?module=tests" hreflang="fr">BiostaTGV (FR)</a> · <a href="https://www.anastats.fr/telechargements/" hreflang="fr">AnaStats (FR)</a></p>
  <p><a href="https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.mcnemar.html">statsmodels · McNemar</a> · <a href="https://stat.ethz.ch/R-manual/R-patched/RHOME/library/stats/html/mcnemar.test.html">R · mcnemar.test</a></p>
  <p class="muted">{t('Calculs comparés à statsmodels et SciPy sur des cas de référence ; les services externes n’ont pas été exécutés. Outil pédagogique, pas de validation clinique.','Calculations cross-checked against statsmodels and SciPy on reference cases; external services were not executed. Educational tool, not clinically validated.')}</p>
</section>
<style>
  .card{max-width:950px;margin:var(--space-5) 0}
  .actions{display:flex;flex-wrap:wrap;gap:var(--space-2)}
  table{width:100%;border-collapse:collapse;font-size:var(--text-sm);table-layout:fixed;margin:var(--space-4) 0}
  caption{text-align:left;font-weight:600;margin-bottom:var(--space-2)}
  th,td{padding:var(--space-2);border-bottom:1px solid var(--border-strong);text-align:left;overflow-wrap:anywhere}
  input{width:100%;min-width:0;min-height:44px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:var(--radius);padding:.5rem;font:inherit;font-variant-numeric:tabular-nums}
  .discordant{background:var(--bg-secondary)}
  .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-3)}.metrics div{background:var(--bg-secondary);padding:var(--space-3);border-radius:var(--radius)}.metrics p{margin:0}.metrics strong{font-size:var(--text-xl)}
  .feedback{background:var(--bg-secondary);border-left:3px solid var(--accent-pk);padding:var(--space-3);border-radius:var(--radius)}
  .bar{height:20px;background:var(--bg-secondary);border:1px solid var(--border-strong);border-radius:var(--radius);overflow:hidden;margin-bottom:var(--space-3)}.bar span{display:block;height:100%;background:var(--accent-pk)}
  .bar-label{font-size:var(--text-sm);font-weight:600}
  summary{cursor:pointer;min-height:44px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--bg-secondary);padding:var(--space-3);border-radius:var(--radius)}pre code{padding:0}
  @media(max-width:480px){th,td{padding:5px;font-size:.82rem}}
</style>
