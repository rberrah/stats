// Hypothetical moments for a paired continuous endpoint; no participant data or fitted study.
/** @param {number} rho */
export function pairedPrecision(rho){
 if(!Number.isFinite(rho)||rho < -1||rho > 1)throw new RangeError('correlation must be in [-1,1]');
 const n=25,sdBefore=4,sdAfter=4;
 const covariance=rho*sdBefore*sdAfter,baseVariance=sdBefore**2+sdAfter**2;
 const variance=baseVariance-2*covariance;
 const paired=Math.sqrt(variance/n),ignoring=Math.sqrt(baseVariance/n);
 return {n,sdBefore,sdAfter,rho,covariance,baseVariance,variance,paired,ignoring,difference:paired-ignoring};
}
