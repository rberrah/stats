<script>
  import { trackById } from '$lib/content/tracks';
  import {language} from '$lib/preferences.js';
  /** @param {'fr'|'en'} lang */
  function translator(lang){return (/** @type {string} */ fr,/** @type {string} */ en)=>lang==='en'?en:fr;}
  $: t=translator($language==='en'?'en':'fr');
  import chapters,{localizeChapter,hasEnglish} from '$lib/content/loadChapters';
  import { localizedExercises } from '$lib/content/exercises';
  import ExerciseBlock from '$lib/components/ui/ExerciseBlock.svelte';
  import Quiz from '$lib/components/ui/Quiz.svelte';

  $: tabs = [
    { id: 'qcm', label: t('QCM','Quizzes'), sub: t('Vrai/faux & choix multiples','True/false and multiple choice') },
    { id: 'exo', label: t("Exercices d’application","Practice calculations"), sub: t("Calculs & interprétation","Calculations and interpretation") }
  ];
  let tab = 'qcm';

  // QCM : quiz des chapitres, regroupés par partie
  const qcmByTrack = (() => {
    const withQcm = chapters.filter((c) => c.quiz?.length);
    /** @type {Record<string, any[]>} */
    const g = {};
    for (const c of withQcm) (g[c.track] ??= []).push(c);
    return Object.entries(g);
  })();
  // Exercices : par catégorie
  $: exercises=localizedExercises($language);
  $: exoByCat=[...new Set(exercises.map(e=>e.cat))].map(cat=>({cat,items:exercises.filter(e=>e.cat===cat)}));
</script>

<header class="head">
  <p class="eyebrow">{t('S’entraîner','Practice')}</p>
  <h2>{t('Banque de questions et de calculs','Quiz and calculation bank')}</h2>
  <p class="lede">{t('QCM et exercices d’application : choisir le test, calculer et interpréter.','Quizzes and practice calculations: choose the test, calculate and interpret.')}</p>
</header>

<div class="tabs">
  {#each tabs as t}
    <button class:on={tab === t.id} on:click={() => (tab = t.id)}>
      <strong>{t.label}</strong><span>{t.sub}</span>
    </button>
  {/each}
</div>

{#if tab === 'qcm'}
  {#if !qcmByTrack.length}<p class="empty">{t('Les QCM arrivent avec les chapitres.','Quizzes will accompany the chapters.')}</p>{/if}
  {#each qcmByTrack as [track, list]}
    <section class="grp">
      <h2>{t(trackById(track)?.title ?? track,'Section '+track.replace('section-',''))}</h2>
      {#each list as c (c.slug)}{@const localized=localizeChapter(c,$language)}<div lang={localized.contentLanguage}>{#if $language==='en'&&!hasEnglish(c.slug)}<p lang="en" class="muted">Quiz not yet translated (French)</p>{/if}<Quiz title={localized.title} questions={localized.quiz} questionKeys={c.quiz.map((/** @type {any} */ q)=>q.prompt)}/></div>{/each}
    </section>
  {/each}
{:else}
  {#if !exoByCat.some((g) => g.items.length)}<p class="empty">{t('Les exercices arrivent bientôt.','Practice exercises are coming soon.')}</p>{/if}
  {#each exoByCat as g}
    {#if g.items.length}
      <section class="grp"><h2>{g.cat}</h2><ExerciseBlock items={g.items} /></section>
    {/if}
  {/each}
{/if}

<style>
  .head { max-width: 720px; margin-bottom: var(--space-6); }
  h2 { font-size: var(--text-3xl); margin: var(--space-2) 0; }
  .lede { color: var(--text-secondary); font-size: var(--text-lg); }
  .tabs { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-8); border-bottom: 1px solid var(--border-subtle); padding-bottom: var(--space-3); }
  .tabs button { display: flex; flex-direction: column; align-items: flex-start; padding: 8px 14px; border: 1px solid var(--border-strong); background: var(--bg-primary); border-radius: 10px; cursor: pointer; color: var(--text-secondary); }
  .tabs button strong { font-size: var(--text-sm); }
  .tabs button span { font-family: var(--font-mono); font-size: 10px; color: var(--text-muted); }
  .tabs button.on { background: var(--accent-pk); border-color: var(--accent-pk); color: #fff; }
  .tabs button.on span { color: rgba(255,255,255,0.85); }
  .grp { margin-bottom: var(--space-12); max-width: 820px; display: grid; gap: var(--space-4); }
  .grp h2 { font-size: var(--text-xl); margin: 0; }
  .empty { color: var(--text-muted); max-width: 720px; }
</style>
