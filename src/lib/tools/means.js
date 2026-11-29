// @ts-nocheck
// Two-sided t tests for means; no imputation, independent observations/pairs.
export const MAX_SAMPLE=5000;
export function parseValues(text){
 if(typeof text!=='string'||text.length>160000)throw Error('limit');
 const tokens=text.trim().split(/\s+/);
 if(tokens.length<2)throw Error('size');
 if(tokens.length>MAX_SAMPLE)throw Error('limit');
 if(tokens.some(v=>!/^[-+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][-+]?\d+)?$/.test(v)))throw Error('values');
 const values=tokens.map(v=>Number(v.replace(',','.')));
 validate(values);return values;
}
function validate(a){
 if(!Array.isArray(a)||a.length<2)throw Error('size');
 if(a.length>MAX_SAMPLE)throw Error('limit');
 if(a.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9))throw Error('values');
}
const lanczos=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
function logGamma(z){
 if(z<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);
 z--;let x=.9999999999998099;for(let i=0;i<lanczos.length;i++)x+=lanczos[i]/(z+i+1);
 const t=z+7.5;return .9189385332046727+(z+.5)*Math.log(t)-t+Math.log(x);
}
// Regularized incomplete beta: continued fraction with symmetry.
function fraction(a,b,x){
 const tiny=1e-300,guard=v=>Math.abs(v)<tiny?tiny:v;
 let c=1,d=1/guard(1-(a+b)*x/(a+1)),h=d;
 for(let m=1;m<=400;m++){
  const k=2*m;let q=m*(b-m)*x/((a+k-1)*(a+k));
  d=1/guard(1+q*d);c=guard(1+q/c);h*=d*c;
  q=-(a+m)*(a+b+m)*x/((a+k)*(a+k+1));
  d=1/guard(1+q*d);c=guard(1+q/c);const delta=d*c;h*=delta;
  if(Math.abs(delta-1)<2e-14)return h;
 }
 throw Error('convergence');
}
function beta(x,a,b){
 if(x<=0)return 0;if(x>=1)return 1;
 const front=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));
 const p=x<(a+1)/(a+b+2)?front*fraction(a,b,x)/a:1-front*fraction(b,a,1-x)/b;
 return Math.min(1,Math.max(0,p));
}
export function twoSidedT(t,df){
 if(!Number.isFinite(df)||df<1||df>2*MAX_SAMPLE-2||Number.isNaN(t))throw Error('distribution');
 return beta(df/(df+t*t),df/2,.5);
}
export function criticalT(df){
 let lo=0,hi=16;for(let i=0;i<64;i++){const mid=(lo+hi)/2;if(twoSidedT(mid,df)>.05)lo=mid;else hi=mid;}return (lo+hi)/2;
}
export function describe(a){
 const origin=a[0],n=a.length,offset=a.reduce((s,v)=>s+(v-origin),0)/n,mean=origin+offset;
 const variance=a.reduce((s,v)=>s+((v-origin)-offset)**2,0)/(n-1);
 const sorted=[...a].sort((a,b)=>a-b),mid=(n-1)/2;
 return {n,mean,variance,sd:Math.sqrt(variance),median:(sorted[Math.floor(mid)]+sorted[Math.ceil(mid)])/2,min:sorted[0],max:sorted[n-1]};
}
export function compareMeans(a,b,paired=false){
 validate(a);validate(b);if(paired&&a.length!==b.length)throw Error('pairing');
 const s1=describe(a),s2=describe(b),difference=paired?b.map((v,i)=>v-a[i]):null,ds=paired?describe(difference):null;
 const delta=paired?ds.mean:s2.mean-s1.mean;
 const calculate=(name,se,df)=>{
  if(!(se>0)||!Number.isFinite(se)||!Number.isFinite(df))return {name,delta,se:null,df:null,t:null,p:null,ci:null};
  // Numerical round-off near df=1 when one variance is zero.
  df=Math.min(2*MAX_SAMPLE-2,Math.max(1,df));
  const t=delta/se,p=twoSidedT(t,df),q=criticalT(df);
  return {name,delta,se,df,t,p,ci:[delta-q*se,delta+q*se]};
 };
 if(paired)return {s1,s2,ds,difference,tests:[calculate('paired',ds.sd/Math.sqrt(ds.n),ds.n-1)]};
 const u=s1.variance/s1.n,v=s2.variance/s2.n,df=s1.n+s2.n-2;
 // Scale Welch df calculation to avoid overflow/underflow when variances differ.
 const scale=Math.max(u,v),p=scale?u/scale:0,q=scale?v/scale:0;
 const welchDF=(p+q)**2/(p*p/(s1.n-1)+q*q/(s2.n-1));
 const pooled=((s1.n-1)*s1.variance+(s2.n-1)*s2.variance)/df;
 return {s1,s2,ds:null,difference:null,tests:[calculate('welch',Math.sqrt(u+v),welchDF),calculate('student',Math.sqrt(pooled*(1/s1.n+1/s2.n)),df)]};
}
export function histogram(series){
 const lo=Math.min(...series.map(a=>Math.min(...a))),hi=Math.max(...series.map(a=>Math.max(...a)));
 const bins=lo===hi?1:Math.min(16,Math.max(5,Math.ceil(Math.sqrt(Math.max(...series.map(a=>a.length))))));
 const counts=series.map(a=>{const out=Array(bins).fill(0);for(const v of a)out[lo===hi?0:Math.min(bins-1,Math.floor((v-lo)/(hi-lo)*bins))]++;return out.map(v=>v/a.length)});
 return {lo,hi,bins,counts};
}
