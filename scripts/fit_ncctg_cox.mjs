// Offline reproducible teaching analysis. Pass public source CSV as an argument; do not commit patient rows.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
function parse(csv){
 const [head,...lines]=csv.trim().split(/\r?\n/),cols=head.split(',');
 const records=lines.map(l=>Object.fromEntries(l.split(',').map((x,i)=>[cols[i],x])));
 const rows=records.filter(r=>r['ph.ecog']!==''&&r.age!==''&&r.sex!=='');
 if(records.length!==228||rows.length!==227||rows.some(r=>!['1','2'].includes(r.status)||!['1','2'].includes(r.sex)||!['0','1','2','3'].includes(r['ph.ecog'])||!Number.isFinite(+r.age)||+r.time<=0||!Number.isFinite(+r.time)))throw Error('Unexpected input');
 return rows.map(r=>({time:+r.time,event:+r.status-1,x:[+r['ph.ecog']>=2?1:0,(+r.age-60)/10,+r.sex-1]}));
}
function solve(A,b){
 const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let j=0;j<n;j++){let p=j;for(let i=j+1;i<n;i++)if(Math.abs(M[i][j])>Math.abs(M[p][j]))p=i;
 if(Math.abs(M[p][j])<1e-12)throw Error('Singular information');[M[j],M[p]]=[M[p],M[j]];const q=M[j][j];M[j]=M[j].map(v=>v/q);
 for(let i=0;i<n;i++)if(i!==j){const f=M[i][j];M[i]=M[i].map((v,k)=>v-f*M[j][k]);}}
 return M.map(r=>r[n]);
}
function cox(rows,cols){
 const p=cols.length,days=[...new Set(rows.filter(r=>r.event).map(r=>r.time))].sort((a,b)=>a-b);
 const sets=days.map(t=>({deaths:rows.filter(r=>r.event&&r.time===t).map(r=>cols.map(j=>r.x[j])),risk:rows.filter(r=>r.time>=t).map(r=>cols.map(j=>r.x[j]))}));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function evaluate(beta){
  let ll=0,score=Array(p).fill(0),info=Array.from({length:p},()=>Array(p).fill(0));
  for(const {deaths,risk} of sets){
   const d=deaths.length,w=risk.map(x=>Math.exp(dot(x,beta))),den=w.reduce((s,x)=>s+x,0),mu=beta.map((_,j)=>risk.reduce((s,x,i)=>s+w[i]*x[j],0)/den);
   ll+=deaths.reduce((s,x)=>s+dot(x,beta),0)-d*Math.log(den);
   for(let j=0;j<p;j++){score[j]+=deaths.reduce((s,x)=>s+x[j],0)-d*mu[j];for(let k=0;k<p;k++)info[j][k]+=d*(risk.reduce((s,x,i)=>s+w[i]*x[j]*x[k],0)/den-mu[j]*mu[k]);}
  }return {ll,score,info};
 }
 let beta=Array(p).fill(0),iterations=0,cur=evaluate(beta),nullLL=cur.ll;
 while(iterations<50&&Math.max(...cur.score.map(Math.abs))>1e-8){
   const delta=solve(cur.info,cur.score);let a=1,trial,next;
   do{trial=beta.map((b,j)=>b+a*delta[j]);next=evaluate(trial);if(next.ll>=cur.ll-1e-12)break;a/=2;}while(a>=1/1024);
   if(a<1/1024)throw Error('Line search failed');
   beta=trial;cur=next;iterations++;
 }
 if(Math.max(...cur.score.map(Math.abs))>1e-7)throw Error('Did not converge');
 const se=beta.map((_,j)=>Math.sqrt(solve(cur.info,beta.map((_,k)=>+(j===k)))[j]));
 const coefficients=beta.map((b,j)=>({variable:cols[j],beta:b,se:se[j],hr:Math.exp(b),lo:Math.exp(b-1.959963984540054*se[j]),hi:Math.exp(b+1.959963984540054*se[j])}));
 // Independent finite difference of a direct partial log likelihood, not analytical gradient.
 const direct=b=>sets.reduce((s,{deaths,risk})=>s+deaths.reduce((a,x)=>a+dot(x,b),0)-deaths.length*Math.log(risk.reduce((a,x)=>a+Math.exp(dot(x,b)),0)),0);
 const eps=1e-4;const numerical=beta.map((_,j)=>{let b=beta.slice(),c=beta.slice();b[j]+=eps;c[j]-=eps;return (direct(b)-direct(c))/(2*eps);});
 if(numerical.some(x=>Math.abs(x)>1e-5))throw Error('Finite-difference score mismatch');
 return {columns:cols,n:rows.length,events:rows.filter(r=>r.event).length,coefficients,logLik:cur.ll,nullLogLik:nullLL,AIC:-2*cur.ll+2*p,iterations,maxScore:Math.max(...cur.score.map(Math.abs)),maxNumericalScore:Math.max(...numerical.map(Math.abs))};
}
const input=fs.readFileSync(process.argv[2]);
const blob=createHash('sha1').update('blob '+input.length+'\0').update(input).digest('hex');
if(blob!=='344a7483996f7b8c6e8bfa007b8283b3225ef65b')throw Error('Unexpected source blob: '+blob);
const rows=parse(input.toString('utf8'));
const result={sourceBlob:blob,sourcePMID:'8120560',method:'Cox proportional hazards; Breslow ties; complete cases; Wald 95% CI',variables:['ECOG 2–3 vs 0–1','Age per 10 years, centered at 60','Female vs male (recorded sex)'],models:[[0],[0,1],[0,2],[0,1,2]].map(c=>cox(rows,c))};
console.log(JSON.stringify(result,null,2));
