<script>
 // @ts-nocheck
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 import chapters,{localizeChapter} from '$lib/content/loadChapters';
 import {localizedTracks,chaptersByTrack} from '$lib/content/tracks';
 import {normalizeTerm} from '$lib/content/glossary.js';
 let query='';
 $: t=(fr,en)=>$language==='en'?en:fr;
 $: tracks=localizedTracks($language);
 $: localized=chapters.map(c=>localizeChapter(c,$language));
 $: filtered=localized.filter(c=>!normalizeTerm(query)||normalizeTerm(c.title+' '+c.description).includes(normalizeTerm(query)));
 $: grouped=chaptersByTrack(filtered);
 const synthese=c=>c.steps.find(s=>/^(à retenir|key points|takeaways|summary)$/i.test(s.title.trim()))?.html??c.steps.at(-1)?.html??'';
</script>
<svelte:head><title>Stats Explain · {t('Fiches de synthèse','Reference sheets')}</title></svelte:head>
<header class="head"><p class="eyebrow">{t('Révision express','Quick review')}</p><h1>{t('Fiches de synthèse','Reference sheets')}</h1>
<p class="lede">{t('Une fiche par cours, générée à partir du chapitre dans la langue choisie.','One sheet per course, generated from the chapter in the selected language.')}</p>
<label for="sheet-search">{t('Rechercher une fiche','Search reference sheets')}</label>
<input id="sheet-search" class="search" type="search" placeholder={t('Ex. moyenne, corrélation, χ²','E.g. mean, correlation, χ²')} bind:value={query}/></header>
<p aria-live="polite">{filtered.length} / {chapters.length} {t('fiches','sheets')}</p>
{#each tracks as track (track.id)}
 {@const list=grouped[track.id]??[]}
 {#if list.length}<details class="sec" open style={'--accent:'+track.accent}>
 <summary><span class="slabel">{track.label}</span> {track.title} <span class="scount">· {list.length}</span></summary>
 <div class="fiches">{#each list as c (c.slug)}<article class="fiche" lang={c.contentLanguage}>
 <div class="ftop"><a class="ftitle" href={base+'/chapitres/'+c.slug+'/?lang='+$language}>{c.title}</a><span class="meta">{c.duration}</span></div>
 <p class="fdesc">{c.description}</p><p class="flabel">{t('À retenir','Key points')}</p><div class="synth">{@html synthese(c)}</div>
 <a class="golink" href={base+'/chapitres/'+c.slug+'/?lang='+$language}>{t('Ouvrir le cours','Open course')} →</a>
 </article>{/each}</div></details>{/if}
{/each}
{#if !filtered.length}<p>{t('Aucune fiche correspondante.','No matching reference sheet.')}</p>{/if}
<style>
  .head { max-width: 760px; margin-bottom: var(--space-8); }
  h1 { font-size: var(--text-3xl); margin: var(--space-2) 0; }
  .lede { color: var(--text-secondary); font-size: var(--text-lg); }
  .search { width: 100%; margin-top: var(--space-4); padding: var(--space-3) var(--space-4); border: 1px solid var(--border-strong); border-radius: var(--radius); background: var(--bg-tertiary); color: var(--text-primary); font-size: var(--text-base); }

  .sec { margin-bottom: var(--space-6); border-left: 3px solid var(--accent); padding-left: var(--space-4); }
  summary { cursor: pointer; }
  .sec > summary { font-size: var(--text-xl); font-weight: 700; padding: var(--space-2) 0; }
  .slabel { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent); }
  .scount { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); font-weight: 400; }

  .fiches { display: grid; gap: var(--space-4); grid-template-columns: repeat(auto-fill, minmax(min(100%,380px), 1fr)); align-items: start; margin-top: var(--space-4); }
  .fiche { border: 1px solid var(--border-subtle); border-top: 4px solid var(--accent); border-radius: 10px; padding: var(--space-5); background: var(--bg-tertiary); box-shadow: 0 2px 6px rgba(0,0,0,0.04); }
  .ftop { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-3); }
  .synth {overflow-wrap:anywhere;min-width:0} .synth :global(.math-rendered){overflow-x:auto}
  .ftitle {overflow-wrap:anywhere;min-width:0; font-family: var(--font-heading); font-weight: 700; font-size: var(--text-lg); color: var(--text-primary); text-decoration: none; line-height: 1.2; }
  .ftitle:hover { color: var(--accent-pk); }
  .meta { font-family: var(--font-mono); font-size: 9px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.04em; text-align: right; }
  .fdesc { color: var(--text-secondary); font-size: var(--text-sm); font-style: italic; margin: var(--space-2) 0 var(--space-3); }
  .flabel { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent); font-weight: 700; margin: 0 0 var(--space-2); padding-top: var(--space-2); border-top: 1px solid var(--border-subtle); }
  .synth :global(ul) { margin: 0; padding-left: 1.15em; }
  .synth :global(li) { font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-2); }
  .synth :global(li strong), .synth :global(strong) { color: var(--text-primary); }
  .synth :global(p) { font-size: var(--text-sm); color: var(--text-secondary); margin: 0 0 var(--space-2); }
  .golink { display: inline-block; margin-top: var(--space-3); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--accent-pk); text-decoration: none; }
  .golink:hover { text-decoration: underline; }
</style>
