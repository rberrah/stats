<script>
 import LegacyReferences from '$lib/components/LegacyReferences.svelte';
 import {language} from '$lib/preferences.js';
 import {base} from '$app/paths';
</script>
<svelte:head><title>Stats Explain · {$language==='en'?'References':'Références'}</title></svelte:head>
<h1>{$language==='en'?'References':'Références'}</h1>
<p>{$language==='en'?'Sources for the original French chapters and complementary statistical resources. Bibliographic titles retain their original language.':'Sources des chapitres historiques et ressources statistiques complémentaires. Les titres bibliographiques restent dans leur langue originale.'}</p>
<p><a href={base+'/outils/?lang='+$language+'#external-resources'}>AnaStats · BiostaTGV · R</a></p>
<section lang="fr"><p class="eyebrow" lang={$language}>{$language==='en'?'Original bibliography (French)':'Bibliographie historique (français)'}</p><LegacyReferences/></section>
