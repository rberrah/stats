<script>
  // @ts-nocheck
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  import topics from '$lib/content/bilingual-basics.json';
  const t=(fr,en)=>$language==='en'?en:fr;
  let lang=$derived($language==='en'?'en':'fr');
  let answers=$state({});
  let revealed=$state({});
  const order=[0,1,1,0,1,0,1,0,1];
</script>
<svelte:head><title>Stats Explain · Practice / Exercices</title></svelte:head>
<h1>{t('Exercices indépendants','Independent practice')}</h1>
<p>{t('Choisissez une réponse, puis examinez le raisonnement. Les cas sont fictifs et indépendants des études du Game.','Choose an answer, then review the reasoning. The cases are fictional and independent of the Game studies.')}</p>
<p><a class="btn btn-outline" href={base+'/exercices/?lang='+lang+'#banque-fr'}>{t('Banque historique complète','Full original exercise bank (French)')}</a></p>
{#each topics as topic,i}
  <section class="card" id={topic.id}>
    <h2>{topic[lang][0]}</h2>
    <fieldset><legend>{topic[lang][2]}</legend>
      {#each (order[i]===0?[3,4]:[4,3]) as n}
        <label><input type="radio" name={topic.id} checked={answers[topic.id]===n} onchange={()=>{answers[topic.id]=n;revealed[topic.id]=false;}}/> {topic[lang][n]}</label>
      {/each}
    </fieldset>
    <button class="btn btn-primary" disabled={answers[topic.id]===undefined} onclick={()=>revealed[topic.id]=true}>{t('Vérifier','Check')}</button>
    {#if revealed[topic.id]}<div role="status" class="feedback"><strong>{answers[topic.id]===3?t('Exact.','Correct.'):t('À revoir.','Review your answer.')}</strong> {topic[lang][5]}</div>{/if}
    <p><a href={base+'/learn/?lang='+lang+'#'+topic.id}>{t('Revoir la méthode','Review the method')}</a></p>
  </section>
{/each}
<button class="btn btn-outline" onclick={()=>{answers={};revealed={};}}>{t('Recommencer','Reset exercises')}</button>
<style>.card{max-width:900px;margin:1rem 0;scroll-margin:1rem}fieldset{border:0;padding:0;margin:1rem 0}legend{font-weight:600}label{display:block;padding:.5rem 0}input{accent-color:var(--accent-pk);width:20px;height:20px;vertical-align:middle}.feedback{margin-top:1rem;padding:1rem;background:var(--bg-secondary);border-left:3px solid var(--accent-pk);border-radius:var(--radius)}</style>
