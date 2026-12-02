// Fixed small teaching examples; exact conditional permutation tests.
export const healingA=[4,6,7,9,10,12],healingB=[8,11,13,14,16,18];
export const pressureBefore=[158,145,162,150,171,148,165,155],pressureAfter=[149,142,150,151,155,141,165,150];
/** Midranks in integer half-rank units. @param {number[]} values */
export function doubledRanks(values){
 if(values.some(v=>!Number.isFinite(v)))throw new RangeError('finite values required');
 const order=values.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v),out=Array(values.length).fill(0);
 for(let i=0;i<order.length;){let j=i+1;while(j<order.length&&order[j].v===order[i].v)j++;for(let k=i;k<j;k++)out[order[k].i]=i+1+j;i=j;}
 return out;
}
/** @param {Map<number,number>} hist @param {number} observed @param {number} center */
function summarize(hist,observed,center){
 const bins=[...hist].sort((a,b)=>a[0]-b[0]).map(([score,count])=>({score:score/2,count,tail:Math.abs(score-center)>=Math.abs(observed-center)}));
 const total=bins.reduce((s,b)=>s+b.count,0),extreme=bins.reduce((s,b)=>s+(b.tail?b.count:0),0);
 return {bins,total,extreme,p:extreme/total,maxCount:Math.max(...bins.map(b=>b.count))};
}
/** Six per independent group. Enumerate 924 assignments with midranks.
 * @param {number[]} a @param {number[]} b */
export function rankSum(a,b){
 if(a.length!==6||b.length!==6)throw new RangeError('six values per group required');
 const all=[...a,...b],r=doubledRanks(all),ra2=r.slice(0,6).reduce((s,v)=>s+v,0),u2=ra2-42;
 /** @type {Map<number,number>} */
 const hist=new Map();
 /** @param {number} start @param {number} left @param {number} sum */
 function choose(start,left,sum){if(left===0){const u=sum-42;hist.set(u,(hist.get(u)||0)+1);return;}for(let i=start;i<=12-left;i++)choose(i+1,left-1,sum+r[i]);}
 choose(0,6,0);
 const rows=all.map((value,i)=>({value,group:i<6?'A':'B',rank:r[i]/2})).sort((a,b)=>a.value-b.value);
 return {rows,ra:ra2/2,rb:78-ra2/2,ua:u2/2,ub:36-u2/2,min:Math.min(u2/2,36-u2/2),superiority:u2/72,ties:new Set(all).size<12,...summarize(hist,u2,36)};
}
/** Eight paired differences; Wilcox zero omission, conditional fair-sign enumeration.
 * @param {number[]} differences */
export function signedRank(differences){
 if(differences.length!==8||differences.some(v=>!Number.isFinite(v)))throw new RangeError('eight finite differences required');
 const nonzero=differences.map((d,i)=>({d,i})).filter(x=>x.d!==0),n=nonzero.length,r=doubledRanks(nonzero.map(x=>Math.abs(x.d))),sum2=n*(n+1);
 const rows=differences.map((d,i)=>({d,i,rank:0}));nonzero.forEach((v,j)=>rows[v.i].rank=r[j]/2);
 const wp2=nonzero.reduce((s,v,j)=>s+(v.d>0?r[j]:0),0);
 /** @type {Map<number,number>} */
 const hist=new Map();
 for(let mask=0;mask<2**n;mask++){let w=0;for(let i=0;i<n;i++)if(mask&(1<<i))w+=r[i];hist.set(w,(hist.get(w)||0)+1);}
 const dist=summarize(hist,wp2,sum2/2);
 return {...dist,p:n?dist.p:null,rows,n,zeros:8-n,wp:wp2/2,wm:(sum2-wp2)/2,min:Math.min(wp2,sum2-wp2)/2,max:sum2/2,ties:new Set(nonzero.map(x=>Math.abs(x.d))).size<n};
}
