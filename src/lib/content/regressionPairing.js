// Illustrative course data, not a clinical validation dataset.
export const ages=[30,40,50,60,70];
export const sbp=[119,137,131,141,157];
export const before=[2.6,2.1,2.9,1.8,2.4,2.2];
export const after=[2.4,2.05,2.55,1.7,2.1,2.0];
/** @param {number[]} a */
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
/** @param {number[]} a */
const ss=a=>a.reduce((s,v)=>s+(v-mean(a))**2,0);
/** @param {number} slope @param {number} center */
export function regressionTrial(slope,center){
 const residuals=ages.map((x,i)=>sbp[i]-(center+slope*(x-50)));
 return {residuals,sse:residuals.reduce((s,r)=>s+r*r,0)};
}
const fitSlope=ages.reduce((s,x,i)=>s+(x-mean(ages))*(sbp[i]-mean(sbp)),0)/ss(ages);
export const regressionFit={slope:fitSlope,center:mean(sbp),intercept:mean(sbp)-fitSlope*mean(ages),...regressionTrial(fitSlope,mean(sbp))};
/** @param {number} age */
export function regressionPrediction(age){
 const prediction=regressionFit.center+regressionFit.slope*(age-mean(ages));
 const h=1/ages.length+(age-mean(ages))**2/ss(ages);
 const se=Math.sqrt(regressionFit.sse/(ages.length-2)), q=3.1824463052837078;
 return {prediction,h,meanHalf:q*se*Math.sqrt(h),individualHalf:q*se*Math.sqrt(1+h),extrapolation:age<30||age>70};
}
const differences=after.map((v,i)=>v-before[i]);
const n=before.length,sdBefore=Math.sqrt(ss(before)/(n-1)),sdAfter=Math.sqrt(ss(after)/(n-1)),sdDiff=Math.sqrt(ss(differences)/(n-1));
const correlation=(sdBefore**2+sdAfter**2-sdDiff**2)/(2*sdBefore*sdAfter);
export const observedPair={n,differences,mean:mean(differences),sdBefore,sdAfter,sdDiff,correlation,se:sdDiff/Math.sqrt(n),t:mean(differences)/(sdDiff/Math.sqrt(n))};
/** Hypothetical moment scenario: fixed marginal SDs and mean change, not reconstructed patients.
 * @param {number} rho */
export function pairingScenario(rho){
 if(!Number.isFinite(rho)||rho < -1||rho > 1)throw new RangeError('rho outside [-1,1]');
 const variance=sdBefore**2+sdAfter**2-2*rho*sdBefore*sdAfter;
 const se=Math.sqrt(variance/n), half=2.5705818356363146*se;
 return {variance,se,lower:observedPair.mean-half,upper:observedPair.mean+half,t:observedPair.mean/se};
}
