// Hypothetical moments for a paired continuous endpoint; no participant data or fitted study.
/** @param {number} n @param {number} sdBefore @param {number} sdAfter @param {number} rho */
export function pairedMoments(n,sdBefore,sdAfter,rho){
 if(!Number.isInteger(n)||n<2||![sdBefore,sdAfter,rho].every(Number.isFinite)||sdBefore<0||sdAfter<0||Math.abs(rho)>1)throw new RangeError('Invalid paired moments');
 const covariance=rho*sdBefore*sdAfter,baseVariance=sdBefore**2+sdAfter**2;
 // Equivalent stable form avoids cancellation at rho=1.
 const variance=(sdBefore-sdAfter)**2+2*sdBefore*sdAfter*(1-rho);
 const paired=Math.sqrt(variance/n),ignoring=Math.sqrt(baseVariance/n);
 return {n,sdBefore,sdAfter,rho,covariance,baseVariance,variance,paired,ignoring,difference:paired-ignoring};
}
/** @param {number} rho */
export function pairedPrecision(rho){return pairedMoments(25,4,4,rho);}
