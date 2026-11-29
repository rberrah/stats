<script>
  // @ts-nocheck
  import Learn from '../learn/+page.svelte';
  import LegacyChapters from '$lib/components/LegacyChapters.svelte';
  import chapters,{localizeChapter,hasEnglish} from '$lib/content/loadChapters';
  import {language} from '$lib/preferences.js';
  import {base} from '$app/paths';
  const sections=[["section-A","Proportions","Proportions"],["section-B","Moyennes et variances","Means and variances"],["section-C","Corrélation et régression","Correlation and regression"],["section-D","Méthodes non paramétriques","Nonparametric methods"],["section-E","Choix et conditions des tests","Test selection and assumptions"],["section-F","Fondements de l’inférence","Foundations of inference"],["section-G","Épidémiologie clinique","Clinical epidemiology"]];
  const translatedCount=chapters.filter(c=>hasEnglish(c.slug)).length;
  const t=(fr,en)=>$language==='en'?en:fr;
</script>
<Learn/>
<section id="catalogue-fr">
  <p class="eyebrow">{t('Cours détaillés','Full chapters')}</p>
  <h2>{t('Catalogue des chapitres','Chapter catalogue')}</h2>
  <p>{t('Les mêmes chapitres et adresses dans les deux langues. Traduction anglaise intégrale en cours :','The same chapters and URLs in both languages. Full English translation in progress:')} {translatedCount} / {chapters.length}.</p>
  {#each sections as [track,fr,en]}<section class="card section-catalogue"><h3>{t(fr,en)}</h3><ol>
    {#each chapters.filter(c=>c.track===track) as c}{@const localized=localizeChapter(c,$language)}
      <li><a href={base+'/chapitres/'+c.slug+'/?lang='+$language} lang={localized.contentLanguage}>{localized.title}</a>{#if $language==='en'&&!hasEnglish(c.slug)} <small>({t('FR','French only')})</small>{/if}<span class="duration">{c.duration}</span></li>
    {/each}
  </ol></section>{/each}
  {#if chapters.some(c=>!sections.some(s=>s[0]===c.track))}
    <section class="card"><h3>{t('Autres chapitres','Other chapters')}</h3><ul>{#each chapters.filter(c=>!sections.some(s=>s[0]===c.track)) as c}{@const localized=localizeChapter(c,$language)}<li><a lang={localized.contentLanguage} href={base+'/chapitres/'+c.slug+'/?lang='+$language}>{localized.title}</a>{#if $language==='en'&&!hasEnglish(c.slug)} <small>(French only)</small>{/if}</li>{/each}</ul></section>
  {/if}
  <details class="card"><summary>{t('Plan de référence complet (FR)','Original detailed syllabus (French)')}</summary><div lang="fr"><LegacyChapters/></div></details>
</section>
<style>.section-catalogue{margin:1rem 0}.section-catalogue li{padding:.35rem 0;overflow-wrap:anywhere}.duration{display:inline-block;margin-left:.6rem;font-size:var(--text-sm);color:var(--text-muted)}summary{cursor:pointer;min-height:44px}</style>
