/** Binary Cox partial likelihood, Breslow handling of tied deaths.
 * Group 0 = ECOG 0–1 (reference); group 1 = ECOG 2–3.
 * Only event-level grouped risk sets are required for this one-covariate model.
 * @typedef {{day:number,n1:number,n2:number,d1:number,d2:number}} RiskRow
 */
/** @param {RiskRow} row @param {number} beta */
export function coxEvent(row,beta){
 if(!Number.isFinite(beta)||Math.abs(beta)>30)throw new RangeError('Coefficient outside supported numerical range');
 const {n1,n2,d1,d2}=row,d=d1+d2;
 if(![n1,n2,d1,d2].every(v=>Number.isSafeInteger(v)&&v>=0)||n1+n2===0||d1>n1||d2>n2)throw new RangeError('Invalid risk set');
 const weight=Math.exp(beta),total=n1+n2*weight,p=n2*weight/total;
 const expected=d*p,score=d2-expected,information=d*p*(1-p);
 return {p,expected,score,information,logLik:d2*beta-d*Math.log(total),weightedTotal:total};
}
/** @param {RiskRow[]} rows @param {number} beta */
export function coxAt(rows,beta){
 if(!Number.isFinite(beta)||Math.abs(beta)>30)throw new RangeError('Coefficient outside supported numerical range');
 let logLik=0,score=0,information=0;
 for(const row of rows){const e=coxEvent(row,beta);logLik+=e.logLik;score+=e.score;information+=e.information;}
 return {beta,hr:Math.exp(beta),logLik,score,information};
}
/** Monotone score root in a finite bracket; return null if no interior identifiable solution.
 * This is a didactic univariate fit, not a general Cox optimizer.
 * @param {RiskRow[]} rows */
export function fitBinaryCox(rows){
 let lo=-20,hi=20;
 if(coxAt(rows,lo).score<=0||coxAt(rows,hi).score>=0)return null;
 for(let i=0;i<80;i++){
  const mid=(lo+hi)/2;
  if(coxAt(rows,mid).score>0)lo=mid;else hi=mid;
 }
 const fit=coxAt(rows,(lo+hi)/2);
 if(!Number.isFinite(fit.information)||fit.information<=0||Math.abs(fit.score)>1e-8)return null;
 const se=1/Math.sqrt(fit.information),z=1.959963984540054;
 return {...fit,se,lo:Math.exp(fit.beta-z*se),hi:Math.exp(fit.beta+z*se)};
}
