<script>
 // @ts-nocheck
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 import {recoverySequence} from '$lib/content/curriculum.js';
 const t=(fr,en)=>$language==='en'?en:fr;
</script>
<section class="card focus-path" aria-labelledby="recovery-path-title">
 <p class="eyebrow">{t('Parcours recommandé · étude publiée','Recommended path · published study')}</p>
 <h2 id="recovery-path-title">{t('De la question clinique au rapport statistique','From clinical question to statistical report')}</h2>
 <p>{t('Une seule question traverse les cours : que peut-on conclure sur la mortalité à 28 jours à partir de RECOVERY ? Les exemples fictifs isolent les mécanismes statistiques ; les effectifs publiés restent fixes.','One question connects the lessons: what can RECOVERY establish about 28-day mortality? Fictional examples isolate statistical mechanisms; published counts remain fixed.')}</p>
 <ol class="path-list">{#each recoverySequence as item}<li><a href={base+'/chapitres/'+item.slug+'/?lang='+$language}>{item[$language==='en'?'en':'fr']}</a></li>{/each}</ol>
 <p class="path-actions"><a class="btn btn-primary" href={base+'/game/?lang='+$language+'#recovery-study'}>{t('Conduire l’étude RECOVERY','Conduct the RECOVERY study')}</a><a class="btn btn-outline" href={base+'/game/?lang='+$language+'#interpret-results'}>{t('Interpréter les résultats','Interpret results')}</a></p>
 <p><a href={base+'/exercices/?lang='+$language+'#recovery-reasoning'}>{t('Exercice avec correction','Worked reasoning exercise')}</a> · <a href={base+'/tools/contingency/?lang='+$language}>{t('Analyse 2 × 2 et export R','2×2 analysis and R export')}</a></p>
 <p class="muted">{t('Les autres sujets restent accessibles. Le parcours est en développement pédagogique ; il ne constitue pas un protocole clinique validé.','Other topics remain available. This path is under educational development; it is not a validated clinical protocol.')}</p>
</section>
<style>.focus-path{max-width:950px;margin:1.5rem 0}.path-list{padding-left:1.5rem}.path-list li{padding:.35rem 0}.path-actions{display:flex;gap:.75rem;flex-wrap:wrap}.muted{font-size:var(--text-sm);color:var(--text-secondary)}</style>
