<script>
 import { resolve as resolveKitPath } from '$app/paths';
  const base = resolveKitPath('/').replace(/\/$/, '');
 import {language} from '$lib/preferences.js';
 import {news} from '$lib/mirror-content.js';
</script>
<svelte:head><title>Stats Explain · {$language==='en'?"What's new":'Actualités'}</title></svelte:head>
<h1>{$language==='en'?"What's new":'Actualités'}</h1>
{#each news as item}<article class="card" style="margin:1rem 0"><time datetime={item.date}>{item.date}</time><h2>{item.title[$language==='en'?1:0]}</h2><p>{item.body[$language==='en'?1:0]}</p><a href={base+'/'+item.route+'?lang='+$language}>{$language==='en'?'Explore':'Découvrir'} →</a></article>{/each}
