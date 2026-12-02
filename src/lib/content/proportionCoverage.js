import {wilson95} from '../game/diagnosticDecision.js';
/** @param {number} k @param {number} n @param {'wald'|'wilson'} method */
export function proportionInterval(k,n,method){
 if(!Number.isInteger(n)||n<1||!Number.isInteger(k)||k<0||k>n)throw new RangeError('Invalid binomial count');
 if(method==='wilson')return wilson95(k,n);
 if(method!=='wald')throw new RangeError('Unknown interval method');
 const f=k/n,h=1.959963984540054*Math.sqrt(f*(1-f)/n);
 return [f-h,f+h];
}
/** Exact binomial probabilities (normalized recurrence about mode, no random sampling).
 * The upper bound is the teaching slider's domain. @param {number} n @param {number} p */
export function binomialMass(n,p){
 if(!Number.isInteger(n)||n<1||n>400||!Number.isFinite(p)||p<0||p>1)throw new RangeError('Outside teaching domain');
 const weights=Array(n+1).fill(0);
 if(p===0||p===1){weights[p===0?0:n]=1;return weights;}
 const mode=Math.min(n,Math.floor((n+1)*p));weights[mode]=1;
 for(let k=mode;k>0;k--)weights[k-1]=weights[k]*k/(n-k+1)*(1-p)/p;
 for(let k=mode;k<n;k++)weights[k+1]=weights[k]*(n-k)/(k+1)*p/(1-p);
 const total=weights.reduce((a,b)=>a+b,0);return weights.map(w=>w/total);
}
/** Actual coverage of two nominal 95% procedures under independent Bernoulli sampling.
 * Numerical enumeration, not Monte Carlo and not exact confidence intervals.
 * @param {number} n @param {number} p */
export function coverageComparison(n,p){
 const mass=binomialMass(n,p);
 let wald=0,wilson=0;
 for(let k=0;k<=n;k++){
  const a=proportionInterval(k,n,'wald'),b=proportionInterval(k,n,'wilson');
  if(a[0]<=p&&p<=a[1])wald+=mass[k];
  if(b[0]-1e-14<=p&&p<=b[1]+1e-14)wilson+=mass[k];
 }
 return {wald:Math.min(1,wald),wilson:Math.min(1,wilson),zero:mass[0],all:mass[n]};
}
/** Signature is locale-independent; a prose draft must match the analysis it describes.
 * @param {string} method @param {string} level @param {number} threshold */
export function recoveryReportContext(method,level,threshold){
 return JSON.stringify([method,level,threshold]);
}

/** Fixed teaching sample sizes. Independent SciPy t.ppf(.975,n-1) and 2*t.cdf(z,n-1)-1.
 * @type {Record<number,{critical:number,normalCoverage:number}>} */
export const studentReference={
 5:{critical:2.7764451051977934,normalCoverage:.8784403402128016},
 10:{critical:2.262157162798205,normalCoverage:.9183508682693184},
 25:{critical:2.0638985616280245,normalCoverage:.9382895310589268},
 50:{critical:2.0095752371292392,normalCoverage:.9443000597301001},
 100:{critical:1.9842169515864174,normalCoverage:.9471886139096877},
 200:{critical:1.9719565442517533,normalCoverage:.948603924752498}
};
/** Fixed-summary experiment, not newly sampled data. @param {number} n @param {number} mean @param {number} sd */
export function meanIntervals(n,mean,sd){
 const ref=studentReference[n];
 if(!ref||!Number.isFinite(mean)||!Number.isFinite(sd)||sd<=0)throw new RangeError('Outside teaching domain');
 const se=sd/Math.sqrt(n),z=1.959963984540054,t=ref.critical;
 return {se,t,student:[mean-t*se,mean+t*se],normal:[mean-z*se,mean+z*se],normalCoverage:ref.normalCoverage};
}
