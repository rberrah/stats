import {km,atDay} from './survival.js';

/** @typedef {[number,number,number]} CountRow */
/** A risk set immediately BEFORE events/censoring at day, distinct from the number remaining AFTER day.
 * @param {CountRow[]} counts
 * @param {number} day */
export function horizonSummary(counts,day){
 if(!counts.length||!Number.isInteger(day)||day<0||day>counts[counts.length-1][0])throw new RangeError('Outside observed follow-up');
 const curve=km(counts);
 let risk=curve.total,deaths=0,censored=0;
 for(const [t,d,c] of counts){
  if(t<day)risk-=d+c;
  if(t<=day){deaths+=d;censored+=c;}
 }
 const e=atDay(curve,day);
 return {n:curve.total,risk,deaths,censored,remaining:curve.total-deaths-censored,s:e.s,lo:e.lo,hi:e.hi,crude:e.naive,median:curve.median};
}
/** @param {{s:number,risk:number}[]} summaries */
export function survivalContrast(summaries){
 if(summaries.length!==2)throw new RangeError('Two groups required');
 return {differencePP:100*(summaries[0].s-summaries[1].s),smallRiskSet:summaries.some(s=>s.risk<10)};
}
/** Review decisions are context-dependent, not a generic quiz. @param {number} day @param {boolean} small */
export function expectedReview(day,small){
 return {estimand:'km',precision:small?'sparse':'descriptive',conclusion:'association',day};
}
/** @param {{estimand:string,precision:string,conclusion:string}} answers @param {number} day @param {boolean} small */
export function reviewProgress(answers,day,small){
 const expected=expectedReview(day,small);
 return Number(answers.estimand===expected.estimand)+Number(answers.precision===expected.precision)+Number(answers.conclusion===expected.conclusion);
}
/** @param {unknown} value */
export function reviewHorizon(value){
 if(typeof value!=='string'||!/^\d{1,3}$/.test(value))return null;
 const n=Number(value);return n>=0&&n<=730?n:null;
}
