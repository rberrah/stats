<script>
 import LegacyReferences from '$lib/components/LegacyReferences.svelte';
 import {language} from '$lib/preferences.js';
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
</script>
<svelte:head><title>Stats Explain · {$language==='en'?'References':'Références'}</title></svelte:head>
<h1>{$language==='en'?'References':'Références'}</h1>
<p>{$language==='en'?'Sources for the full chapters and complementary statistical resources. Bibliographic titles retain their original language.':'Sources des chapitres historiques et ressources statistiques complémentaires. Les titres bibliographiques restent dans leur langue originale.'}</p>
<p><a href={base+'/outils/?lang='+$language+'#external-resources'}>AnaStats · BiostaTGV · R</a></p>
<section class="card" style="margin:1rem 0">
<h2>{$language==='en'?'Complementary references':'Références complémentaires'}</h2>
<p><a href={base+'/fiches/?lang='+$language}>{$language==='en'?'Reference sheets':'Fiches de synthèse'}</a> · <a href={base+'/glossaire/?lang='+$language}>{$language==='en'?'Glossary':'Glossaire'}</a> · <a href={base+'/a-propos/?lang='+$language}>{$language==='en'?'About':'À propos'}</a> · <a href={base+'/resume/?lang='+$language}>{$language==='en'?'Test-selection tree':'Arbre de choix des tests'}</a></p>
</section>
<section><LegacyReferences/></section>
