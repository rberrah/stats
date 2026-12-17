<script>
  import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
  import { language } from '$lib/preferences.js';
  import topics from '$lib/content/bilingual-basics.json';
  import RecoveryPath from '$lib/components/ui/RecoveryPath.svelte';
  /** @param {string} fr @param {string} en */
  const t=(fr,en)=>$language==='en'?en:fr;
  let lang=$derived($language==='en'?'en':'fr');
</script>
<svelte:head><title>Stats Explain · Learn / Apprendre</title></svelte:head>
<h1>{t('Apprendre la biostatistique','Learn biostatistics')}</h1>
<p>{t('Apprenez en suivant une question scientifique, puis approfondissez les méthodes selon vos besoins.','Learn through a scientific question, then explore methods as needed.')}</p>
<RecoveryPath/>
<section class="card" id="ncctg-learning-path" aria-labelledby="ncctg-path-title">
 <p class="eyebrow">NCCTG · JCO 1994</p>
 <h2 id="ncctg-path-title">{t('Du suivi au pronostic : analyse de survie','From follow-up to prognosis: survival analysis')}</h2>
 <p>{t('Une cohorte, deux étapes complémentaires : construire un estimateur à partir des événements et de la censure, puis modéliser le hazard conditionnel et examiner les hypothèses.','One cohort, two complementary stages: build an estimator from events and censoring, then model conditional hazards and examine assumptions.')}</p>
 <ol><li><a href={base+'/chapitres/g-8-survie-kaplan-meier/?lang='+lang}>{t('Comprendre la censure, Kaplan–Meier et log-rank','Understand censoring, Kaplan–Meier and log-rank')}</a></li><li><a href={base+'/chapitres/g-9-modele-cox/?lang='+lang}>{t('Comprendre le HR et la proportionnalité des hazards','Understand HR and proportional hazards')}</a></li><li><a href={base+'/game/survival/?lang='+lang}>{t('Analyser la cohorte NCCTG : de Kaplan–Meier à Cox','Analyze the NCCTG cohort: from Kaplan–Meier to Cox')}</a></li><li><a href={base+'/exercices/?lang='+lang+'#ncctg-reasoning'}>{t('Rédiger une relecture scientifique argumentée','Write a reasoned scientific review')}</a></li></ol>
 <p><a href={base+'/game/survival/?lang='+lang+'#interpret-results'}>{t('Interpréter directement les résultats KM','Go directly to KM results')}</a> · <a href={base+'/game/cox/?lang='+lang+'#interpret-results'}>{t('Interpréter directement Cox et ses diagnostics','Go directly to Cox results and diagnostics')}</a></p>
</section>
<section class="card" id="wisconsin-learning-path"><p class="eyebrow">Wisconsin · Arch Surg 1995</p><h2>{t('De la mesure à la décision diagnostique','From measurement to diagnostic decision')}</h2><p>{t('Un score continu, des choix de seuil et leurs conséquences dans une population cible hypothétique.','A continuous score, cutoff choices and their consequences in a hypothetical target population.')}</p><ol><li><a href={base+'/chapitres/g-3-test-diagnostique/?lang='+lang}>{t('Sensibilité, spécificité et probabilités post-test','Sensitivity, specificity and post-test probabilities')}</a></li><li><a href={base+'/chapitres/g-4-courbe-roc/?lang='+lang}>{t('ROC et choix d’un seuil selon l’objectif','ROC and cutoff selection by objective')}</a></li><li><a href={base+'/game/roc/?lang='+lang}>{t('Analyser les données Wisconsin','Analyze Wisconsin data')}</a></li><li><a href={base+'/exercices/?lang='+lang+'#wisconsin-reasoning'}>{t('Relire et corriger un rapport','Review and correct a report')}</a></li></ol><p><a href={base+'/game/roc/?lang='+lang+'#interpret-results'}>{t('Interpréter directement les résultats','Go directly to results')}</a></p></section>
<h2>{t('Repères méthodologiques','Methodological reference points')}</h2>
<p>{t('Les neuf fiches ci-dessous sont des repères complémentaires, non neuf nouveaux parcours complets.','The nine primers below are complementary references, not nine additional complete journeys.')}</p>
<p><a class="btn btn-primary" href={base+'/chapitres/?lang='+lang+'#catalogue-fr'}>{t('Ouvrir tous les chapitres détaillés','Open full chapter catalogue')}</a></p>
<div class="topics">
{#each topics as topic}
  <section class="card" id={topic.id}><h2>{topic[$language==='en'?'en':'fr'][0]}</h2><p>{topic[$language==='en'?'en':'fr'][1]}</p>
    <p><a href={base+'/chapitres/methode/'+topic.id+'/?lang='+lang}>{t('Lire la fiche','Read primer')}</a> · <a href={base+'/practice/?lang='+lang+'#'+topic.id}>{t('Exercice associé','Related exercise')}</a>{#if topic.id==='power'} · <a href={base+'/game/power/?lang='+lang}>{t('Simulateur de planification','Planning simulator')}</a>{:else if topic.id==='diagnostic'} · <a href={base+'/game/roc/?lang='+lang}>{t('Cas publié','Published case')}</a>{:else if topic.id==='regression'} · <a href={base+'/game/cox/?lang='+lang}>{t('Cas publié','Published case')}</a>{:else if topic.id==='survival'} · <a href={base+'/game/survival/?lang='+lang}>{t('Cas publié','Published case')}</a>{/if}</p>
  </section>
{/each}
</div>
<p><a href={base+'/game/?lang='+lang}>{t('Appliquer sur l’étude RECOVERY','Apply to the RECOVERY trial')}</a></p>
<style>.topics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:1rem}.card h2{margin-top:0;font-size:1.35rem}.card{scroll-margin:1rem}</style>
