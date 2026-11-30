import {predictive} from './roc.js';
/** @typedef {{threshold:number|null,tp:number,fp:number,tn:number,fn:number,se:number,sp:number,fpr:number}} Point */
/** @typedef {'sensitivity'|'specificity'|'loss'} Objective */
/** @param {unknown} v @returns {Objective} */
export function decisionObjective(v){return v==='specificity'||v==='loss'?v:'sensitivity';}
/** Expected counts per 1000, under fixed conditional accuracy. No rounding to people.
 * @param {Point} point @param {number} prevalence @param {number} fnCost */
export function decisionProjection(point,prevalence,fnCost){
 if(!Number.isFinite(fnCost)||fnCost<1||fnCost>100)throw new RangeError('Relative FN cost must be in [1,100]');
 const q=predictive(point,prevalence);
 return {tp:1000*q.tp,fp:1000*q.fp,tn:1000*q.tn,fn:1000*q.fn,ppv:q.ppv,npv:q.npv,loss:1000*(q.fp+fnCost*q.fn)};
}
/** Compare every empirical threshold including classify-none and classify-all.
 * Tied primary objective: choose highest secondary accuracy (constraints) or
 * first point in descending threshold order (loss); retain all equivalent optima.
 * @param {Point[]} points @param {Objective} objective @param {number} prevalence @param {number} fnCost */
export function chooseThreshold(points,objective,prevalence,fnCost){
 const eligible=points.map((point,index)=>({point,index,projection:decisionProjection(point,prevalence,fnCost)}))
 .filter(v=>objective==='sensitivity'?v.point.se>=.9:objective==='specificity'?v.point.sp>=.95:true);
 if(!eligible.length)throw new RangeError('No eligible thresholds');
 const primary= (/** @type {typeof eligible[number]} */ v)=>objective==='sensitivity'?v.point.sp:objective==='specificity'?v.point.se:-v.projection.loss;
 const secondary= (/** @type {typeof eligible[number]} */ v)=>objective==='sensitivity'?v.point.se:objective==='specificity'?v.point.sp:0;
 const optimum=eligible.reduce((a,b)=>primary(b)>primary(a)+1e-10||Math.abs(primary(b)-primary(a))<=1e-10&&secondary(b)>secondary(a)+1e-12?b:a);
 const ties=eligible.filter(v=>Math.abs(primary(v)-primary(optimum))<=1e-10&&Math.abs(secondary(v)-secondary(optimum))<=1e-12).map(v=>v.index);
 return {index:optimum.index,point:optimum.point,projection:optimum.projection,ties};
}
/** @param {number} successes @param {number} n */
export function wilson95(successes,n){
 if(!Number.isInteger(n)||n<=0||!Number.isInteger(successes)||successes<0||successes>n)throw new RangeError('Invalid binomial count');
 const p=successes/n,z=1.959963984540054,a=1+z*z/n,center=(p+z*z/(2*n))/a,half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/a;
 return [Math.max(0,center-half),Math.min(1,center+half)];
}
