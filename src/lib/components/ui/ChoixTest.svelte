<script>
  // @ts-nocheck
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {tick} from 'svelte';
  export let toolMode=false;
  let heading;
  const calculatorLinks={ 'two-prop':['/tools/contingency/','Calculateur 2 × 2','2 × 2 calculator'], fisher:['/tools/contingency/','Calculateur 2 × 2 · choisir Fisher','2 × 2 calculator · select Fisher'], mcnemar:['/tools/paired-binary/','Calculateur apparié','Paired calculator'], welch:['/tools/means/','Calculateur de moyennes indépendantes','Independent means calculator'], 'paired-t':['/tools/means/','Calculateur de moyennes · choisir le plan apparié','Mean calculator · select paired design'], survival:['/game/survival/','Exemple NCCTG · survie','NCCTG example · survival'], cox:['/game/cox/','Exemple NCCTG · Cox','NCCTG example · Cox'], risk:['/game/','Exemple RECOVERY · effets bruts','RECOVERY example · crude effects'], diagnostic:['/game/roc/','Exemple Wisconsin · valeurs prédictives','Wisconsin example · predictive values'], roc:['/game/roc/','Exemple Wisconsin · ROC','Wisconsin example · ROC'] };
  $: calculator=node?.id?calculatorLinks[node.id]:null;
  import {language} from '$lib/preferences.js';
  import {localizedChooser} from '$lib/content/choixTest.js';
  import chapters,{localizeChapter} from '$lib/content/loadChapters';
  let indices=[];
  $: t=(fr,en)=>$language==='en'?en:fr;
  $: stack=indices.reduce((nodes,i)=>[...nodes,nodes.at(-1).options[i].node],[localizedChooser($language)]);
  $: node=stack.at(-1);
  $: crumbs=indices.map((i,k)=>stack[k].options[i].label);
  $: isLeaf=!!node.result;
  async function focusStep(){if(!toolMode)return;await tick();if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:'instant'});}}
  function choose(i){indices=[...indices,i];focusStep();}
  function back(){indices=indices.slice(0,-1);focusStep();}
  function reset(){indices=[];focusStep();}
  function chapterLabel(slug,lang){return localizeChapter(chapters.find(c=>c.slug===slug),lang);}
</script>

<div class="chooser">
  <div class="trail">
    <span class="step">{t('Étape','Step')} {crumbs.length + 1}</span>
    {#each crumbs as c, i}
      <span class="crumb">{c}</span>{#if i < crumbs.length - 1}<span class="sep">›</span>{/if}
    {/each}
    {#if crumbs.length}
      <button class="mini" on:click={back}>{t('← Retour','← Back')}</button>
      <button class="mini" on:click={reset}>{t('Recommencer','Restart')}</button>
    {/if}
  </div>

  {#if !isLeaf}
    {#if toolMode}<h3 class="q" tabindex="-1" bind:this={heading}>{node.q}</h3>{:else}<h3 class="q">{node.q}</h3>{/if}
    <div class="options">
      {#each node.options as opt,i}
        <button class="opt" on:click={() => choose(i)}>
          <span>{opt.label}</span><span class="arrow">→</span>
        </button>
      {/each}
    </div>
  {:else}
    <div class="result">
      <p class="rlabel">{t('Méthode candidate','Candidate method')}</p>
      {#if toolMode}<h3 class="rname" tabindex="-1" bind:this={heading}>{node.result}</h3>{:else}<h3 class="rname">{node.result}</h3>{/if}
      <p class="detail">{node.detail}</p>
      {#if toolMode && calculator}
        <p class="tool-bridge"><a class="btn btn-primary" data-testid="chooser-tool-link" href={base+calculator[0]+'?lang='+$language+(calculator[0].startsWith('/game/')?'#interpret-results':'')}>{t(calculator[1],calculator[2])}</a></p>
        <p class="detail">{t('Le lien ouvre un outil ou un exemple existant, sans transférer de données ni valider votre plan. Vérifiez le plan et les options dans le calculateur.','This opens an existing tool or example without transferring data or validating your design. Check design and options in the calculator.')}</p>
      {/if}
      <div class="liens">
        {#each node.liens as l}
          {@const chapter=chapterLabel(l.slug,$language)}
          <a class="lien" href={base+'/chapitres/'+l.slug+'/?lang='+$language} lang={chapter?.contentLanguage??$language}>{chapter?.title??l.label}{#if $language==='en'&&chapter?.contentLanguage==='fr'} (FR){/if} →</a>
        {/each}
      </div>
      <button class="mini restart" on:click={reset}>{t('↻ Nouveau choix','↻ New choice')}</button>
    </div>
  {/if}
</div>

<style>
  .chooser { border: 1px solid var(--border-subtle); border-radius: 12px; background: var(--bg-tertiary); padding: var(--space-5); }
  .trail { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: var(--space-4); padding-bottom: var(--space-3); border-bottom: 1px solid var(--border-subtle); }
  .step { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 700; color: var(--accent-pk); text-transform: uppercase; letter-spacing: 0.06em; }
  .crumb { font-size: var(--text-xs); background: color-mix(in srgb, var(--accent-pk) 12%, var(--bg-primary)); color: var(--accent-pk); padding: 2px 8px; border-radius: 999px; }
  .sep { color: var(--text-muted); }
  .mini { margin-left: auto; font-family: var(--font-mono); font-size: var(--text-xs); min-height:44px; padding: 3px 10px; border: 1px solid var(--border-strong); background: var(--bg-primary); border-radius: 999px; cursor: pointer; color: var(--text-secondary); }
  .mini + .mini { margin-left: 6px; }
  .q[tabindex],.rname[tabindex]{scroll-margin-top:7rem}.tool-bridge a{white-space:normal;overflow-wrap:anywhere;max-width:100%}
  .q { font-size: var(--text-lg); margin: 0 0 var(--space-4); }
  .options { display: grid; gap: var(--space-2); }
  .opt { display: flex; justify-content: space-between; align-items: center; gap: var(--space-3); min-height:44px; text-align: left; padding: var(--space-3) var(--space-4); border: 1px solid var(--border-strong); background: var(--bg-primary); border-radius: 10px; cursor: pointer; color: var(--text-primary); font-size: var(--text-sm); line-height: 1.4; transition: border-color .15s, background .15s; }
  .opt:hover { border-color: var(--accent-pk); background: color-mix(in srgb, var(--accent-pk) 7%, var(--bg-primary)); }
  .arrow { color: var(--accent-pk); font-weight: 700; }
  .result { text-align: left; }
  .rlabel { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin: 0 0 var(--space-1); }
  .rname { font-size: var(--text-xl); margin: 0 0 var(--space-3); color: var(--accent-pk); }
  .detail { color: var(--text-secondary); font-size: var(--text-sm); line-height: 1.6; margin: 0 0 var(--space-4); }
  .liens { display: flex; flex-wrap: wrap; gap: var(--space-2); }
  .lien { font-family: var(--font-mono); font-size: var(--text-xs); padding: 10px 12px; border-radius: 5px; background: var(--bg-primary); color: var(--accent-pk); border:1px solid var(--border-strong); overflow-wrap:anywhere; text-decoration: none; font-weight: 600; }
  .lien:hover { filter: brightness(1.08); }
  .restart { display: inline-block; margin: var(--space-4) 0 0; margin-left: 0; }
</style>
