<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {language} from '$lib/preferences.js';
  import {parseValues,compareMeans,histogram,MAX_SAMPLE} from '$lib/tools/means.js';
  import {meansRCode} from '$lib/tools/reproduction.js';
  const t=(fr,en)=>$language==='en'?en:fr;
  const fmt=(n,d=3)=>n===null?'—':!Number.isFinite(n)?'—':n!==0&&Math.abs(n)<10**(-d)?n.toExponential(3).replace('.', $language==='fr'?',':'.'):n.toLocaleString($language==='en'?'en-US':'fr-FR',{maximumFractionDigits:d});
  const pFmt=n=>n===null?'—':n===0?t('inférieure à 10⁻³⁰⁰','below 10⁻³⁰⁰'):fmt(n,6);
  const examples={balanced:[[10,12,11,13,14,9],[13,16,15,12,17,14],false],unequal:[[9,10,11,10,9,11,10,10],[3,7,10,13,19],false],paired:[[20,21,19,23,22,18],[21,23,19,25,25,19],true],constant:[[3,3,3],[5,5,5],false]};
  let first=$state(examples.balanced[0].join('\n')),second=$state(examples.balanced[1].join('\n')),paired=$state(false),custom=$state(false);
  function load(id){const [a,b,p]=examples[id];first=a.join('\n');second=b.join('\n');paired=p;custom=false;}
  function compute(a,b,p){try{const x=parseValues(a),y=parseValues(b),data=compareMeans(x,y,p);return {data,plot:histogram(p?[data.difference]:[x,y]),x,y};}catch(e){return {error:e.message};}}
  let outcome=$derived(compute(first,second,paired)),result=$derived(outcome.data),plot=$derived(outcome.plot);
  let ymax=$derived(plot?Math.max(...plot.counts.flat(),.01):1);
  const method=n=>n==='welch'?t('Welch (variances inégales autorisées)','Welch (unequal variances allowed)'):n==='student'?t('Student (variance commune)','Student (common variance)'):t('Test t apparié','Paired t-test');
  const err=e=>e==='pairing'?t('Pour une analyse appariée, les deux listes doivent avoir la même longueur.','Paired analysis requires equal list lengths.'):e==='size'?t('Saisissez au moins deux valeurs dans chaque liste.','Enter at least two values in each list.'):e==='limit'?t('La limite de taille est dépassée.','The size limit is exceeded.'):e==='values'?t('Valeur non valide : utilisez des nombres finis entre −10⁹ et 10⁹, sans séparateur de milliers.','Invalid value: use finite numbers between −10⁹ and 10⁹, without thousands separators.'):t('Calcul numérique indisponible pour ces données.','Numerical calculation unavailable for these data.');
