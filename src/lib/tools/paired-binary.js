// @ts-nocheck
import {erfc,MAX_N} from './contingency.js';
// Rows before negative/positive, columns after negative/positive.
// Pairs must be independent of other pairs, with two binary outcomes per pair.
export function pairedBinary(cells){
 if(!Array.isArray(cells)||cells.length!==4||!cells.every(v=>Number.isSafeInteger(v)&&v>=0))throw Error('counts');
 const [a,b,c,d]=cells,N=a+b+c+d,m=b+c;
 if(!N)throw Error('empty');
 if(N>MAX_N)throw Error('limit');
 // Conditional exact binomial p, 2 times the lower tail at p=.5.
 // Relative weights centered at the mode, summed symmetrically in log space.
 let logP=0;
 const k=Math.min(b,c),mode=Math.floor(m/2);
 if(k<mode){
  let l=0,total=1,observed=0,tail=0;
  for(let i=mode;i>0;i--){
    l+=Math.log(i)-Math.log(m-i+1);
    total+=Math.exp(l);
    if(i-1===k)observed=l;
    if(i-1<=k)tail+=Math.exp(l-observed);
  }
  const normalizer=2*total-(m%2===0?1:0);
  logP=Math.min(0,Math.log(2)+observed+Math.log(tail)-Math.log(normalizer));
 }
 const chi2=m?(b-c)**2/m:null;
 // statsmodels continuity correction, not truncated at zero (R skips it when b=c).
 const corrected=m?(Math.abs(b-c)-1)**2/m:null;
 const before=(c+d)/N,after=(b+d)/N,difference=(b-c)/N;
 // Paired Wald CI from variance of D in {-1,0,1}; suppress if either
 // discordant cell is zero. This is not a CI matched to the exact test.
 const se=Math.sqrt(Math.max(0,m/N-difference**2)/N),z=1.959963984540054;
 return {N,m,b,c,before,after,difference,ci:b>0&&c>0?[difference-z*se,difference+z*se]:null,
  exactP:Math.exp(logP),logExactP:logP,chi2,asymptoticP:m?Math.min(1,erfc(Math.sqrt(chi2/2))):null,
  corrected,correctedP:m?Math.min(1,erfc(Math.sqrt(corrected/2))):null};
}
