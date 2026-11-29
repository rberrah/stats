<script>
  // @ts-nocheck
  import 'katex/dist/katex.min.css';
  import '@fontsource-variable/source-serif-4';
  import '@fontsource-variable/inter';
  import '@fontsource-variable/jetbrains-mono';
  import '$lib/styles/theme.css';
  import '$lib/styles/common-header.css';
  import { resolveLanguage, resolveTheme, languageHref, SPACES, LABELS } from '$lib/explain-contract.mjs';
  import manifest from '$lib/platform.json';
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { afterNavigate, replaceState } from '$app/navigation';
  import { onMount } from 'svelte';
  import { canonicalUrl, NAV_LINKS, LICENSE_LABEL, LICENSE_URL } from '$lib/site';
  import { language,theme,languageKey,themeKey,persist,read } from '$lib/preferences.js';
  import ecosystem from '$lib/ecosystem.json';
  let { children }=$props();
  let canonical=$derived(canonicalUrl($page.url.pathname));
  let local=$derived($page.url.pathname.replace(/^\/stats(?=\/|$)/,'').replace(/\/$/,'')||'/');
  let translated=$derived(['/','/game','/tools','/explore','/learn','/practice','/game/survival','/game/cox','/game/roc','/game/power','/tools/contingency','/tools/paired-binary','/tools/means'].includes(local));
  const t=(fr,en)=>$language==='en'?en:fr;
  const spaces=SPACES.map(id=>({...manifest.spaces.find(s=>s.id===id),label:LABELS[id]}));
  const space=id=>spaces.find(s=>s.id===id);
  let menuOpen=$state(false),navigation=$state(),burger=$state(),headerElement=$state();
  const themeLabels={system:['Thème : système','Theme: system'],light:['Thème : clair','Theme: light'],dark:['Thème : sombre','Theme: dark']};
  function cycleTheme(){theme.set($theme==='system'?'light':$theme==='light'?'dark':'system');}
  $effect(()=>{if(!headerElement)return;const observer=new ResizeObserver(()=>document.documentElement.style.setProperty('--header-h',headerElement.getBoundingClientRect().height+'px'));observer.observe(headerElement);return()=>observer.disconnect();});
  function closeNavigation(){menuOpen=false;navigation?.querySelectorAll('details[open]').forEach(x=>x.open=false);}
  function handleEscape(e){if(e.key!=='Escape')return;const summary=navigation?.querySelector('details[open] summary');if(summary){navigation.querySelectorAll('details[open]').forEach(x=>x.open=false);summary.focus();}else if(menuOpen){menuOpen=false;burger?.focus();}}
  const active=path=>local===path.replace(/\/$/,'')||local.startsWith(path.replace(/\/$/,'')+'/');
  const resources=[['/chapitres','Cours détaillés','Full courses'],['/exercices','Banque d’exercices','Full exercise bank'],['/resume','Choisir un test','Choose a test'],['/fiches','Fiches','Reference sheets'],['/glossaire','Glossaire','Glossary'],['/references','Références','References'],['/a-propos','À propos','About']];
  const legacy=href=>!['/','/game','/tools','/explore','/learn','/practice'].includes(href);
  const href=path=>base+path.replace(/\/$/,'')+'/?lang='+$language;
  let mounted=$state(false);
  onMount(()=>{
    language.set(resolveLanguage({search:location.search,stored:read(languageKey)}));
    theme.set(resolveTheme(read(themeKey)));
    mounted=true;
  });
  $effect(()=>{
    if(mounted){
      document.documentElement.lang=$language;
      document.documentElement.dataset.theme=$theme;
      persist(languageKey,$language);persist(themeKey,$theme);
    }
  });
  afterNavigate(()=>{const explicit=new URL(location.href).searchParams.get('lang');if(['fr','en'].includes(explicit))language.set(explicit);closeNavigation();});
  function changeLanguage(value){
    language.set(value);
    const url=new URL(location.href);url.searchParams.set('lang',value);
    replaceState(url,$page.state);
  }
  function external(item){return item.localized?languageHref(item.url,$language):item.url;}
