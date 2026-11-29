<script>
  // @ts-nocheck
  import Learn from '../learn/+page.svelte';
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
  <section class="card"><p class="eyebrow">{t('Parcours prioritaire · analyse biomédicale','Priority learning path · biomedical analysis')}</p><h3>{t('Interpréter l’effet d’une intervention','Interpret an intervention effect')}</h3><p>{t('Commencez par le cours sur les mesures d’effet, puis analysez le dossier RECOVERY. Les autres chapitres restent accessibles ci-dessous comme références et approfondissements.','Start with the effect-measures course, then work through RECOVERY. The other chapters remain accessible below for reference and deeper study.')}</p><p><a href={base+'/chapitres/g-2-risque-relatif-odds-ratio/?lang='+$language}>{t('Cours : RR, OR et NNT','Course: RR, OR and NNT')}</a> · <a href={base+'/exercices/?lang='+$language+'#recovery-reasoning'}>{t('Exercice : raisonnement','Exercise: reasoning')}</a> · <a href={base+'/game/?lang='+$language+'#recovery-study'}>Game RECOVERY</a> · <a href={base+'/tools/contingency/?lang='+$language}>{t('Outil 2 × 2','2×2 tool')}</a></p></section>
  <p>{t('Les mêmes chapitres et adresses dans les deux langues. Chapitres traduits :','The same chapters and URLs in both languages. Translated chapters:')} {translatedCount} / {chapters.length}.</p>
  {#each sections as [track,fr,en]}<section class="card section-catalogue"><h3>{t(fr,en)}</h3><ol>
    {#each chapters.filter(c=>c.track===track) as c}{@const localized=localizeChapter(c,$language)}
      <li><a href={base+'/chapitres/'+c.slug+'/?lang='+$language} lang={localized.contentLanguage}>{localized.title}</a>{#if $language==='en'&&!hasEnglish(c.slug)} <small>({t('FR','French only')})</small>{/if}<span class="duration">{c.duration}</span></li>
    {/each}
  </ol></section>{/each}
  {#if chapters.some(c=>!sections.some(s=>s[0]===c.track))}
    <section class="card"><h3>{t('Autres chapitres','Other chapters')}</h3><ul>{#each chapters.filter(c=>!sections.some(s=>s[0]===c.track)) as c}{@const localized=localizeChapter(c,$language)}<li><a lang={localized.contentLanguage} href={base+'/chapitres/'+c.slug+'/?lang='+$language}>{localized.title}</a>{#if $language==='en'&&!hasEnglish(c.slug)} <small>(French only)</small>{/if}</li>{/each}</ul></section>
  {/if}
</section>
<style>.section-catalogue{margin:1rem 0}.section-catalogue li{padding:.35rem 0;overflow-wrap:anywhere}.duration{display:inline-block;margin-left:.6rem;font-size:var(--text-sm);color:var(--text-muted)}</style>
