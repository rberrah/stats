// @ts-nocheck
// Original educational implementation. Input rows [day, deaths, censored]; deaths precede censoring at ties.
// Greenwood log-log pointwise 95% CIs, not simultaneous confidence bands.
export function km(counts){
  let n=counts.reduce((s,x)=>s+x[1]+x[2],0),s=1,g=0,cumD=0,median=null;
  const total=n, points=[];
  for(const [t,d,c] of counts){
    const before=s; const risk=n;
    s*=1-d/n; if(d&&n>d)g+=d/(n*(n-d));cumD+=d;
    if(median===null&&s<=.5)median=t;
    let lo=s,hi=s;
    if(s>0&&s<1&&g>0){const loglog=Math.log(-Math.log(s)),se=Math.sqrt(g)/Math.abs(Math.log(s));lo=Math.exp(-Math.exp(loglog+1.959963984540054*se));hi=Math.exp(-Math.exp(loglog-1.959963984540054*se));}
    points.push({t,d,c,risk,before,s,lo,hi,naive:1-cumD/total,remaining:n-d-c});n-=d+c;
  }
  return {total,median,points};
}
export function atDay(curve,day){return curve.points.filter(p=>p.t<=day).at(-1)||{s:1,lo:1,hi:1,naive:1,remaining:curve.total};}
export function logrank(a,b){
  const times=[...new Set([...a,...b].map(x=>x[0]))].sort((a,b)=>a-b);
  const maps=[a,b].map(g=>new Map(g.map(row=>[row[0],row])));
  let n=[a,b].map(g=>g.reduce((s,x)=>s+x[1]+x[2],0)),oe=0,v=0;
  for(const t of times){const [x,y]=maps.map(m=>m.get(t)||[t,0,0]);const d=x[1]+y[1],N=n[0]+n[1];if(N>0)oe+=x[1]-d*n[0]/N;if(N>1)v+=n[0]*n[1]*d*(N-d)/(N*N*(N-1));n[0]-=x[1]+x[2];n[1]-=y[1]+y[2];}
  return {oe,v,chi2:v>0?oe**2/v:null};
}
