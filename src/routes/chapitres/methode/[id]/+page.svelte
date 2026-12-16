<script>
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 /** @type {{data: import('./$types').PageData}} */
 let {data}=$props();
 let text=$derived(data.topic[$language==='en'?'en':'fr']);
</script>
<svelte:head><title>Stats Explain · {text[0]}</title></svelte:head>
<p><a href={base+'/chapitres/?lang='+$language+'#'+data.topic.id}>{$language==='en'?'Back to courses':'Retour aux cours'}</a></p>
<p class="eyebrow">{$language==='en'?'METHOD PRIMER':'FICHE MÉTHODOLOGIQUE'}</p>
<h1>{text[0]}</h1>
<section class="measure"><p>{text[1]}</p><h2>{$language==='en'?'Apply the method':'Appliquer la méthode'}</h2><p>{text[2]}</p><details class="card"><summary>{$language==='en'?'Show explanation':'Afficher l’explication'}</summary><p><strong>{$language==='en'?'Appropriate answer:':'Réponse adaptée :'}</strong> {text[3]}</p><p>{text[5]}</p><p><strong>{$language==='en'?'Why not the alternative?':'Pourquoi pas l’autre réponse ?'}</strong> {text[4]} {data.topic.wrong[$language==='en'?'en':'fr']}</p></details><p><a class="btn btn-primary" href={base+'/exercices/?lang='+$language+'#'+data.topic.id}>{$language==='en'?'Related exercise':'Exercice associé'}</a></p><p><a href={base+'/outils/?lang='+$language}>{$language==='en'?'Statistical tools':'Outils statistiques'}</a></p></section>
