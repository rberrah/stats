<script>
 import Practice from '../practice/+page.svelte';
 import LegacyExercises from '$lib/components/LegacyExercises.svelte';
 import {language} from '$lib/preferences.js';
</script>
<Practice/>
<section id="banque-fr" lang="fr"><p class="eyebrow" lang={$language}>{$language==='en'?'Original exercise bank (French)':'Banque historique d’exercices (français)'}</p><LegacyExercises/></section>
