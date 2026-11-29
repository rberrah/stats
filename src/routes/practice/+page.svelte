<script>
  // @ts-nocheck
  import { base } from '$app/paths';
  import { language } from '$lib/preferences.js';
  import topics from '$lib/content/bilingual-basics.json';
  const t=(fr,en)=>$language==='en'?en:fr;
  let lang=$derived($language==='en'?'en':'fr');
  let answers=$state({});
  let revealed=$state({});
  let reasoning=$state('');
  const order=[0,1,1,0,1,0,1,0,1];
</script>
<svelte:head><title>Stats Explain · Practice / Exercices</title></svelte:head>
<h1>{t('Exercices indépendants','Independent practice')}</h1>
<section class="card" id="recovery-reasoning">
<p class="eyebrow">{t('Étude publiée · exercice de raisonnement','Published study · reasoning exercise')}</p>
<h2>{t('RECOVERY : que signifie réellement le résultat ?','RECOVERY: what does the result actually mean?')}</h2>
<p>{t('À 28 jours : 482 décès sur 2 104 patients assignés à la dexaméthasone ; 1 110 sur 4 321 sous soins usuels. Rapport de taux ajusté sur l’âge publié : 0,83 [0,75–0,93].','At day 28: 482 deaths among 2,104 assigned dexamethasone; 1,110 among 4,321 assigned usual care. Published age-adjusted rate ratio: 0.83 [0.75–0.93].')} <a href="https://pubmed.ncbi.nlm.nih.gov/32678530/">PMID 32678530</a>.</p>
<p>{t('Rédigez votre analyse en trois points : définir la comparaison et justifier une méthode ; calculer le RR brut et la différence de risque ; expliquer pourquoi le rapport publié diffère et ce que les données ne permettent pas de conclure.','Draft an analysis in three points: define the comparison and justify a method; compute the crude RR and risk difference; explain why the published ratio differs and what cannot be concluded from these data.')}</p>
<label>{t('Votre raisonnement (non noté automatiquement)','Your reasoning (not automatically graded)')}<textarea rows="5" bind:value={reasoning}></textarea></label>
<details><summary>{t('Comparer avec une correction détaillée','Compare with a detailed worked answer')}</summary>
<p>{t('1. Deux groupes randomisés indépendants, décès observés à 28 jours, comparaison selon l’affectation. Un χ² de Pearson brut ou Fisher répond à l’égalité des proportions observées ; ni l’un ni l’autre ne reconstruit le suivi individuel.','1. Two independent randomized groups, observed deaths by day 28, comparison by assignment. Crude Pearson or Fisher tests equality of observed proportions; neither reconstructs individual follow-up.')}</p>
<p>{t('2. Risques 22,91 % et 25,69 % ; RR ≈ 0,89 ; différence ≈ −2,77 points. IC95 % brut approximatif du RR ≈ [0,81 ; 0,98]. L’effet absolu est distinct de la réduction relative.','2. Risks 22.91% and 25.69%; RR ≈ 0.89; difference ≈ −2.77 percentage points. Approximate crude RR 95% CI ≈ [0.81, 0.98]. Absolute and relative effects differ.')}</p>
<p>{t('3. L’article estime un rapport de taux ajusté sur l’âge à partir des temps de suivi. La table ne permet ni de reproduire cet ajustement ni d’estimer une interaction ; l’effet moyen ne garantit pas un bénéfice individuel.','3. The article estimates an age-adjusted rate ratio using follow-up times. The table cannot reproduce adjustment or estimate an interaction; an average effect does not guarantee individual benefit.')}</p>
<p><a href={base+'/chapitres/g-2-risque-relatif-odds-ratio/?lang='+lang}>{t('Cours : mesures d’effet','Course: effect measures')}</a> · <a href={base+'/tools/contingency/?lang='+lang}>{t('Vérifier les calculs','Check calculations')}</a></p>
</details></section>
<h2>{t('Entraînement complémentaire','Complementary drills')}</h2>
<p>{t('Choisissez une réponse, puis examinez le raisonnement. Les cas sont fictifs et indépendants des études du Game.','Choose an answer, then review the reasoning. The cases are fictional and independent of the Game studies.')}</p>
<p><a class="btn btn-outline" href={base+'/exercices/?lang='+lang+'#banque-fr'}>{t('Banque de questions et de calculs','Quiz and calculation bank')}</a></p>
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
<style>.card{max-width:900px;margin:1rem 0;scroll-margin:1rem}fieldset{border:0;padding:0;margin:1rem 0}legend{font-weight:600}label{display:block;padding:.5rem 0}input{accent-color:var(--accent-pk);width:20px;height:20px;vertical-align:middle}.feedback{margin-top:1rem;padding:1rem;background:var(--bg-secondary);border-left:3px solid var(--accent-pk);border-radius:var(--radius)}textarea{display:block;width:100%;font:inherit;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-strong);padding:.6rem;border-radius:var(--radius)}summary{cursor:pointer;min-height:44px;margin-top:1rem}</style>
