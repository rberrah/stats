// Fictional teaching scenarios. Assumes independent subjects.
export const recoveryCounts=Object.freeze([482,1622,1110,3211]);
/** @param {number[]} infections */
export function hospitalTable(infections){
 if(!Array.isArray(infections)||infections.length!==3||!infections.every(x=>Number.isInteger(x)&&x>=0&&x<=200))throw Error('counts');
 const events=infections.reduce((s,x)=>s+x,0),N=600;
 if(events===0||events===N)return null;
 const expected=[events/3,(N-events)/3];
 const rows=infections.map(x=>[x,200-x].map((observed,i)=>{
   const residual=(observed-expected[i])/Math.sqrt(expected[i]);
   return {observed,expected:expected[i],residual,contribution:residual**2};
 }));
 const chi2=rows.flat().reduce((s,c)=>s+c.contribution,0);
 return {rows,chi2,df:2,p:Math.exp(-chi2/2),sparse:expected.some(x=>x<5),events};
}
// Exact bounded pilot distribution: fixed margins (6,6), (7,5).
/** @param {number} n
 * @param {number} k */
function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v;}
/** @param {number} a
 * @param {string} alternative */
export function pilotFisher(a,alternative='two'){
 if(!Number.isInteger(a)||a<1||a>6||!['two','greater','less'].includes(alternative))throw Error('input');
 const denominator=choose(12,6);
 const weight=(/** @type {number} */ x)=>choose(7,x)*choose(5,6-x);
 const observedWeight=weight(a);
 const tables=Array.from({length:6},(_,i)=>{
   const x=i+1,w=weight(x);
   return {x,cells:[x,6-x,7-x,x-1],probability:w/denominator,observed:x===a,included:alternative==='two'?w<=observedWeight:alternative==='greater'?x>=a:x<=a};
 });
 return {tables,p:tables.filter(t=>t.included).reduce((s,t)=>s+t.probability,0),observedProbability:observedWeight/denominator};
}
