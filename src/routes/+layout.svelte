<script>
  // @ts-nocheck
  import 'katex/dist/katex.min.css';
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
  let translated=$derived(['/','/game','/tools','/explore','/learn','/practice'].includes(local));
  const t=(fr,en)=>$language==='en'?en:fr;
  const spaces=SPACES.map(id=>({...manifest.spaces.find(s=>s.id===id),label:LABELS[id]}));
  const space=id=>spaces.find(s=>s.id===id);
  let menuOpen=$state(false),navigation=$state(),burger=$state();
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
  <header class="stats-header" data-testid="site-header">
    <div class="brand"><a class="logo" href={href('/')}><span class="mark" aria-hidden="true">St</span><span class="word">Stats <em>Explain</em></span></a><span class="muted">Stat &amp; Biologie</span></div>
    <button class="burger" bind:this={burger} type="button" aria-expanded={menuOpen} aria-controls="site-nav" onclick={()=>menuOpen=!menuOpen}><span class="burger-bars" aria-hidden="true"><i></i><i></i><i></i></span>Menu</button>
    <nav id="site-nav" bind:this={navigation} class:open={menuOpen} aria-label={t('Navigation principale','Main navigation')}>
      <details name="stats-nav"><summary>{t('Écosystème','Ecosystem')}</summary><div class="dropdown">{#each ecosystem as item}<a href={external(item)} aria-current={item.key==='stats'?'page':undefined} onclick={closeNavigation}>{item[$language]}</a>{/each}</div></details>
      <details name="stats-nav"><summary>{t('Apprendre','Learn')}</summary><div class="dropdown">
        {#each ['game','learn','practice'] as id}{@const s=space(id)}<a href={href(s.route)} aria-current={active(s.route)?'page':undefined} onclick={closeNavigation}>{id==='learn'?t('Cours','Courses'):s.label[$language]}</a>{/each}
        <a href={href('/chapitres')} onclick={closeNavigation}>{t('Cours détaillés','Full courses (FR)')}</a>
        <a href={href('/exercices')} onclick={closeNavigation}>{t('Banque d’exercices','Full exercise bank (FR)')}</a>
      </div></details>
      {#each ['tools','explore'] as id}{@const s=space(id)}<a href={href(s.route)} aria-current={active(s.route)?'page':undefined} onclick={closeNavigation}>{s.label[$language]}</a>{/each}
      <details name="stats-nav"><summary>{t('Ressources','Resources')}</summary><div class="dropdown">{#each resources.filter(r=>!['/chapitres','/exercices'].includes(r[0])) as [path,fr,en]}<a href={href(path)} onclick={closeNavigation}>{t(fr,en)}{#if $language==='en'} <small>(FR)</small>{/if}</a>{/each}<a href={languageHref('https://rberrah.github.io/',$language)} onclick={closeNavigation}>{t('Portail','Main portal')}</a><a href={languageHref('https://rberrah.github.io/tools/',$language)} onclick={closeNavigation}>{t('Catalogue des outils','Tools catalog')}</a></div></details>
    </nav>
    <div class="preferences">
      <label>{t('Langue','Language')} <select aria-label={t('Langue','Language')} value={$language} onchange={e=>changeLanguage(e.currentTarget.value)}><option value="fr">FR</option><option value="en">EN</option></select></label>
      <label>{t('Thème','Theme')} <select aria-label={t('Thème','Theme')} bind:value={$theme}><option value="system">{t('Système','System')}</option><option value="light">{t('Clair','Light')}</option><option value="dark">{t('Sombre','Dark')}</option></select></label>
    </div>
  </header>
  <main id="main-content" lang={translated?$language:'fr'}>
    {#if !translated&&$language==='en'}<p class="translation-note" lang="en">This existing course or exercise is currently available in French only. <a href={href('/learn')}>Open the bilingual learning space</a>.</p>{/if}
    {@render children()}
  </main>
  <footer>
    <span>{t('Contenu pédagogique original · Licence','Original educational content · License')} <a href={LICENSE_URL} rel="license">{LICENSE_LABEL}</a> · {t('Code MIT','MIT code')}</span>
    <span>Racym Berrah, PharmD · <a href="https://github.com/rberrah/stats/issues/new">{t('Signaler une erreur','Report an issue')}</a></span>
    <span>{t('Support pédagogique, pas un outil de décision clinique.','Educational resource, not a clinical decision tool.')}</span>
  </footer>
</div>
<style>
  .app{min-height:100vh;display:flex;flex-direction:column}
  main{flex:1;width:100%;max-width:var(--maxw);margin:auto;padding:2rem 1.5rem 4rem}
  footer{display:grid;gap:.3rem;text-align:center;padding:1.5rem;background:var(--bg-secondary);color:var(--text-secondary);font-size:.875rem}
  .translation-note{padding:.75rem;border:1px solid var(--border-strong);border-radius:6px}
  @media(max-width:760px){main{padding:1rem .85rem 3rem}}
</style>
