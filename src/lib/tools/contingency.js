// @ts-nocheck
// Independent binary outcomes; probabilities and counts, not paired data.
// Numerical Recipes erfc approximation (relative error about 1.2e-7).
export function erfc(x){
 if(x===0)return 1;
 const t=1/(1+.5*x);
 return t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(.37409196+t*(.09678418+t*(-.18628806+t*(.27886807+t*(-1.13520398+t*(1.48851587+t*(-.82215223+t*.17087277)))))))));
}
export const MAX_N=100000;
export function contingency(cells){
 if(!Array.isArray(cells)||cells.length!==4||!cells.every(v=>Number.isSafeInteger(v)&&v>=0))throw Error('counts');
 const [a,b,c,d]=cells,r1=a+b,r2=c+d,c1=a+c,c2=b+d,N=r1+r2;
 if(N>MAX_N)throw Error('limit');
 if(!r1||!r2||!c1||!c2)throw Error('margins');
 const expected=[r1*c1/N,r1*c2/N,r2*c1/N,r2*c2/N];
 const chi2=cells.reduce((s,v,i)=>s+(v-expected[i])**2/expected[i],0);
 const yates=cells.reduce((s,v,i)=>s+Math.max(0,Math.abs(v-expected[i])-.5)**2/expected[i],0);
 // Conditional hypergeometric probability, probability-ordering two-sided Fisher.
 // Relative log weights centered at the mode; avoids factorial overflow and
 // normalizing tiny absolute probabilities. Inclusive ties within log tolerance.
 const lo=Math.max(0,r1-c2),hi=Math.min(r1,c1);
 const mode=Math.max(lo,Math.min(hi,Math.floor((r1+1)*(c1+1)/(N+2))));
 const logs=new Float64Array(hi-lo+1);
 const step=x=>Math.log(c1-x)+Math.log(r1-x)-Math.log(x+1)-Math.log(c2-r1+x+1);
 for(let x=mode;x<hi;x++)logs[x+1-lo]=logs[x-lo]+step(x);
 for(let x=mode-1;x>=lo;x--)logs[x-lo]=logs[x+1-lo]-step(x);
 const observed=logs[a-lo];let total=0,tail=0;
 // Normalize the selected tail separately to retain log probabilities even
 // when the final p-value is too small to represent as a floating point number.
 for(const l of logs){total+=Math.exp(l);if(l<=observed+1e-10)tail+=Math.exp(l-observed);}
 const logFisher=Math.min(0,observed+Math.log(tail)-Math.log(total));
 const risk1=a/r1,risk2=c/r2,rd=risk1-risk2,rr=risk2===0?null:risk1/risk2;
 const or=b*c===0?null:a*d/(b*c);
 const positive=cells.every(v=>v>0),z=1.959963984540054;
 const logCI=(v,se)=>[Math.exp(Math.log(v)-z*se),Math.exp(Math.log(v)+z*se)];
 const seRD=Math.sqrt(risk1*(1-risk1)/r1+risk2*(1-risk2)/r2);
 return {N,expected,chi2,pearsonP:Math.min(1,erfc(Math.sqrt(chi2/2))),yates,yatesP:Math.min(1,erfc(Math.sqrt(yates/2))),fisherP:Math.exp(logFisher),logFisher,
  risk1,risk2,rd,rr,or,rdCI:positive?[rd-z*seRD,rd+z*seRD]:null,
  rrCI:positive?logCI(rr,Math.sqrt(1/a-1/r1+1/c-1/r2)):null,
  orCI:positive?logCI(or,Math.sqrt(1/a+1/b+1/c+1/d)):null,
  sparse:expected.some(e=>e<5),zero:!positive};
}
