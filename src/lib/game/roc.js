// @ts-nocheck
// Empirical ROC for grouped counts; no individual records or model fitting.
export function roc(bins){
 const P=bins.reduce((s,b)=>s+b[1],0),N=bins.reduce((s,b)=>s+b[2],0);
 if(!P||!N)throw Error('Both outcome classes required');
 let tp=0,fp=0,auc=0;
 const points=[{threshold:null,tp:0,fp:0,tn:N,fn:P,se:0,sp:1,fpr:0}];
 for(const [threshold,p,n] of bins){
  if(!Number.isFinite(threshold)||!Number.isInteger(p)||!Number.isInteger(n)||p<0||n<0||p+n===0)throw Error('Invalid bin');
  if(points.length>1&&threshold>=points.at(-1).threshold)throw Error('Bins must be strictly descending');
  const prev=points.at(-1);tp+=p;fp+=n;
  const point={threshold,tp,fp,tn:N-fp,fn:P-tp,se:tp/P,sp:(N-fp)/N,fpr:fp/N};
  auc+=(point.fpr-prev.fpr)*(point.se+prev.se)/2;points.push(point);
 }
 return {P,N,auc,points};
}
export function atThreshold(result,threshold){
 if(!Number.isFinite(threshold))throw Error('Finite cutoff required');
 return result.points.filter(p=>p.threshold===null||p.threshold>=threshold).at(-1);
}
export function predictive(point,prevalence){
 if(!Number.isFinite(prevalence)||prevalence<=0||prevalence>=1)throw Error('Prevalence must lie in (0,1)');
 const tp=point.se*prevalence,fn=(1-point.se)*prevalence,fp=(1-point.sp)*(1-prevalence),tn=point.sp*(1-prevalence);
 return {tp,fp,tn,fn,ppv:tp+fp>0?tp/(tp+fp):null,npv:tn+fn>0?tn/(tn+fn):null};
}
