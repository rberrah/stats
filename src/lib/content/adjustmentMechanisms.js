import {criticalT,twoSidedT} from '../tools/means.js';
/** Illustrative independent-group summaries. Direction A minus B, fixed difference 6 mmHg.
 * @param {number} n1 @param {number} n2 @param {number} s1 @param {number} s2 */
export function independentSummary(n1,n2,s1,s2){
 if(![n1,n2].every(n=>Number.isInteger(n)&&n>=5&&n<=50)||![s1,s2].every(s=>Number.isFinite(s)&&s>=1&&s<=12))throw new RangeError('summary outside workshop bounds');
 const u=s1*s1/n1,v=s2*s2/n2,df=n1+n2-2;
 const pooled=((n1-1)*s1*s1+(n2-1)*s2*s2)/df;
 /** @param {number} variance @param {number} degrees */
 const test=(variance,degrees)=>{const se=Math.sqrt(variance),t=6/se,q=criticalT(degrees);return {se,df:degrees,t,p:twoSidedT(t,degrees),lo:6-q*se,hi:6+q*se};};
 return {u,v,pooled,student:test(pooled*(1/n1+1/n2),df),welch:test(u+v,(u+v)**2/(u*u/(n1-1)+v*v/(n2-1)))};
}
/** @param {number[]} a */
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
/** @param {number[]} a @param {number[]} b */
const cross=(a,b)=>a.reduce((s,v,i)=>s+(v-mean(a))*(b[i]-mean(b)),0);
/** @param {number[]} a @param {number[]} b */
const cor=(a,b)=>cross(a,b)/Math.sqrt(cross(a,a)*cross(b,b));
/** @param {number[]} a @param {number[]} z */
const residual=(a,z)=>{const slope=cross(a,z)/cross(z,z);return a.map((v,i)=>v-mean(a)-slope*(z[i]-mean(z)));};
/** Orthogonal centered +/-1 vectors; deterministic teaching points, not patient data.
 * @param {number} rho */
export function partialScenario(rho){
 if(!Number.isFinite(rho)||rho < -.9||rho > .9)throw new RangeError('residual correlation outside workshop bounds');
 const z=[-1,-1,-1,-1,1,1,1,1],u=[-1,-1,1,1,-1,-1,1,1],v=[-1,1,-1,1,-1,1,-1,1],k=Math.sqrt(.51);
 const x=z.map((a,i)=>.7*a+k*u[i]);
 const y=z.map((a,i)=>.7*a+k*(rho*u[i]+Math.sqrt(1-rho*rho)*v[i]));
 const rx=residual(x,z),ry=residual(y,z),rxy=cor(x,y),rxz=cor(x,z),ryz=cor(y,z);
 return {z,x,y,rx,ry,rxy,rxz,ryz,partial:cor(rx,ry),formula:(rxy-rxz*ryz)/Math.sqrt((1-rxz**2)*(1-ryz**2))};
}
