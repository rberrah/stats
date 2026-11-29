<script>
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  import topics from '$lib/content/bilingual-basics.json';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
  let lang=$derived($language==='en'?'en':'fr');
</script>
<svelte:head><title>Stats Explain · Learn / Apprendre</title></svelte:head>
<h1>{t('Apprendre la biostatistique','Learn biostatistics')}</h1>
<p>{t('Neuf fiches de méthode bilingues : de la conception d’étude à l’interprétation. Le catalogue détaillé est accessible ci-dessous ; les traductions sont intégrées aux mêmes chapitres.','Nine bilingual methodological primers: from study design to interpretation. Full chapters are available in the catalogue; translations are added to the same chapter pages.')}</p>
<p><a class="btn btn-primary" href={base+'/chapitres/?lang='+lang+'#catalogue-fr'}>{t('Ouvrir tous les chapitres détaillés','Open full chapter catalogue')}</a></p>
<div class="topics">
{#each topics as topic}
  <section class="card" id={topic.id}><h2>{topic[$language==='en'?'en':'fr'][0]}</h2><p>{topic[$language==='en'?'en':'fr'][1]}</p>
    <p><a href={base+'/chapitres/methode/'+topic.id+'/?lang='+lang}>{t('Lire la fiche','Read primer')}</a> · <a href={base+'/practice/?lang='+lang+'#'+topic.id}>{t('Exercice associé','Related exercise')}</a>{#if topic.id==='power'} · <a href={base+'/game/power/?lang='+lang}>{t('Cas publié','Published case')}</a>{:else if topic.id==='diagnostic'} · <a href={base+'/game/roc/?lang='+lang}>{t('Cas publié','Published case')}</a>{:else if topic.id==='regression'} · <a href={base+'/game/cox/?lang='+lang}>{t('Cas publié','Published case')}</a>{:else if topic.id==='survival'} · <a href={base+'/game/survival/?lang='+lang}>{t('Cas publié','Published case')}</a>{/if}</p>
  </section>
{/each}
</div>
<p><a href={base+'/game/?lang='+lang}>{t('Appliquer sur l’étude RECOVERY','Apply to the RECOVERY trial')}</a></p>
<style>.topics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:1rem}.card h2{margin-top:0;font-size:1.35rem}.card{scroll-margin:1rem}</style>
