<script>
 import {onMount} from 'svelte';
 import {page} from '$app/stores';
 import {language} from '$lib/preferences.js';
 import {searchGlossary,normalizeTerm} from '$lib/content/glossary.js';
 let query='',initial='';
 onMount(()=>{initial=$page.url.searchParams.get('q')??'';query=initial;});
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 $: filtered=searchGlossary(query,$language);
</script>
<svelte:head><title>Stats Explain · {t('Glossaire','Glossary')}</title></svelte:head>
<header class="head"><p class="eyebrow">{t('Définitions','Definitions')}</p><h1>{t('Glossaire','Glossary')}</h1>
<label for="glossary-search">{t('Rechercher un terme','Search for a term')}</label>
<input id="glossary-search" class="search" type="search" placeholder={t('Ex. intervalle de confiance','E.g. confidence interval')} bind:value={query}/></header>
<div class="list">
{#each filtered as g (g.key)}<article class="entry" class:hi={!!initial&&g.aliases.some(a=>normalizeTerm(a)===normalizeTerm(initial))}><h2>{g.term}</h2><p>{g.def}</p></article>
{:else}<p class="empty">{t('Aucun terme ne correspond à','No matching term for')} « {query} ».</p>{/each}
</div>
<style>
  .head { max-width: 640px; margin-bottom: var(--space-8); }
  h1 { font-size: var(--text-3xl); margin: var(--space-2) 0 var(--space-4); }
  .search { width: 100%; padding: var(--space-3) var(--space-4); border: 1px solid var(--border-strong); border-radius: var(--radius); background: var(--bg-tertiary); color: var(--text-primary); font-size: var(--text-base); }
  .list { display: grid; gap: var(--space-3); max-width: 760px; }
  .entry { border: 1px solid var(--border-subtle); border-left: 3px solid var(--accent-pk); border-radius: var(--radius); padding: var(--space-4); background: var(--bg-tertiary); }
  .entry.hi { border-left-color: var(--accent-ai); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent-ai) 25%, transparent); }
  .entry h2 { font-size: var(--text-lg); margin: 0 0 var(--space-2); }
  .entry p { margin: 0; color: var(--text-secondary); font-size: var(--text-sm); line-height: 1.6; }
  .empty { color: var(--text-muted); }
</style>
