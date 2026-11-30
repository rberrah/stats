import {erfc} from '../tools/contingency.js';

/** @param {unknown} value @returns {'full'|'180'|'365'|'730'} */
export function analysisWindow(value){
 return value==='180'||value==='365'||value==='730'?value:'full';
}
/** Unweighted two-sample log-rank, administrative truncation includes deaths at the cutoff.
 * At each time risk sets are measured immediately before events; tied deaths use hypergeometric variance.
 * @param {number[][]} a @param {number[][]} b @param {'full'|'180'|'365'|'730'} window */
export function logrankTrace(a,b,window='full'){
 const limit=window==='full'?Infinity:Number(window);
 const times=[...new Set([...a,...b].map(r=>r[0]))].sort((x,y)=>x-y);
 const maps=[a,b].map(g=>new Map(g.map(row=>[row[0],row])));
 let n1=a.reduce((s,r)=>s+r[1]+r[2],0),n2=b.reduce((s,r)=>s+r[1]+r[2],0),oe=0,v=0,observed=0,expected=0;
 const rows=[];
 for(const day of times){
  if(day>limit)break;
  const x=maps[0].get(day)||[day,0,0],y=maps[1].get(day)||[day,0,0],d1=x[1],d2=y[1],d=d1+d2,N=n1+n2;
  if(d&&N>0){
   const e=d*n1/N,variance=N>1?n1*n2*d*(N-d)/(N*N*(N-1)):0;
   observed+=d1;expected+=e;oe+=d1-e;v+=variance;
   rows.push({day,n1,n2,d1,d2,e,variance,oe,v,observed,expected});
  }
  n1-=d1+x[2];n2-=d2+y[2];
 }
 const chi2=v>0?oe*oe/v:null;
 return {rows,observed,expected,oe,v,chi2,p:chi2===null?null:Math.min(1,erfc(Math.sqrt(chi2/2)))};
}
/** Fictional mechanistic model: constant reference hazard 0.002/day; ratio changes after day 180.
 * @param {number} day @param {number} early @param {number} late */
export function piecewiseSurvival(day,early,late){
 if(![day,early,late].every(Number.isFinite)||day<0||early<=0||late<=0)throw new RangeError('Invalid hazard scenario');
 const h0=.002,H0=h0*day,H1=h0*(early*Math.min(day,180)+late*Math.max(0,day-180));
 return {s0:Math.exp(-H0),s1:Math.exp(-H1),hr:day<180?early:late,H0,H1};
}
