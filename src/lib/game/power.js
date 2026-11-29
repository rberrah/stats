// @ts-nocheck
// Equal-sized independent groups, two-sided normal approximation, not a sequential design.
const alphaZ={"0.01":2.5758293035489004,"0.05":1.959963984540054,"0.1":1.6448536269514722};
const powerZ={"0.8":0.8416212335729143,"0.9":1.2815515655446004,"0.95":1.6448536269514722};
function cdf(x){
 // Standard normal CDF; Abramowitz-Stegun 26.2.17 polynomial, absolute error < 7.5e-8.
 if(x===0)return .5;
 const z=Math.abs(x),t=1/(1+.2316419*z);
 const tail=Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
 return x>0?1-tail:tail;
}
function validate(p0,p1,alpha){
 if(!Number.isFinite(p0)||!Number.isFinite(p1)||p0<=0||p0>=1||p1<=0||p1>=1||!(typeof alpha==='number'&&Object.hasOwn(alphaZ,alpha)))throw Error('Invalid proportions or alpha');
}
export function sampleSize(p0,p1,alpha=.05,power=.9,loss=.05){
 validate(p0,p1,alpha);
 if(p0===p1||!(typeof power==='number'&&Object.hasOwn(powerZ,power))||!Number.isFinite(loss)||loss<0||loss>=1)throw Error('Invalid target power, effect or loss');
 const p=(p0+p1)/2,v0=2*p*(1-p),v1=p0*(1-p0)+p1*(1-p1);
 const raw=((alphaZ[alpha]*Math.sqrt(v0)+powerZ[power]*Math.sqrt(v1))/Math.abs(p0-p1))**2;
 const evaluable=Math.ceil(raw),recruited=Math.ceil(evaluable/(1-loss));
 return {raw,evaluable,recruited,total:2*recruited};
}
export function achievedPower(p0,p1,n,alpha=.05){
 validate(p0,p1,alpha);
 if(!Number.isInteger(n)||n<1)throw Error('Invalid evaluable group size');
 const p=(p0+p1)/2,v0=2*p*(1-p),v1=p0*(1-p0)+p1*(1-p1);
 const critical=alphaZ[alpha]*Math.sqrt(v0/n),se=Math.sqrt(v1/n),d=Math.abs(p0-p1);
 return cdf((d-critical)/se)+cdf((-critical-d)/se);
}
