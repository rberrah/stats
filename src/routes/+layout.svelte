<script>
  // @ts-nocheck
  import 'katex/dist/katex.min.css';
  import '$lib/styles/theme.css';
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
  let translated=$derived(['/','/game','/game/survival','/game/cox','/game/roc','/game/power','/tools','/explore','/learn','/practice'].includes(local));
  const t=(fr,en)=>$language==='en'?en:fr;
  const spaces=[['/game','Game','Game'],['/learn','Apprendre','Learn'],['/practice','Exercices','Practice'],['/tools','Outils','Tools'],['/explore','Illustrations','Explore']];
  const resources=[['/chapitres','Cours détaillés','Full courses'],['/exercices','Banque d’exercices','Full exercise bank'],['/resume','Choisir un test','Choose a test'],['/fiches','Fiches','Reference sheets'],['/glossaire','Glossaire','Glossary'],['/references','Références','References'],['/a-propos','À propos','About']];
  const legacy=href=>!['/','/game','/game/survival','/game/cox','/game/roc','/game/power','/tools','/explore','/learn','/practice'].includes(href);
  const href=path=>base+path.replace(/\/$/,'')+'/?lang='+$language;
  let mounted=$state(false);
  onMount(()=>{
    const explicit=new URL(location.href).searchParams.get('lang');
    const saved=read(languageKey), savedTheme=read(themeKey);
    language.set(['fr','en'].includes(explicit)?explicit:['fr','en'].includes(saved)?saved:'fr');
    theme.set(['light','dark','system'].includes(savedTheme)?savedTheme:'system');
    mounted=true;
  });
  $effect(()=>{
    if(mounted){
      document.documentElement.lang=$language;
      document.documentElement.dataset.theme=$theme;
      persist(languageKey,$language);persist(themeKey,$theme);
    }
  });
  afterNavigate(()=>{const explicit=new URL(location.href).searchParams.get('lang');if(['fr','en'].includes(explicit))language.set(explicit);});
  function changeLanguage(value){
    language.set(value);
    const url=new URL(location.href);url.searchParams.set('lang',value);
    replaceState(url,$page.state);
  }
  function closeMenu(e){if(e.key==='Escape'){const menu=e.currentTarget;if(menu.open){menu.open=false;menu.querySelector('summary')?.focus();e.stopPropagation();}}}
  function external(item){return item.localized?item.url+'?lang='+$language:item.url;}
</script>
<svelte:head><title>Stat &amp; Biologie</title><link rel="canonical" href={canonical}/></svelte:head>
<a class="skip-link" href="#main-content">{t('Aller au contenu','Skip to content')}</a>
<div class="app">
  <header>
    <div class="brand"><a class="logo" href={href('/')}>Stat &amp; Biologie <span class="muted">· Stats Explain</span></a><a href="https://rberrah.github.io/">{t('Portail','Main portal')}</a></div>
    <nav aria-label={t('Navigation principale','Main navigation')}>
      <details onkeydown={closeMenu}><summary>{t('Écosystème','Ecosystem')}</summary><div class="dropdown">{#each ecosystem as item}<a href={external(item)} aria-current={item.key==='stats'?'page':undefined}>{item[$language]}</a>{/each}</div></details>
      {#each spaces as [path,fr,en]}<a href={href(path)} aria-current={local===path||local.startsWith(path+'/')?'page':undefined}>{t(fr,en)}{#if $language==='en'&&legacy(path)} <small>(FR)</small>{/if}</a>{/each}
      <details onkeydown={closeMenu}><summary>{t('Ressources','Resources')}</summary><div class="dropdown">{#each resources as [path,fr,en]}<a href={href(path)}>{t(fr,en)}{#if $language==='en'} <small>(FR)</small>{/if}</a>{/each}</div></details>
    </nav>
    <div class="preferences">
      <label>{t('Langue','Language')} <select aria-label={t('Langue','Language')} value={$language} onchange={e=>changeLanguage(e.currentTarget.value)}><option value="fr">FR</option><option value="en">EN</option></select></label>
      <label>{t('Thème','Theme')} <select aria-label={t('Thème','Theme')} bind:value={$theme}><option value="system">{t('Système','System')}</option><option value="light">{t('Clair','Light')}</option><option value="dark">{t('Sombre','Dark')}</option></select></label>
    </div>
  </header>
  <main id="main-content" class:game-space={local==='/game'||local.startsWith('/game/')} lang={translated?$language:'fr'}>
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
  header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem;padding:.7rem 1.25rem;background:var(--bg-tertiary);border-bottom:1px solid var(--border-subtle)}
  .brand,.preferences,nav{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}
  .brand a,.logo,nav a{font-weight:600;text-decoration:none}
  .logo{color:var(--text-primary)}
  nav a,summary{display:block;color:var(--text-primary);padding:.6rem;border-radius:6px;min-height:44px;font-size:.95rem;cursor:pointer}
  nav a:hover,summary:hover,nav a[aria-current]{background:var(--bg-secondary);color:var(--accent-pk)}
  details{position:relative}summary{display:list-item}
  .dropdown{position:absolute;top:100%;left:0;min-width:220px;z-index:20;background:var(--bg-tertiary);border:1px solid var(--border-strong);border-radius:8px;padding:.3rem}
  .preferences label{font-size:.875rem;display:flex;align-items:center;gap:.3rem}
  select{font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:5px;padding:.45rem;min-height:44px}
  main{flex:1;width:100%;max-width:var(--maxw);margin:auto;padding:2rem 1.5rem 4rem}
  footer{display:grid;gap:.3rem;text-align:center;padding:1.5rem;background:var(--bg-secondary);color:var(--text-secondary);font-size:.875rem}
  .translation-note{padding:.75rem;border:1px solid var(--border-strong);border-radius:6px}
  @media(max-width:760px){header{align-items:flex-start;padding:.75rem;flex-direction:column}nav{gap:.15rem}.dropdown{position:static;min-width:0}main{padding:1rem .85rem 3rem}}
</style>
