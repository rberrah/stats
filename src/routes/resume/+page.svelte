<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {language} from '$lib/preferences.js';
  import ChoixTest from '$lib/components/ui/ChoixTest.svelte';
  import {chooserLeaves} from '$lib/content/choixTest.js';
  import chapters,{localizeChapter} from '$lib/content/loadChapters';
  $: t=(fr,en)=>$language==='en'?en:fr;
  $: table=chooserLeaves($language);
  const chapterLabel=(slug,lang)=>localizeChapter(chapters.find(c=>c.slug===slug),lang);
</script>
<header class="head">
  <p class="eyebrow">{t('Résumé','Reference')}</p>
  <h1>{t('Quel test choisir ?','Which statistical test?')}</h1>
  <p class="lede">{t('Précisez la question, le contraste et le plan. L’assistant propose une méthode candidate et ses hypothèses ; il ne valide pas automatiquement votre analyse.','Specify the question, contrast and design. This assistant suggests a candidate method and assumptions; it does not automatically validate your analysis.')}</p>
</header>
<section class="tool"><ChoixTest toolMode={true}/></section>
<section class="ref">
  <h2>{t('Tableau de référence','Reference table')}</h2>
  <div class="scroll" role="region" tabindex="0" aria-label={t('Tableau des méthodes statistiques','Table of statistical methods')}>
    <table><thead><tr><th>{t('Méthode','Method')}</th><th>{t('Hypothèses et interprétation','Assumptions and interpretation')}</th><th>{t('Cours','Courses')}</th></tr></thead>
      <tbody>{#each table as r (r.id)}<tr><td class="test">{r.result}</td><td>{r.detail}</td><td>{#each r.liens as l}{@const chapter=chapterLabel(l.slug,$language)}<div><a href={base+'/chapitres/'+l.slug+'/?lang='+$language} lang={chapter?.contentLanguage??$language}>{chapter?.title??l.label}{#if $language==='en'&&chapter?.contentLanguage==='fr'} (FR){/if}</a></div>{/each}</td></tr>{/each}</tbody>
    </table>
  </div>
</section>
<style>
  .head { max-width: 760px; margin-bottom: var(--space-6); }
  .eyebrow { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent-pk); margin: 0 0 var(--space-2); }
  h1 { font-size: var(--text-3xl); margin: 0 0 var(--space-3); }
  .lede { color: var(--text-secondary); font-size: var(--text-lg); line-height: 1.6; }
  .tool { max-width: 720px; margin-bottom: var(--space-12); }
  .ref { max-width: 900px; }
  .ref h2 { font-size: var(--text-xl); margin: 0 0 var(--space-4); }
  .scroll { overflow-x: auto; max-width:100%; }
  table { min-width:560px; width: 100%; border-collapse: collapse; font-size: var(--text-sm); }
  th, td { border-bottom: 1px solid var(--border-subtle); padding: var(--space-2) var(--space-3); text-align: left; vertical-align: top; }
  thead th { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); }
  .test { font-weight: 600; }
  td a { color: var(--accent-pk); text-decoration: none; font-weight: 700; font-size: var(--text-sm); }
  td a:hover { filter: brightness(1.1); }
</style>
