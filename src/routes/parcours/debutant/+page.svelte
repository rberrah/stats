<script>
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 import topics from '$lib/content/bilingual-basics.json';
 const steps=['design','description','tests'].map(id=>topics.find(t=>t.id===id)).filter(t=>t!==undefined);
</script>
<svelte:head><title>Stats Explain · {$language==='en'?'Beginner track':'Parcours débutant'}</title></svelte:head>
<p class="eyebrow">{$language==='en'?'GUIDED TRACK':'PARCOURS GUIDÉ'}</p>
<h1>{$language==='en'?'From question to test selection':'De la question au choix du test'}</h1>
<p>{$language==='en'?'Three primers with practice, followed by a published case. All steps remain independently accessible.':'Trois fiches avec exercices, suivies d’un cas publié. Toutes les étapes restent accessibles indépendamment.'}</p>
{#each steps as topic,i}<section class="card" style="margin:1rem 0"><p class="eyebrow">{i+1} / 3</p><h2>{topic[$language==='en'?'en':'fr'][0]}</h2><p><a href={base+'/chapitres/methode/'+topic.id+'/?lang='+$language}>{$language==='en'?'Read primer':'Lire la fiche'}</a> · <a href={base+'/exercices/?lang='+$language+'#'+topic.id}>{$language==='en'?'Practice':'Faire l’exercice'}</a></p></section>{/each}
<a class="btn btn-primary" href={base+'/game/?lang='+$language+'#recovery-study'}>{$language==='en'?'Apply to RECOVERY':'Appliquer à RECOVERY'}</a>