</script>
<svelte:head><title>Stat &amp; Biologie</title><link rel="canonical" href={canonical}/></svelte:head>
<svelte:window onkeydown={handleEscape} onclick={e=>{if(navigation&&e.target instanceof Node&&!navigation.contains(e.target)&&!burger?.contains(e.target))closeNavigation();}} />
<a class="skip-link" href="#main-content">{t('Aller au contenu','Skip to content')}</a>
<div class="app">
  <header class="stats-header" bind:this={headerElement} data-testid="site-header">
    <div class="brand"><a class="logo" href={href('/')}><span class="mark" aria-hidden="true">St</span><span class="word">Stats <em>Explain</em></span></a></div>
    <button class="burger" bind:this={burger} type="button" aria-label="Menu" aria-expanded={menuOpen} aria-controls="site-nav" onclick={()=>menuOpen=!menuOpen}><span class="burger-bars" aria-hidden="true"><i></i><i></i><i></i></span></button>
    <nav id="site-nav" bind:this={navigation} class:open={menuOpen} aria-label={t('Navigation principale','Main navigation')}>
      <details name="stats-nav" data-testid="goal-learn"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15"/></svg>{t('Apprendre','Learn')}</summary><div class="dropdown">
        {#each ['game','learn','practice'] as id}{@const s=space(id)}<a href={href(s.route)} aria-current={active(s.route)?'page':undefined} onclick={closeNavigation}>{id==='learn'?t('Cours','Courses'):s.label[$language]}</a>{/each}
        <a href={href('/chapitres')} onclick={closeNavigation}>{t('Cours détaillés','Full courses (FR)')}</a>
        <a href={href('/exercices')} onclick={closeNavigation}>{t('Banque d’exercices','Full exercise bank (FR)')}</a>
      </div></details>
      <details name="stats-nav" data-testid="goal-explore"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>{t('Explorer','Explore')}</summary><div class="dropdown"><a href={href('/explore')} aria-current={active('/explore')?'page':undefined} onclick={closeNavigation}>{t('Illustrations interactives','Interactive explorations')}</a></div></details>
      <details name="stats-nav" data-testid="goal-tools"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V4m0 16h16M8 16l4-7 4 3 4-6"/></svg>{t('Outils','Tools')}</summary><div class="dropdown"><a href={href('/tools')} aria-current={active('/tools')?'page':undefined} onclick={closeNavigation}>{t('Outils statistiques','Statistical tools')}</a><a href={href('/resume')} onclick={closeNavigation}>{t('Choisir un test','Choose a test (FR)')}</a></div></details>
      <details name="stats-nav" data-testid="goal-ecosystem"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h4v16H3zM10 4h4v16h-4zM17 5l4-1 3 15-4 1z"/></svg>{t('Écosystème','Ecosystem')}</summary><div class="dropdown">{#each ecosystem as item}<a href={external(item)} aria-current={item.key==='stats'?'page':undefined} onclick={closeNavigation}>{item[$language]}</a>{/each}</div></details>
      <details name="stats-nav" data-testid="goal-resources"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/></svg>{t('Ressources','Resources')}</summary><div class="dropdown">{#each resources.filter(r=>!['/chapitres','/exercices','/resume'].includes(r[0])) as [path,fr,en]}<a href={href(path)} onclick={closeNavigation}>{t(fr,en)}{#if $language==='en'} <small>(FR)</small>{/if}</a>{/each}<a href={languageHref('https://rberrah.github.io/',$language)} onclick={closeNavigation}>{t('Portail','Main portal')}</a><a href={languageHref('https://rberrah.github.io/tools/',$language)} onclick={closeNavigation}>{t('Catalogue des outils','Tools catalog')}</a></div></details>
    </nav>
    <div class="preferences">
      <div class="language-toggle" role="group" aria-label={t('Langue','Language')}>{#each ['en','fr'] as option}<button type="button" lang={option} aria-pressed={$language===option} onclick={()=>changeLanguage(option)}>{option.toUpperCase()}</button>{/each}</div>
      <button class="theme-toggle" type="button" data-theme-mode={$theme} aria-label={t(...themeLabels[$theme])} title={t(...themeLabels[$theme])} onclick={cycleTheme}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{#if $theme==='system'}<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 20h8"/>{:else if $theme==='light'}<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>{:else}<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z"/>{/if}</svg>
      </button>
    </div>
  </header>
  <main id="main-content" class:game-space={local==='/game'||local.startsWith('/game/')} lang={translated?$language:'fr'}>
    {#if !translated&&$language==='en'}<p class="translation-note" lang="en">This existing course or exercise is currently available in French only. <a href={href('/learn')}>Open the bilingual learning space</a>.</p>{/if}
    {@render children()}
  </main>
  <footer>
    <span>{t('Contenu pédagogique original · Licence','Original educational content · License')} <a href={LICENSE_URL} rel="license">{LICENSE_LABEL}</a> · {t('Code MIT','MIT code')}</span>
    <span>Racym Berrah, PharmD · <a href="https://github.com/rberrah/stats/issues/new">{t('Signaler une erreur','Report an issue')}</a></span>
    <span><a href={languageHref('https://rberrah.github.io/',$language)}>{t('Site personnel','Personal website')}</a></span>
  </footer>
  <div class="disclaimer" role="note">{t('Support pédagogique, pas un outil de décision clinique.','Educational resource, not a clinical decision tool.')}</div>
</div>
<style>
  .app{min-height:100vh;display:flex;flex-direction:column}
  main{flex:1;width:100%;min-width:0;max-width:var(--maxw);margin:0 auto;padding:var(--space-8) var(--space-6) var(--space-24)}
  footer{display:grid;gap:.25rem;text-align:center;padding:var(--space-8) var(--space-6);background:var(--bg-secondary);color:var(--text-secondary);font-size:var(--text-sm);border-top:1px solid var(--border-subtle)}
  .disclaimer{text-align:center;background:var(--disclaimer-bg);color:var(--disclaimer-text);padding:.5rem 1rem;font:var(--text-xs)/1.6 var(--font-mono)}
  .translation-note{padding:.75rem;border:1px solid var(--border-strong);border-radius:var(--radius)}
  @media(max-width:760px){main{padding:var(--space-6) var(--space-4) var(--space-24)}}
</style>
