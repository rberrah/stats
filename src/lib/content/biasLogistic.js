/** Population-level hypothetical probabilities, not observations. @param {number} p @param {number} logOR */
export function oddsTransform(p,logOR){
 if(!(p>0&&p<1)||!Number.isFinite(logOR))throw new RangeError('invalid probability or log odds');
 return 1/(1+Math.exp(-(Math.log(p/(1-p))+logOR)));
}
/** @param {number} p0 @param {number} p1 */
export function contrast(p0,p1){return {rr:p1/p0,rd:p1-p0,or:(p1/(1-p1))/(p0/(1-p0))};}
/** Fixed hypothetical risks, no exposure effect within either smoking stratum.
 * @param {number} smokingCoffee @param {number} smokingNoCoffee */
export function confoundingScenario(smokingCoffee,smokingNoCoffee){
 if(![smokingCoffee,smokingNoCoffee].every(p=>Number.isFinite(p)&&p>=.05&&p<=.95))throw new RangeError('workshop probabilities');
 const low=.002,high=.026,mix=(/** @type {number} */ w)=>low*(1-w)+high*w;
 const crude0=mix(smokingNoCoffee),crude1=mix(smokingCoffee),weight=(smokingCoffee+smokingNoCoffee)/2,standard=mix(weight);
 return {low,high,crude0,crude1,weight,standard,crude:contrast(crude0,crude1),adjusted:contrast(standard,standard)};
}
/** Balanced exposure groups; equal stratum weights, no confounding by construction.
 * @param {number} low @param {number} high @param {number} logOR */
export function logisticScenario(low,high,logOR){
 if(!(low>=.01&&low<=.9&&high>=.01&&high<=.9&&Math.abs(logOR)<=2))throw new RangeError('workshop bounds');
 const low1=oddsTransform(low,logOR),high1=oddsTransform(high,logOR),p0=(low+high)/2,p1=(low1+high1)/2;
 return {low1,high1,p0,p1,low:contrast(low,low1),high:contrast(high,high1),marginal:contrast(p0,p1)};
}