</script>
<svelte:head><title>Stats Explain · {t('Comparer deux moyennes','Compare two means')}</title></svelte:head>
<p><a href={base+'/tools/?lang='+$language}>{t('Retour aux outils','Back to tools')}</a></p>
<p class="eyebrow">{t('Outil interactif · critère quantitatif','Interactive tool · quantitative outcome')}</p>
<h1>{t('Comparer deux moyennes','Compare two means')}</h1>
<p class="measure">{t('Saisissez deux séries et précisez leur appariement. Comparez les moyennes et leur incertitude.','Enter two samples and specify pairing. Compare means and their uncertainty.')}</p>
<section class="card">
  <h2>{t('1. Définir les observations','1. Define observations')}</h2>
  <fieldset><legend>{t('Plan d’étude','Study design')}</legend>
    <label><input type="radio" name="design" checked={!paired} onchange={()=>{paired=false;custom=true;}}/> {t('Groupes indépendants','Independent groups')}</label>
    <label><input type="radio" name="design" checked={paired} onchange={()=>{paired=true;custom=true;}}/> {t('Mesures appariées','Paired measurements')}</label>
  </fieldset>
  <p>{t('Une valeur par ligne ou séparée par un espace. Décimales : virgule ou point.','One value per line or separated by spaces. Decimals: comma or point.')} </p>
  {#if paired}<p class="feedback">{t('La ligne i de la première liste doit correspondre au même sujet que la ligne i de la seconde. Ne triez pas les listes séparément.','Line i in the first list must match the same subject as line i in the second. Do not sort the lists separately.')}</p>{/if}
  <div class="columns">
    <label>{paired?t('Avant','Before'):t('Groupe 1','Group 1')}<textarea rows="7" bind:value={first} oninput={()=>custom=true} spellcheck="false"></textarea></label>
    <label>{paired?t('Après','After'):t('Groupe 2','Group 2')}<textarea rows="7" bind:value={second} oninput={()=>custom=true} spellcheck="false"></textarea></label>
  </div>
  <p class="muted">{t("Sans séparateur de milliers ni valeur manquante. Maximum par liste :","No thousands separators or missing values. Maximum per list:")} {fmt(MAX_SAMPLE,0)}.</p>
  <div class="actions">
    <button class="btn btn-outline" onclick={()=>load('balanced')}>{t('Variances similaires','Similar variances')}</button>
    <button class="btn btn-outline" onclick={()=>load('unequal')}>{t('Variances différentes','Different variances')}</button>
    <button class="btn btn-outline" onclick={()=>load('paired')}>{t('Avant / après','Before / after')}</button>
    <button class="btn btn-outline" onclick={()=>load('constant')}>{t('Données constantes','Constant data')}</button>
  </div>

  <p class="muted">{custom?t('Saisie utilisateur : provenance non vérifiée.','User input: provenance unverified.'):t('Exemple fictif, uniquement pédagogique.','Fictional teaching example.')} {t('Utiliser des données publiques ou fictives ; calcul local, sans stockage des saisies.','Use public or fictional data; local calculation, no storage of entered values.')}</p>
  {#if outcome.error}<p role="status" class="feedback">{err(outcome.error)}</p>{/if}
</section>
{#if result}
<section class="card" id="diagnostics">
  <h2>{t('2. Décrire et visualiser','2. Describe and visualize')}</h2>
  <table><caption>{t('Statistiques descriptives','Descriptive statistics')}</caption><thead><tr><th scope="col">{t('Mesure','Measure')}</th>{#each paired?[t('Avant','Before'),t('Après','After'),t('Différences','Differences')]:[t('Groupe 1','Group 1'),t('Groupe 2','Group 2')] as name}<th scope="col">{name}</th>{/each}</tr></thead><tbody>
  {#each [['n','n','n'],['mean','Moyenne','Mean'],['sd','Écart-type','Standard deviation'],['median','Médiane','Median'],['min','Minimum','Minimum'],['max','Maximum','Maximum']] as [key,fr,en]}<tr><th scope="row">{t(fr,en)}</th>{#each paired?[result.s1,result.s2,result.ds]:[result.s1,result.s2] as d}<td>{fmt(d[key])}</td>{/each}</tr>{/each}
  </tbody></table>
  <h3>{paired?t('Distribution des différences après − avant','Distribution of after − before differences'):t('Distributions des deux groupes','Distributions of both groups')}</h3>
  <div class="plots">
    {#each plot.counts as bars,i}
      <div><p>{paired?t('Différences','Differences'):t('Groupe','Group')+' '+(i+1)}</p>
      <svg viewBox="0 0 300 154" role="img" aria-label={(paired?t('Histogramme des différences','Histogram of differences'):t('Histogramme du groupe','Group histogram')+' '+(i+1))+'; '+t('fréquences relatives par classe','relative frequencies by bin')}>
        <line x1="25" x2="285" y1="124" y2="124" stroke="var(--text-secondary)"/>
        {#each bars as v,j}<rect x={25+j*260/plot.bins+1} y={124-v/ymax*98} width={Math.max(1,260/plot.bins-2)} height={v/ymax*98} fill="var(--accent-pk)" />{/each}
        <text x="25" y="146" text-anchor="start">{fmt(plot.lo,2)}</text><text x="285" y="146" text-anchor="end">{fmt(plot.hi,2)}</text>
        <text x="25" y="17">{fmt(ymax*100,1)} %</text>
      </svg></div>
    {/each}
  </div>
  <p>{t('Classes de même largeur, axes communs pour les deux groupes ; hauteur = proportion dans chaque classe. Inspectez asymétrie, valeurs extrêmes et dispersion. Avec peu de données, l’histogramme est peu informatif.','Equal-width bins, common axes for both groups; height = proportion in each bin. Inspect skewness, outliers and spread. Histograms with few observations are not very informative.')}</p>
  <p class="feedback">{paired?t('Pour le test apparié, la normalité concerne les différences, non les deux séries séparées ; les paires doivent être indépendantes entre elles.','For the paired test, normality concerns the differences, not each series separately; pairs must be independent of each other.'):t('Welch n’exige pas l’égalité des variances. Student suppose une variance commune. L’indépendance doit être justifiée par le plan d’étude ; la forme des distributions compte particulièrement aux petits effectifs.','Welch does not assume equal variances. Student assumes a common variance. Independence must be justified by study design; distribution shape matters especially in small samples.')}</p>
  <p>{t('Un graphique ne valide pas à lui seul ces hypothèses. Ne choisissez pas Student uniquement parce qu’un test de variance est non significatif.','A plot alone does not establish these assumptions. Do not choose Student solely because a variance test is nonsignificant.')}</p>
</section>
<section class="card" id="interpret-results">
  <h2>{t('3. Comparer les tests et interpréter','3. Compare tests and interpret')}</h2>
  <p>{t('Contraste : deuxième liste − première liste. H₀ : différence moyenne nulle. Tests bilatéraux et IC à 95 % fondés sur la loi de Student.','Contrast: second list − first list. H₀: zero mean difference. Two-sided tests and 95% CIs based on the Student t distribution.')}</p>
  {#each result.tests as row}<article class="result" data-testid={'result-'+row.name}><h3>{method(row.name)}</h3>
    <div class="metrics">
      <div><p>{t('Différence moyenne','Mean difference')}</p><strong data-testid={'delta-'+row.name}>{fmt(row.delta)}</strong></div>
      <div><p>{t('IC 95 %','95% CI')}</p><strong>{row.ci?'['+fmt(row.ci[0])+' ; '+fmt(row.ci[1])+']':'—'}</strong></div>
      <div><p>t · {t('ddl','df')}</p><strong>{fmt(row.t)} · {fmt(row.df)}</strong></div>
      <div><p>{t('Valeur p','p-value')}</p><strong data-testid={'p-'+row.name}>{pFmt(row.p)}</strong></div>
    </div>
    <p>{t('Erreur standard du contraste','Contrast standard error')}: {fmt(row.se)}.</p>
    {#if row.p===null}<p class="feedback">{t('Erreur standard nulle ou non calculable : test et IC non définis dans cet outil. Ne pas conclure automatiquement à une différence ou à une équivalence.','Zero or noncomputable standard error: test and CI are undefined in this tool. Do not automatically conclude a difference or equivalence.')}</p>{/if}
  </article>{/each}
  <p>{t('Welch utilise des degrés de liberté de Satterthwaite, éventuellement non entiers. Le test apparié est un test à un échantillon sur les différences. La valeur p ne quantifie ni l’importance clinique ni la probabilité de H₀.','Welch uses Satterthwaite degrees of freedom, which may be fractional. The paired test is a one-sample test on differences. The p-value measures neither clinical importance nor the probability of H₀.')}</p>
  <p>{t('Une différence non significative n’établit pas l’équivalence. Interprétez l’estimation et l’IC dans les unités du critère, au regard d’un seuil pertinent défini avant l’analyse.','A nonsignificant difference does not establish equivalence. Interpret the estimate and CI in outcome units relative to a relevant threshold defined before analysis.')}</p>
</section>
{/if}
<section class="card"><h2>{t('4. Reproduire et approfondir','4. Reproduce and learn more')}</h2>
  {#if result}<p>{t('Le code conserve l’ordre des observations et le contraste seconde liste − première liste. Un test indéfini n’est pas lancé ; R peut aussi refuser des séries presque constantes selon sa propre tolérance numérique.','The code preserves observation order and the second-minus-first contrast. Undefined tests are not run; R may also reject near-constant samples using its own numerical tolerance.')}</p><details><summary>{t('Code R reproductible','Reproducible R code')}</summary><pre data-testid="means-r-code"><code>{meansRCode(outcome.x,outcome.y,result)}</code></pre></details>{/if}
  <p>{t('Les données très asymétriques, les valeurs extrêmes, les grappes ou les mesures répétées peuvent nécessiter une autre analyse. Un test de rangs ne répond pas nécessairement à la même question sur les moyennes.','Strong skew, outliers, clusters or repeated measurements may require another analysis. A rank test does not necessarily answer the same question about means.')}</p>
  <p><a href={base+'/learn/?lang='+$language+'#tests'}>{t('Cours : choix du test','Lesson: test selection')}</a> · <a href={base+'/practice/?lang='+$language+'#tests'}>{t('Exercice associé','Related exercise')}</a> · <a href="https://biostatgv.sentiweb.fr/?module=tests" hreflang="fr">BiostaTGV (FR)</a> · <a href="https://www.anastats.fr/telechargements/" hreflang="fr">AnaStats (FR)</a></p>
  <p><a href="https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html">SciPy · ttest_ind</a> · <a href="https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_rel.html">SciPy · ttest_rel</a></p>
  <p class="muted">{t('Comparé à SciPy sur des cas de référence ; calculateurs externes non exécutés. Outil pédagogique, pas de validation clinique.','Cross-checked against SciPy on reference cases; external calculators not executed. Educational tool, not clinically validated.')}</p>
</section>
<style>
  .card{max-width:950px;margin:var(--space-5) 0}
  .actions{display:flex;flex-wrap:wrap;gap:var(--space-2)}
  .columns,.plots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--space-4)}
  fieldset{margin:var(--space-4) 0;border:1px solid var(--border-strong);border-radius:var(--radius);min-inline-size:0}fieldset label{display:block;padding:.35rem 0}input{accent-color:var(--accent-pk)}
  textarea{display:block;width:100%;margin-top:.4rem;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:var(--radius);padding:.5rem;font:inherit;resize:vertical}
  table{width:100%;border-collapse:collapse;font-size:var(--text-sm);table-layout:fixed;margin:var(--space-4) 0}caption{text-align:left;font-weight:600;margin-bottom:var(--space-2)}
  th,td{padding:var(--space-2);border-bottom:1px solid var(--border-strong);text-align:left;overflow-wrap:anywhere}
  svg{width:100%;height:auto;background:var(--bg-secondary)}svg text{fill:var(--text-primary);font-size:11px}
  .feedback{background:var(--bg-secondary);border-left:3px solid var(--accent-pk);padding:var(--space-3);border-radius:var(--radius)}
  .result{border-top:1px solid var(--border-strong);margin-top:var(--space-4)}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:var(--space-3)}.metrics div{background:var(--bg-secondary);padding:var(--space-3);border-radius:var(--radius);overflow-wrap:anywhere}.metrics p{margin:0}.metrics strong{font-size:var(--text-lg)}
  summary{cursor:pointer;min-height:44px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--bg-secondary);padding:var(--space-3);border-radius:var(--radius)}pre code{padding:0}
  @media(max-width:480px){th,td{padding:5px;font-size:.82rem}}
</style>
