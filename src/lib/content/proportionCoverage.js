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
