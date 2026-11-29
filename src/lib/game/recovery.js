// RECOVERY final publication: NEJM 2021;384:693–704, DOI 10.1056/NEJMoa2021436.
// Published aggregate counts; no patient-level data or reconstructed survival times.
export const recovery = Object.freeze({treated:482, nt:2104, control:1110, nc:4321});
export const published = Object.freeze([
  {fr:'Ensemble',en:'Overall',estimate:.83,lo:.75,hi:.93},
  {fr:'Ventilation invasive',en:'Invasive ventilation',estimate:.64,lo:.51,hi:.81},
  {fr:'Oxygène seul',en:'Oxygen only',estimate:.82,lo:.72,hi:.94},
  {fr:'Sans assistance respiratoire',en:'No respiratory support',estimate:1.19,lo:.92,hi:1.55}
]);
/** Large-sample unadjusted binary-outcome calculation. Not the trial's time-to-event analysis.
 * @param {number} z
 */
export function effects(z=1.959963984540054) {
  const {treated:a,nt,control:c,nc}=recovery;
  const p=a/nt,q=c/nc,rr=p/q,rd=p-q;
  const seLog=Math.sqrt(1/a-1/nt+1/c-1/nc);
  const seRD=Math.sqrt(p*(1-p)/nt+q*(1-q)/nc);
  const pooled=(a+c)/(nt+nc);
  const chi2=rd**2/(pooled*(1-pooled)*(1/nt+1/nc));
  const expected=[nt*pooled,nt*(1-pooled),nc*pooled,nc*(1-pooled)];
  return {p,q,rr,rd,rrCI:[Math.exp(Math.log(rr)-z*seLog),Math.exp(Math.log(rr)+z*seLog)],
    rdCI:[rd-z*seRD,rd+z*seRD],chi2,expected,nnt:Math.ceil(-1/rd)};
}

// Hypothetical pedagogical margin, not the RECOVERY protocol.
/** @param {{rd:number,rdCI:number[]}} interval
 * @param {number} thresholdPP */
export function benefitThreshold(interval,thresholdPP){
 if(![0.5,3,6].includes(thresholdPP)||!Array.isArray(interval.rdCI)||interval.rdCI.length!==2)throw Error('threshold');
 const [lo,hi]=[-100*interval.rdCI[1],-100*interval.rdCI[0]];
 return {benefit:-100*interval.rd,lo,hi,thresholdPP,decision:lo>=thresholdPP?'supports':hi<thresholdPP?'below':'uncertain'};
}
