<script>
  // @ts-nocheck
  import Learn from '../learn/+page.svelte';
  import chapters,{localizeChapter,hasEnglish} from '$lib/content/loadChapters';
  import {language} from '$lib/preferences.js';
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import {partitionChapters} from '$lib/content/curriculum.js';
  const {core,reference}=partitionChapters(chapters);
  const sections=[["section-A","Proportions","Proportions"],["section-B","Moyennes et variances","Means and variances"],["section-C","Corrélation et régression","Correlation and regression"],["section-D","Méthodes non paramétriques","Nonparametric methods"],["section-E","Choix et conditions des tests","Test selection and assumptions"],["section-F","Fondements de l’inférence","Foundations of inference"],["section-G","Épidémiologie clinique","Clinical epidemiology"]];
  const translatedCount=chapters.filter(c=>hasEnglish(c.slug)).length;
  const t=(fr,en)=>$language==='en'?en:fr;
</script>
<Learn/>
<section id="catalogue-fr">
  <p class="eyebrow">{t('Cours détaillés','Full chapters')}</p>
  <h2>{t('Catalogue des chapitres','Chapter catalogue')}</h2>
  <p>{t('Le parcours recommandé figure ci-dessus. Les sujets ci-dessous sont classés par usage pédagogique ; leur présence ne signifie pas qu’ils ont tous été qualifiés.','The recommended path appears above. Topics below are grouped by educational use; inclusion does not imply they have all been qualified.')}</p>
  <p>{t('Les mêmes chapitres et adresses dans les deux langues. Chapitres traduits :','The same chapters and URLs in both languages. Translated chapters:')} {translatedCount} / {chapters.length}.</p>
  <h3>{t('Cours à conserver ou approfondir','Courses to retain or deepen')} ({core.length})</h3>
  {#each sections as [track,fr,en]}{@const items=core.filter(c=>c.track===track)}
    {#if items.length}<section class="card section-catalogue"><h4>{t(fr,en)}</h4><ol>{#each items as c}{@const localized=localizeChapter(c,$language)}<li><a href={base+'/chapitres/'+c.slug+'/?lang='+$language} lang={localized.contentLanguage}>{localized.title}</a><span class="duration">{c.duration}</span></li>{/each}</ol></section>{/if}
  {/each}
  <details class="card section-catalogue" id="reference-chapters">
    <summary>{t('Références et approfondissements à regrouper','References and complementary topics to consolidate')} ({reference.length})</summary>
    <p>{t('Ces chapitres restent accessibles à leur adresse d’origine. Ils complètent le parcours et ne constituent pas une progression obligatoire.','These chapters remain accessible at their original URLs. They complement the path rather than forming mandatory progression.')}</p>
    {#each sections as [track,fr,en]}{@const items=reference.filter(c=>c.track===track)}
      {#if items.length}<h4>{t(fr,en)}</h4><ol>{#each items as c}{@const localized=localizeChapter(c,$language)}<li><a href={base+'/chapitres/'+c.slug+'/?lang='+$language} lang={localized.contentLanguage}>{localized.title}</a><span class="duration">{c.duration}</span></li>{/each}</ol>{/if}
    {/each}
  </details>
  {#if chapters.some(c=>!sections.some(s=>s[0]===c.track))}
    <section class="card"><h3>{t('Autres chapitres','Other chapters')}</h3><ul>{#each chapters.filter(c=>!sections.some(s=>s[0]===c.track)) as c}{@const localized=localizeChapter(c,$language)}<li><a lang={localized.contentLanguage} href={base+'/chapitres/'+c.slug+'/?lang='+$language}>{localized.title}</a></li>{/each}</ul></section>
  {/if}
</section>
<style>.section-catalogue{margin:1rem 0}.section-catalogue li{padding:.35rem 0;overflow-wrap:anywhere}.duration{display:inline-block;margin-left:.6rem;font-size:var(--text-sm);color:var(--text-muted)}summary{cursor:pointer;min-height:44px;font-weight:600}h4{font-size:var(--text-base)}</style>
