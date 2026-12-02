<script>
 import {language} from '$lib/preferences.js';
 import {onMount} from 'svelte';
 import {readWorkshopState,rememberWorkshopState,workshopNumber} from '$lib/content/workshopState.js';
 /** @param {string} locale */
 function translator(locale){return (/** @type {string} */ fr,/** @type {string} */ en)=>locale==='en'?en:fr;}
 $: t=translator($language==='en'?'en':'fr');
 /** @param {string} locale */
 function formatter(locale){return (/** @type {number} */ n,d=2)=>n.toLocaleString(locale,{minimumFractionDigits:d,maximumFractionDigits:d});}
 $: fmt=formatter($language==='en'?'en-US':'fr-FR');

 import {logisticScenario} from '$lib/content/biasLogistic.js';
 let low=.05,high=.6,beta=.59,ready=false;
 onMount(()=>{const s=readWorkshopState('logistic-mechanism');low=workshopNumber(s?.low,low,.01,.9);high=workshopNumber(s?.high,high,.01,.9);beta=workshopNumber(s?.beta,beta,-2,2);ready=true;});
 $: if(ready)rememberWorkshopState('logistic-mechanism',{low,high,beta});
 $: result=logisticScenario(low,high,beta);
</script>
<div class="viz" data-testid="logistic-mechanism" data-workshop-ready={ready}>
 <p class="eyebrow">{t('Probabilités théoriques · modèle fictif, non ajusté à des patients','Theoretical probabilities · fictional model, not fitted to patients')}</p>
 <h3>{t('Un même OR, plusieurs risques','One OR, different risks')}</h3>
 <button data-testid="logistic-reset" onclick={()=>{low=.05;high=.6;beta=.59;}}>{t('Coefficient du cours','Course coefficient')}</button>
 <button data-testid="logistic-equal" onclick={()=>{high=low;}}>{t('Risques initiaux identiques','Equal baseline risks')}</button>
 <label>{t('Risque initial, strate 1','Baseline risk, stratum 1')} : {fmt(100*low,0)} %<input type="range" min=".01" max=".9" step=".01" bind:value={low}/></label>
 <label>{t('Risque initial, strate 2','Baseline risk, stratum 2')} : {fmt(100*high,0)} %<input type="range" min=".01" max=".9" step=".01" bind:value={high}/></label>
 <label>{t('Coefficient de log-cotes β','Log-odds coefficient β')} : {fmt(beta,2)}<input type="range" min="-2" max="2" step=".01" bind:value={beta}/></label>
 <svg viewBox="0 0 340 142" role="img" aria-label={t('Risques conditionnels et marginaux sur une échelle commune','Conditional and marginal risks on a shared scale')}>
  {#each [{p:low,q:result.low1,y:15,label:'1'},{p:high,q:result.high1,y:53,label:'2'},{p:result.p0,q:result.p1,y:91,label:'Mix'}] as row}<text x="6" y={row.y+15}>{row.label}</text><rect x="42" y={row.y} width={278*row.p} height="10" class="b"/><rect x="42" y={row.y+12} width={278*row.q} height="10" class="a"/>{/each}
  <line x1="42" x2="320" y1="126" y2="126" class="axis"/><text x="42" y="139">0 %</text><text x="320" y="139" text-anchor="end">100 %</text>
 </svg>
 <p>{t('Gris : x=0 ; terracotta : x=1. Les deux groupes ont exactement 50 % de chaque strate.','Grey: x=0; terracotta: x=1. Both exposure groups contain exactly 50% of each stratum.')}</p>
 <table><caption>{t('Contrastes conditionnels et marginal','Conditional and marginal contrasts')}</caption><thead><tr><th scope="col">{t('Strate','Stratum')}</th><th scope="col">p₀ → p₁</th><th scope="col">OR</th><th scope="col">RR</th><th scope="col">{t('Δ risque (pp)','Risk Δ (pp)')}</th></tr></thead><tbody>
 {#each [{name:'1',p:low,q:result.low1,c:result.low},{name:'2',p:high,q:result.high1,c:result.high},{name:'Mix',p:result.p0,q:result.p1,c:result.marginal}] as row}<tr><th scope="row">{row.name}</th><td>{fmt(100*row.p,1)} → {fmt(100*row.q,1)} %</td><td>{fmt(row.c.or,3)}</td><td>{fmt(row.c.rr,3)}</td><td>{fmt(100*row.c.rd,1)}</td></tr>{/each}
 </tbody></table>
 <p data-testid="logistic-or">OR {t('conditionnel','conditional')} = {fmt(Math.exp(beta),3)} · OR {t('marginal','marginal')} = {fmt(result.marginal.or,3)}.</p>
 <p>{t('Le coefficient est constant sur l’échelle logit : p₁=expit(logit(p₀)+β). On moyenne les probabilités, pas les OR. Le mélange peut rapprocher l’OR marginal de 1 malgré des groupes parfaitement équilibrés.','The coefficient is constant on the logit scale: p₁=expit(logit(p₀)+β). Average probabilities, not ORs. Mixing can move the marginal OR toward 1 despite perfectly balanced groups.')}</p>
 <p class="muted">{t('Il s’agit de non-collapsibilité, pas de confusion par la strate. Pas de données ni d’incertitude d’estimation dans cette construction ; aucune validation clinique, ni effet causal identifié par un coefficient seul.','This is noncollapsibility, not confounding by stratum. No data or estimation uncertainty in this construction; no clinical validation, and no causal effect identified by a coefficient alone.')}</p>
</div>
<style>
.viz{min-width:0;max-width:100%;padding:var(--space-4);border:1px solid var(--border-subtle);border-radius:var(--radius);background:var(--bg-tertiary)}.viz p{font-size:var(--text-sm)}label{display:flex;flex-direction:column;gap:.25rem;margin:.5rem 0;font-size:var(--text-sm)}input,button{max-width:100%;min-height:44px;font:inherit;accent-color:var(--accent-pk);color:var(--text-primary)}input{width:100%}button{background:var(--bg-primary);border:1px solid var(--border-strong);padding:.4rem .65rem;border-radius:var(--radius);margin:.15rem}svg{width:100%;height:auto}text{fill:var(--text-primary);font:10px var(--font-mono)}.a{fill:var(--accent-pk)}.b{fill:var(--text-secondary)}.axis{stroke:var(--text-secondary)}table{width:100%;font-size:var(--text-sm);border-collapse:collapse;table-layout:fixed}td,th{padding:.35rem .1rem;text-align:center;border-bottom:1px solid var(--border-subtle);overflow-wrap:anywhere}caption{text-align:left;font-weight:600;margin:.3rem 0}.muted{color:var(--text-secondary)}
</style>