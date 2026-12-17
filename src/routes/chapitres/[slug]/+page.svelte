<script>
  import {language} from '$lib/preferences.js';
  /** @param {'fr'|'en'|undefined} locale */
  function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
  $: t=translator($language==='en'?'en':'fr');

  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import { onMount, onDestroy, tick } from 'svelte';
  /** @type {import('./$types').PageData} */
  export let data;
  import {readWorkshopState,rememberWorkshopState} from '$lib/content/workshopState.js';
  import chapters,{localizeChapter} from '$lib/content/loadChapters';
  import { localizedTrack } from '$lib/content/tracks';
  import { recoverySequence } from '$lib/content/curriculum.js';
  import {glossaryLabel} from '$lib/content/glossary.js';
  import Quiz from '$lib/components/ui/Quiz.svelte';
  import ExerciseBlock from '$lib/components/ui/ExerciseBlock.svelte';
  import MemoPanel from '$lib/components/ui/MemoPanel.svelte';
  import ChapterFooter from '$lib/components/ui/ChapterFooter.svelte';
  import ChapterByline from '$lib/components/ui/ChapterByline.svelte';
  import { canonicalUrl, jsonLdScript, authorNode, COURSE_NAME, LICENSE_URL, SITE_URL } from '$lib/site';
  import { localizedExercisesForChapter } from '$lib/content/exercises';
  import vizMap, { availableVizKeys } from '$lib/content/vizRegistry';

  $: slug = data.slug;
  $: chapter = localizeChapter(chapters.find((c) => c.slug === slug),$language);
  $: idx = chapters.findIndex((c) => c.slug === slug);
  $: recoveryIndex=recoverySequence.findIndex(item=>item.slug===slug);
  $: recoveryNext=recoveryIndex>=0?recoverySequence[recoveryIndex+1]:undefined;
  $: track = chapter ? localizedTrack(chapter.track,$language) : null;
  $: prev = idx > 0 ? localizeChapter(chapters[idx - 1],$language) : null;
  $: next = idx >= 0 && idx < chapters.length - 1 ? localizeChapter(chapters[idx + 1],$language) : null;
  $: chapterExercises = chapter ? localizedExercisesForChapter(chapter.slug,$language) : [];
  // Synthèse « À retenir » du chapitre (utilisée comme mémo visuel quand pas de schéma).
  $: synthese = chapter?.steps?.find((/** @type {{title:string,html:string}} */ s) => /retenir|key points/i.test(s.title))?.html ?? '';

  // Rappels : prérequis (liens) + termes du glossaire.
  $: prereqs = (chapter?.prerequisites ?? [])
    .map((/** @type {string} */ s) => chapters.find((c) => c.slug === s))
    .filter(Boolean)
    .map((/** @type {any} */ c) => ({ slug: c.slug, title: localizeChapter(c,$language).title }));
  $: glossaryTerms = chapter?.glossary ?? [];
  $: hasRecall = prereqs.length > 0 || glossaryTerms.length > 0;

  // URL publique réelle de la page : sert à la balise canonique, au JSON-LD et à la
  // citation. Dérivée du chemin de route, jamais du navigateur (prérendu oblige).
  $: canonical = canonicalUrl(data.pathname);

  // Données structurées : la page est une ressource pédagogique appartenant au cours.
  // `dateModified` n'est émis que si le frontmatter porte une date de révision.
  $: chapterJsonLd = chapter
    ? jsonLdScript({
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: chapter.title,
        description: chapter.description,
        url: canonical,
        inLanguage: chapter.contentLanguage,
        license: LICENSE_URL,
        author: authorNode(),
        isPartOf: { '@type': 'Course', name: COURSE_NAME, url: SITE_URL },
        ...(chapter.reviewed_on ? { dateModified: chapter.reviewed_on } : {})
      })
    : '';

  let activeIndex = 0;
  // A manual selection is independent of the reading position. Retain the mounted
  // illustration instances when moving between sections or translating the course.
  let pinnedViz = '';
  /** @type {string[]} */
  let visitedViz = [];
  /** @type {Array<{key:string,title:string}>} */
  let illustrationOptions = [];
  $: illustrationOptions = (chapter?.steps??[]).reduce((/** @type {Array<{key:string,title:string}>} */ list,/** @type {{viz?:string,title:string}} */ step)=>{
    if(step.viz && vizMap[step.viz] && !list.some(v=>v.key===step.viz))list.push({key:step.viz,title:step.title});
    return list;
  },[]);
  $: displayedViz = pinnedViz && illustrationOptions.some(v=>v.key===pinnedViz) ? pinnedViz : activeViz;
  $: if(displayedViz && !visitedViz.includes(displayedViz))visitedViz=[...visitedViz,displayedViz];
  /** @type {HTMLElement[]} */
  let stepEls = [];
  /** @type {HTMLElement} */
  let articleEl;
  let progress = 0;
  let narrow = false;
  /** @type {MediaQueryList | undefined} */
  let media;
  function updateNarrow(){narrow=Boolean(media?.matches);}

  // dernière étape qui définit une viz (le panneau persiste sur les étapes texte)
  $: activeViz = (() => {
    if (!chapter) return null;
    for (let i = activeIndex; i >= 0; i--) {
      const v = chapter.steps[i]?.viz;
      if (v && vizMap[v]) return v;
    }
    for (const s of chapter.steps) if (s.viz && vizMap[s.viz]) return s.viz;
    return null;
  })();
  $: hasVisualization=Boolean(chapter?.steps?.some((/** @type {{viz?:string}} */ s)=>s.viz && vizMap[s.viz]));
  $: requestedViz = (() => {
    if (!chapter) return null;
    for (let i = activeIndex; i >= 0; i--) {
      const v = chapter.steps[i]?.viz;
      if (v) return v;
    }
    return null;
  })();

  /** @type {IntersectionObserver | null} */
  let observer = null;

  function setupObserver() {
    if (observer) observer.disconnect();
    if (typeof IntersectionObserver === 'undefined') return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number(/** @type {HTMLElement} */ (e.target).dataset.index);
            if (!Number.isNaN(i)) activeIndex = i;
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    stepEls.forEach((el) => el && observer && observer.observe(el));
  }

  function onScroll() {
    if (!articleEl) return;
    const rect = articleEl.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
    progress = total > 0 ? passed / total : 0;
  }

  onMount(async () => {
    media=window.matchMedia('(max-width: 919px)');updateNarrow();media.addEventListener('change',updateNarrow);
    const saved=readWorkshopState('course-panel')?.pinned;
    if(typeof saved==='string' && illustrationOptions.some(option=>option.key===saved))pinnedViz=saved;
    await tick();
    setupObserver();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  });
  onDestroy(() => {
    media?.removeEventListener('change',updateNarrow);
    if (observer) observer.disconnect();
    if (typeof window !== 'undefined') window.removeEventListener('scroll', onScroll);
  });

  let lastSlug = '';
  $: if (slug && slug !== lastSlug) {
    lastSlug = slug;
    pinnedViz = '';
    visitedViz = [];
    activeIndex = 0;
    tick().then(setupObserver);
  }
