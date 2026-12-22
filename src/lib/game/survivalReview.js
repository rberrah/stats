import {km,atDay} from './survival.js';
import {decimalWithin} from './journeyProgress.js';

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

/** @param {unknown} response @param {number} survival */
export function validKMAnswer(response,survival){
 if(!Number.isFinite(survival)||survival<0||survival>1)return false;
 return decimalWithin(response,100*survival,.15,0,100);
}
/** Revalidate persisted guided decisions against their actual answers. A visit is not a check.
 * @param {unknown} saved @param {unknown[]} responses @param {unknown} qc @param {number} survival
 * @returns {number[]} */
export function validatedSurvivalSteps(saved,responses,qc,survival){
 const valid=[qc==='exclude'&&responses[0]==='censored',validKMAnswer(responses[1],survival),responses[2]==='km',responses[3]==='association'];
 return Array.isArray(saved)?[...new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<4&&valid[i]))].sort((a,b)=>a-b):[];
}
/** @param {number[]} done @param {number} step @param {boolean} free */
export function reachableSurvivalStep(done,step,free){
 const next=[0,1,2].find(i=>!done.includes(i))??3;
 return Number.isInteger(step)&&step>=0&&step<4?(free?step:Math.min(step,next)):0;
}


/** Observed-cohort best/worst-case censoring bounds, not confidence intervals.
 * @param {{counts:CountRow[]}[]} groups @param {number} day */
export function censoringSensitivity(groups,day){
 if(groups.length!==2)throw new RangeError('Two groups required');
 const summaries=groups.map(g=>horizonSummary(g.counts,day));
 const bounds=summaries.map(g=>({lower:(g.n-g.deaths-g.censored)/g.n,upper:(g.n-g.deaths)/g.n,censored:g.censored}));
 const contrast=[bounds[0].lower-bounds[1].upper,bounds[0].upper-bounds[1].lower];
 return {bounds,contrast,km:summaries.map(g=>g.s),expected:contrast[0]>0?'positive':contrast[1]<0?'negative':'uncertain'};
}
const sensitivityHorizons=[180,365,730];
const sensitivityChoices=['positive','uncertain','causal'];
/** Keep only the latest valid learner choice at each supported horizon. Derive correctness from the data, not saved flags.
 * @param {unknown} entries */
export function normalizeSensitivityReviews(entries){
 const byDay=new Map();
 for(const x of Array.isArray(entries)?entries:[])if(x&&sensitivityHorizons.includes(x.day)&&sensitivityChoices.includes(x.choice))byDay.set(x.day,{day:x.day,choice:x.choice});
 return [...byDay.values()].sort((a,b)=>a.day-b.day);
}
/** @param {{counts:CountRow[]}[]} groups @param {unknown} entries */
export function sensitivityReviewRows(groups,entries){
 return normalizeSensitivityReviews(entries).map(x=>{
  const result=censoringSensitivity(groups,x.day);
  return {...x,...result,correct:x.choice===result.expected};
 });
}
/** Require a justified identified positive contrast and a justified sign-uncertain contrast, not merely two visits.
 * @param {{counts:CountRow[]}[]} groups @param {unknown} entries */
export function sensitivityComparisonReady(groups,entries){
 const rows=sensitivityReviewRows(groups,entries);
 return rows.some(x=>x.correct&&x.expected==='positive')&&rows.some(x=>x.correct&&x.expected==='uncertain');
}
