<script>
 import Learn from '../learn/+page.svelte';
 import LegacyChapters from '$lib/components/LegacyChapters.svelte';
 import {language} from '$lib/preferences.js';
</script>
<Learn/>
<section id="catalogue-fr" lang="fr"><p class="eyebrow" lang={$language}>{$language==='en'?'Original detailed catalogue (French)':'Catalogue détaillé historique (français)'}</p><LegacyChapters/></section>