</script>

<svelte:head>
  {#if chapter}
    <title>{chapter.title} — Stat & Biologie</title>
    {@html chapterJsonLd}
  {/if}
</svelte:head>

{#if !chapter}
  <div class="missing">
    <h1>{t('Chapitre introuvable','Chapter not found')}</h1>
    <a class="btn btn-outline" href={`${base}/chapitres`}>{t('Retour aux cours','Back to courses')}</a>
  </div>
{:else}
  <div class="progress" style={`--p:${progress}`}><div class="bar"></div></div>

  <header class="chap-head">
    <a class="back" href={`${base}/chapitres`}>{t('← Cours','← Courses')}</a>
    <p class="eyebrow">{chapter.track==="section-A"?t("Pourcentages","Proportions"):track?.title ?? ''}</p>
    <h1 lang={chapter.contentLanguage}>{chapter.title}</h1>
    <ChapterByline {chapter} />
    <p class="desc" lang={chapter.contentLanguage}>{chapter.description}</p>

    {#if hasRecall}
      <aside class="recall">
        <p class="recall-title">{t('Rappels','Reminders')}</p>
        {#if prereqs.length}
          <div class="recall-row">
            <span class="recall-label">{t('Prérequis','Prerequisites')}</span>
            <span class="recall-items">
              {#each prereqs as p}<a class="chip chip-link" href={`${base}/chapitres/${p.slug}`}>{p.title}</a>{/each}
            </span>
          </div>
        {/if}
        {#if glossaryTerms.length}
          <div class="recall-row">
            <span class="recall-label">{t('Glossaire','Glossary')}</span>
            <span class="recall-items">
              {#each glossaryTerms as term}<a class="chip chip-term" href={base+'/glossaire/?q='+encodeURIComponent(term)+'&lang='+$language}>{glossaryLabel(term,$language)}</a>{/each}
            </span>
          </div>
        {/if}
      </aside>
    {/if}
  </header>

  <div class="scrolly">
    <div class="narrative" bind:this={articleEl}>
      {#each chapter.steps as step, i}
        <section lang={chapter.contentLanguage} class="step" class:active={i === activeIndex} data-index={i} bind:this={stepEls[i]}>
          <p class="step-kicker">{String(i + 1).padStart(2, '0')} · {step.title}</p>
          <div class="prose" lang={chapter.contentLanguage}>{@html step.html}</div>
          {#if narrow && step.viz && vizMap[step.viz]}
            <div class="inline-viz"><svelte:component this={vizMap[step.viz]} /></div>
          {/if}
        </section>
      {/each}

      {#if recoveryIndex>=0}
        <section class="card" id="recovery-next"><p class="eyebrow">{t('Parcours RECOVERY','RECOVERY learning path')} · {recoveryIndex+1}/{recoverySequence.length}</p>
          <h2>{t('Poursuivre le raisonnement','Continue the reasoning')}</h2>
          {#if recoveryNext}<p><a class="btn btn-primary" href={base+'/chapitres/'+recoveryNext.slug+'/?lang='+$language}>{$language==='en'?recoveryNext.en:recoveryNext.fr} →</a></p>
          {:else}<p><a class="btn btn-primary" href={base+'/game/?lang='+$language+'#recovery-study'}>{t('Analyser l’étude RECOVERY','Analyze RECOVERY')} →</a></p>{/if}
          <p><a href={base+'/learn/?lang='+$language+'#recovery-path-title'}>{t('Revoir le parcours','Review the learning path')}</a> · <a href={base+'/exercices/?lang='+$language+'#recovery-reasoning'}>{t('Exercice avec correction','Worked reasoning exercise')}</a> · <a href={base+'/tools/contingency/?lang='+$language}>{t('Analyse 2 × 2','2×2 analysis')}</a></p>
        </section>
      {/if}
      {#if chapter.quiz?.length}
        <section class="step quiz-step" lang={chapter.contentLanguage}>
          <p class="step-kicker">{t('Vérification complémentaire','Complementary knowledge check')}</p>
          <Quiz title={t("QCM","Quiz")} questions={chapter.quiz} questionKeys={chapters[idx]?.quiz?.map(q=>q.prompt)??[]} />
        </section>
      {/if}

      {#if chapterExercises.length}
        <section class="step ex-step" lang={$language}>
          <p class="step-kicker">{t('Exercices d’application','Practice exercises')}</p>
          <ExerciseBlock items={chapterExercises} />
        </section>
      {/if}

      {#if slug==='g-8-survie-kaplan-meier'||slug==='g-9-modele-cox'}
        <section class="card" id="ncctg-next"><p class="eyebrow">NCCTG · JCO 1994</p><h2>{t('Mettre la méthode en pratique','Apply the method')}</h2>
        {#if slug==='g-8-survie-kaplan-meier'}<p><a href={base+'/game/survival/?lang='+$language}>{t('Construire les courbes et le log-rank','Build curves and log-rank')}</a> · <a href={base+'/chapitres/g-9-modele-cox/?lang='+$language}>{t('Cours suivant : Cox','Next lesson: Cox')}</a></p>
        {:else}<p><a href={base+'/game/cox/?lang='+$language}>{t('Comparer quatre modèles et leurs diagnostics','Compare four models and their diagnostics')}</a></p>{/if}
        <p><a href={base+'/exercices/?lang='+$language+'#ncctg-reasoning'}>{t('Relire un rapport de survie','Review a survival report')}</a> · <a href={base+'/game/survival/?lang='+$language+'#interpret-results'}>{t('Interprétation indépendante','Independent interpretation')}</a></p></section>
      {/if}
      {#if slug==='g-3-test-diagnostique'||slug==='g-4-courbe-roc'}
        <section class="card" id="wisconsin-next"><p class="eyebrow">Wisconsin · Arch Surg 1995</p><h2>{t('Appliquer la méthode à une étude réelle','Apply the method to a real study')}</h2>
        {#if slug==='g-3-test-diagnostique'}<p><a href={base+'/chapitres/g-4-courbe-roc/?lang='+$language}>{t('Cours suivant : choisir un seuil','Next lesson: choose a cutoff')}</a></p>{/if}
        <p><a href={base+'/game/roc/?lang='+$language}>{t('Construire l’analyse diagnostique','Build the diagnostic analysis')}</a> · <a href={base+'/game/roc/?lang='+$language+'#interpret-results'}>{t('Interprétation indépendante','Independent interpretation')}</a> · <a href={base+'/exercices/?lang='+$language+'#wisconsin-reasoning'}>{t('Relire un rapport diagnostique','Review a diagnostic report')}</a></p>
        </section>
      {/if}
      {#if slug==='a-3-intervalle-confiance-pourcentage'}
        <section class="card" id="coverage-transfer"><h2>{t('Transférer le raisonnement aux études réelles','Transfer the reasoning to real studies')}</h2>
          <p><a href={base+'/game/roc/?lang='+$language+'#interpret-results'}>Wisconsin</a> — {t('IC Wilson de sensibilité et spécificité.','Wilson CIs for sensitivity and specificity.')}</p>
          <p><a href={base+'/game/?lang='+$language+'#interpret-results'}>RECOVERY</a> — {t('RR et différence de risques, estimands distincts.','RR and risk difference, distinct estimands.')}</p>
          <p><a href={base+'/game/survival/?lang='+$language+'#interpret-results'}>NCCTG</a> — {t('Survie avec censure, IC ponctuels Greenwood.','Survival with censoring, pointwise Greenwood CIs.')}</p>
        </section>
      {/if}
      {#if slug==='g-6-biais'||slug==='g-10-regression-logistique'}
        <section class="card" id="causal-transfer"><h2>{t('Relier les mécanismes aux études réelles','Connect mechanisms to real studies')}</h2>
          {#if slug==='g-6-biais'}
            <p><a href={base+'/chapitres/g-10-regression-logistique/?lang='+$language}>{t('Régression logistique : non-collapsibilité','Logistic regression: noncollapsibility')}</a> — {t('Un changement d’OR ne démontre pas une confusion.','A change in OR does not establish confounding.')}</p>
          {:else}
            <p><a href={base+'/chapitres/g-6-biais/?lang='+$language}>{t('Biais : standardisation','Bias: standardization')}</a> — {t('Distinguer déséquilibre des groupes et échelle du contraste.','Distinguish group imbalance from contrast scale.')}</p>
          {/if}
          <p><a href={base+'/game/?lang='+$language+'#interpret-results'}>RECOVERY</a> — {t('Examiner ce que protège la randomisation et distinguer RR, différence de risques et rate ratio publié. Le Game ne refait pas une régression logistique ajustée.','Examine what randomization protects against and distinguish RR, risk difference and the published rate ratio. The Game does not refit an adjusted logistic regression.')}</p>
          <p><a href={base+'/game/cox/?lang='+$language}>NCCTG</a> — {t('Examiner les coefficients conditionnels d’un modèle de survie et ses hypothèses ; un hazard ratio n’est ni un OR ni un RR.','Examine conditional coefficients of a survival model and its assumptions; a hazard ratio is neither an OR nor a risk ratio.')}</p>
          <p><a href={base+'/game/roc/?lang='+$language}>Wisconsin</a> — {t('Distinguer performance diagnostique et identification d’un effet causal ; examiner la population et les limites de validation.','Distinguish diagnostic performance from identifying a causal effect; examine the population and validation limits.')}</p>
        </section>
      {/if}
      <ChapterFooter {chapter} {canonical} />

      <nav class="chap-nav">
        {#if prev}
          <a class="nav-card" href={`${base}/chapitres/${prev.slug}`}><span>{t('Précédent','Previous')}</span><strong lang={prev.contentLanguage}>{prev.title}</strong>{#if $language==="en"&&prev.contentLanguage==="fr"}<small>French only</small>{/if}</a>
        {:else}<span></span>{/if}
        {#if next}
          <a class="nav-card right" href={`${base}/chapitres/${next.slug}`}><span>{t('Suivant','Next')}</span><strong lang={next.contentLanguage}>{next.title}</strong>{#if $language==="en"&&next.contentLanguage==="fr"}<small>French only</small>{/if}</a>
        {/if}
      </nav>
    </div>

    {#if !narrow || !hasVisualization}
    <aside class="viz-panel" tabindex="0" aria-label={t('Illustration interactive du cours','Interactive course illustration')}>
      <div class="viz-inner">
        {#if displayedViz && vizMap[displayedViz]}
          {#if illustrationOptions.length>1}
            <label class="viz-selector">{t('Illustration affichée','Displayed illustration')}
              <select aria-label={t('Illustration affichée','Displayed illustration')} value={pinnedViz} onchange={e=>{pinnedViz=e.currentTarget.value;rememberWorkshopState('course-panel',{pinned:pinnedViz});}}>
                <option value="">{t('Suivre la lecture','Follow reading')}</option>
                {#each illustrationOptions as option (option.key)}
                  <option value={option.key}>{option.title}</option>
                {/each}
              </select>
            </label>
            <p class="viz-mode">{pinnedViz?t('Illustration conservée pendant la lecture.','Illustration kept while reading.'):t('L’illustration suit la section lue.','Illustration follows the reading section.')}</p>
          {/if}
          {#key slug}
            {#each illustrationOptions as option (option.key)}
              {#if visitedViz.includes(option.key) || displayedViz===option.key}
                <div class="viz-swap" data-viz-key={option.key} hidden={displayedViz!==option.key}>
                  <svelte:component this={vizMap[option.key]} />
                </div>
              {/if}
            {/each}
          {/key}
        {:else if requestedViz && !vizMap[requestedViz]}
          <div class="viz-empty">
            <p><strong>{t('Visualisation introuvable :','Visualization unavailable:')}</strong> <code>{requestedViz}</code></p>
            <p class="hint">{t("Clés disponibles :","Available keys:")}</p>
            <p class="keys">{availableVizKeys.join(' · ')}</p>
          </div>
        {:else}
          <MemoPanel title={chapter.title} html={synthese} accent={track?.accent} />
        {/if}
      </div>
    </aside>
    {/if}
  </div>
{/if}

<style>
  .progress { position: sticky; top: var(--header-h); z-index: 39; height: 3px; background: var(--border-subtle); margin: 0 0 var(--space-6); }
  .progress .bar { height: 100%; width: calc(var(--p) * 100%); background: var(--accent-pk); transition: width 0.1s linear; }
  .chap-head { max-width: 720px; margin-bottom: var(--space-8); }
  .back { font-family: var(--font-mono); font-size: var(--text-sm); text-decoration: none; color: var(--text-secondary); }
  .chap-head h1 { font-size: var(--text-3xl); margin: var(--space-2) 0; }
  .chap-head .desc { color: var(--text-secondary); font-size: var(--text-lg); }

  .scrolly { display: grid; grid-template-columns: minmax(0, 1fr); min-width: 0; gap: var(--space-8); }
  @media (min-width: 920px) { .scrolly { grid-template-columns: minmax(0, 1fr) minmax(420px, 1.1fr); gap: var(--space-12); align-items: start; } }
  .narrative { display: flex; flex-direction: column; min-width:0; }
  .inline-viz { min-width:0; margin-top:var(--space-4); }
  .step { min-width:0; max-width:100%; padding: var(--space-6) 0; transition: opacity 0.3s ease; }
  @media (min-width: 920px) { .step { min-height: 62vh; display: flex; flex-direction: column; justify-content: center; opacity: 0.4; } .step.active { opacity: 1; } }
  .step-kicker { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent-pk); margin: 0 0 var(--space-3); }
  .prose { min-width:0; max-width:100%; overflow-wrap:anywhere; font-size: var(--text-base); line-height: var(--line-height-body); color: var(--text-primary); }
  .prose :global(p) { margin: 0 0 var(--space-4); color: var(--text-secondary); }
  .prose :global(strong) { color: var(--text-primary); }
  .prose :global(ul), .prose :global(ol) { color: var(--text-secondary); padding-left: 1.2em; }
  .prose :global(li) { margin-bottom: var(--space-2); }
  .prose :global(table) { width: 100%; border-collapse: collapse; margin: var(--space-4) 0; font-size: var(--text-sm); display: block; overflow-x: auto; }
  .prose :global(thead th) { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.03em; color: var(--text-muted); text-align: left; }
  .prose :global(th), .prose :global(td) { border: 1px solid var(--border-subtle); padding: var(--space-2) var(--space-3); text-align: left; color: var(--text-secondary); }
  .prose :global(tbody tr:nth-child(even)) { background: var(--bg-tertiary); }
  .prose :global(.math-rendered) { min-width:0; max-width:100%; overflow-x:auto; }
  .prose :global(.math-display) { margin: var(--space-6) 0; padding: var(--space-4); background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius); }
  .prose :global(.katex-display) { margin: var(--space-6) 0; padding: var(--space-4); background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius); overflow-x: auto; }
  .prose :global(.math-display .katex-display) { margin: 0; padding: 0; background: transparent; border: 0; overflow:visible; }
  /* Keep the beginning of wide formulas reachable within the local scroll region. */
  .prose :global(.math-display .katex-display > .katex) { display:block; min-width:100%; width:max-content; text-align:center; }

  .prose :global(.callout) { margin: var(--space-5) 0; padding: var(--space-4) var(--space-4) var(--space-4) var(--space-6); border-left: 3px solid var(--border-strong); border-radius: 0 var(--radius) var(--radius) 0; background: var(--bg-tertiary); }
  .prose :global(.callout p) { margin: 0 0 var(--space-2); }
  .prose :global(.callout p:last-child) { margin-bottom: 0; }
  .prose :global(.callout-label) { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; margin-bottom: var(--space-2) !important; }
  .prose :global(.callout-pitfall) { border-left-color: #b23b4a; background: color-mix(in srgb, #b23b4a 6%, var(--bg-tertiary)); }
  .prose :global(.callout-pitfall .callout-label) { color: #b23b4a; }
  .prose :global(.callout-key) { border-left-color: var(--accent-pk); background: color-mix(in srgb, var(--accent-pk) 7%, var(--bg-tertiary)); }
  .prose :global(.callout-key .callout-label) { color: var(--accent-pk); }
  .prose :global(.callout-clinical) { border-left-color: var(--accent-ai); background: color-mix(in srgb, var(--accent-ai) 6%, var(--bg-tertiary)); }
  .prose :global(.callout-clinical .callout-label) { color: var(--accent-ai); }
  .prose :global(.callout-math) { border-left-color: var(--border-strong); }
  .prose :global(.callout-math .callout-label) { color: var(--text-secondary); }
  .prose :global(.callout-note .callout-label) { color: var(--text-muted); }
  .prose :global(.callout-howto) { border-left-color: var(--accent-ai); background: color-mix(in srgb, var(--accent-ai) 7%, var(--bg-tertiary)); }
  .prose :global(.callout-howto .callout-label) { color: var(--accent-ai); }
  .prose :global(.callout-recall) { border-left-color: var(--text-muted); background: var(--bg-secondary); }
  .prose :global(.callout-recall .callout-label) { color: var(--text-secondary); }

  .recall { margin-top: var(--space-6); padding: var(--space-4); background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius); display: grid; gap: var(--space-2); }
  .recall-title { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-secondary); margin: 0; }
  .recall-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-2); }
  .recall-label { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); min-width: 78px; }
  .recall-items { min-width:0; max-width:100%; overflow-wrap:anywhere; display: flex; flex-wrap: wrap; gap: 6px; }
  .chip { font-family: var(--font-mono); font-size: var(--text-xs); padding: 2px 9px; border-radius: 12px; text-decoration: none; border: 1px solid var(--border-subtle); }
  .chip-link { background: color-mix(in srgb, var(--accent-pk) 10%, var(--bg-tertiary)); color: var(--accent-pk); border-color: color-mix(in srgb, var(--accent-pk) 30%, transparent); }
  .chip-term { background: var(--bg-tertiary); color: var(--text-secondary); }
  .chip-term:hover { border-color: var(--accent-ai); color: var(--accent-ai); }

  .viz-panel { position: relative; min-width:0; max-width:100%; }
  @media (min-width: 920px) { .viz-panel { position: sticky; top: 80px; max-height: calc(100vh - 110px); overflow-y: auto; overscroll-behavior: contain; min-width: 0; } }
  .viz-inner { width: 100%; min-width:0; max-width:100%; background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: 12px; padding: var(--space-6); box-shadow: 0 14px 40px rgba(22, 32, 31, 0.07); }
  .viz-swap { width: 100%; }
  .viz-swap[hidden] { display:none; }
  .viz-selector { display:flex; flex-direction:column; gap:.3rem; font-size:var(--text-sm); font-weight:600; }
  .viz-selector select { width:100%; min-width:0; max-width:100%; min-height:44px; font:inherit; background:var(--bg-primary); color:var(--text-primary); border:1px solid var(--border-strong); border-radius:var(--radius); padding:.3rem .5rem; }
  .viz-mode { color:var(--text-secondary); font-size:var(--text-xs); margin:.35rem 0 var(--space-4); }
  .viz-empty { color: var(--text-muted); text-align: center; padding: var(--space-12) var(--space-4); }
  .viz-empty .hint { font-size: var(--text-sm); margin-top: var(--space-2); }
  .viz-empty .keys { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-secondary); margin-top: var(--space-3); line-height: 1.9; }

  .quiz-step, .ex-step { min-height: auto; opacity: 1; }
  .ex-step { max-width: 760px; }
  .chap-nav { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: var(--space-4); margin-top: var(--space-8); }
  .nav-card { min-width:0; overflow-wrap:anywhere; display: flex; flex-direction: column; gap: 2px; text-decoration: none; padding: var(--space-4); border: 1px solid var(--border-subtle); border-radius: var(--radius); background: var(--bg-tertiary); transition: border-color 0.2s ease, transform 0.2s ease; }
  .nav-card:hover { border-color: var(--accent-pk); transform: translateY(-2px); }
  .nav-card.right { text-align: right; }
  .nav-card span { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); }
  .nav-card strong { color: var(--text-primary); }
  .missing { text-align: center; padding: var(--space-24) 0; display: grid; gap: var(--space-4); place-items: center; }
</style>
