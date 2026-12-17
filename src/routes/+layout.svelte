<script>
  // @ts-nocheck
  import 'katex/dist/katex.min.css';
  import '@fontsource-variable/source-serif-4';
  import '@fontsource-variable/inter';
  import '@fontsource-variable/jetbrains-mono';
  import '$lib/styles/theme.css';
  import '../../vendor/explain-core/visual-pmx.css';
  import '../../vendor/explain-core/mirror.css';
  import '$lib/styles/mirror-stats.css';
  import {mirrorHeader,wireMirrorHeader} from '../../vendor/explain-core/mirror.mjs';
  import { resolveLanguage, resolveTheme, languageHref } from '$lib/explain-contract.mjs';
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import { page } from '$app/state';
  import { afterNavigate, replaceState } from '$app/navigation';
  import { onMount, tick } from 'svelte';
  import { canonicalUrl, LICENSE_LABEL, LICENSE_URL, SITE_PATH } from '$lib/site';
  import { language,theme,languageKey,themeKey,persist,read } from '$lib/preferences.js';
  import ecosystem from '$lib/ecosystem.json';
  import {hasEnglish} from '$lib/content/loadChapters';
  let { children }=$props();
  let canonical=$derived(canonicalUrl(page.url.pathname));
  let local=$derived(page.url.pathname.replace(/^\/stats(?=\/|$)/,'').replace(/\/$/,'')||'/');
  let translated=$derived(['/','/game','/tools','/explore','/learn','/practice','/game/survival','/game/cox','/game/roc','/game/power','/tools/contingency','/tools/paired-binary','/tools/means','/chapitres','/exercices','/laboratoires','/outils','/resume','/actualites','/references','/fiches','/glossaire','/a-propos','/parcours/debutant'].includes(local)||local.startsWith('/chapitres/methode/')||(local.startsWith('/chapitres/')&&hasEnglish(local.slice('/chapitres/'.length))));
  const t=(fr,en)=>$language==='en'?en:fr;
  const mirrorBase=SITE_PATH+'/';
  let headerHost=$state();
  let activeSection=$derived(local.startsWith('/game')?'game':local.startsWith('/chapitres')||local.startsWith('/parcours')||local==='/learn'?'learn':local==='/practice'||local.startsWith('/exercices')?'practice':local==='/explore'||local==='/laboratoires'?'explore':local.startsWith('/tools')||local==='/outils'||local==='/resume'?'tools':local==='/actualites'?'news':local==='/references'||local==='/fiches'||local==='/glossaire'||local==='/a-propos'?'resources':'home');
  let headerHtml=$derived(mirrorHeader({base:mirrorBase,brand:'Stats',mark:'St',lang:$language,theme:$theme,active:activeSection,ecosystem}));
  let restore=null;
  function remember(selector){
    restore={selector,menu:headerHost?.querySelector('.mirror-burger')?.getAttribute('aria-expanded')==='true'};
  }
  function closeNavigation(focus=false){
    const burger=headerHost?.querySelector('.mirror-burger');
    headerHost?.querySelectorAll('details[open]').forEach(x=>x.open=false);
    headerHost?.querySelector('#mirror-nav')?.classList.remove('open');
    burger?.setAttribute('aria-expanded','false');
    if(focus)burger?.focus();
  }
  $effect(()=>{
    const root=headerHost,markup=headerHtml;
    if(!root||!markup)return;
    let cancelled=false,dispose;
    tick().then(()=>{
      if(cancelled)return;
      dispose=wireMirrorHeader(root,{
        onLanguage:value=>{if(value===$language)return;remember('[data-mirror-language="'+value+'"]');changeLanguage(value);},
        onTheme:value=>{remember('[data-mirror-action="theme"]');theme.set(value);}
      });
      root.dataset.mirrorReady='true';
      if(restore){
        const {menu,selector}=restore;restore=null;
        if(menu){root.querySelector('#mirror-nav')?.classList.add('open');root.querySelector('.mirror-burger')?.setAttribute('aria-expanded','true');}
        root.querySelector(selector)?.focus({preventScroll:true});
      }
    });
    return()=>{cancelled=true;delete root.dataset.mirrorReady;dispose?.();};
  });
  $effect(()=>{
    if(!headerHost)return;
    const observer=new ResizeObserver(()=>document.documentElement.style.setProperty('--header-h',headerHost.getBoundingClientRect().height+'px'));
    observer.observe(headerHost);return()=>observer.disconnect();
  });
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
    replaceState(url,page.state);
  }
</script>
<svelte:head><title>Stat &amp; Biologie</title><link rel="canonical" href={canonical}/></svelte:head>
<svelte:window onclick={e=>{if(headerHost&&e.target instanceof Node&&!headerHost.contains(e.target))closeNavigation();}} onkeydown={e=>{if(e.key==='Escape'&&headerHost&&!headerHost.contains(document.activeElement))closeNavigation();}} />
<div class="app explain-shell" data-ex-visual="pmx">
  <div class="mirror-header-host" bind:this={headerHost}>{@html headerHtml}</div>
  <main id="main-content" tabindex="-1" class:game-space={local==='/game'||local.startsWith('/game/')} lang={translated?$language:'fr'}>
    {#if !translated&&$language==='en'}<p class="translation-note" lang="en">This page is not yet fully translated into English. <a href={href('/learn')}>Open the bilingual learning space</a>.</p>{/if}
    {@render children()}
  </main>
  <footer>
    <span>{t('Contenu pédagogique original · Licence','Original educational content · License')} <a href={LICENSE_URL} rel="license">{LICENSE_LABEL}</a> · {t('Code MIT','MIT code')}</span>
    <span>Racym Berrah, PharmD · <a href="https://github.com/rberrah/stats/issues/new">{t('Signaler une erreur','Report an issue')}</a></span>
    <span><a href={href('/references')}>{t('Références','References')}</a> · <a href={href('/a-propos')}>{t('À propos (FR)','About (FR)')}</a> · <a href={languageHref('https://rberrah.github.io/',$language)}>{t('Site personnel','Personal website')}</a></span>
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
