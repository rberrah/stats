import assert from 'node:assert/strict';
import {meansRCode} from '../src/lib/tools/reproduction.js';
import {compareMeans,parseValues,histogram,twoSidedT,criticalT} from '../src/lib/tools/means.js';
// SciPy 1.17.0 ttest_ind, ttest_rel, t.ppf and t.sf reference fixtures.
const fixtures=[["welch",[10,12,11,13,14,9],[13,16,15,12,17,14],3,2.7774602993176547,10,0.019535605462663152,[0.593334976704798,5.4066650232952025]],["student",[10,12,11,13,14,9],[13,16,15,12,17,14],3,2.7774602993176547,10,0.019535605462663152,[0.593334976704798,5.4066650232952025]],["welch",[9,10,11,10,9,11,10,10],[3,7,10,13,19],0.4,0.14673166222642922,4.07779702689165,0.890313142268922,[-7.112159718654784,7.9121597186547845]],["student",[9,10,11,10,9,11,10,10],[3,7,10,13,19],0.4,0.18925125050058686,11,0.8533426204112543,[-4.251985451657167,5.051985451657168]],["welch",[1,2],[4,9],5,1.9611613513818404,1.0798722044728435,0.2856363232446614,[-22.246607370335713,32.24660737033571]],["student",[1,2],[4,9],5,1.9611613513818404,2,0.18889289434618728,[-5.969655114602883,15.969655114602883]],["welch",[3,3,3,3],[2,4,8],1.666666666666667,0.9449111825230684,2,0.4444444444444443,[-5.922499400526851,9.255832733860185]],["student",[3,3,3,3],[2,4,8],1.666666666666667,1.1293848786315643,5,0.30998717356390293,[-2.1268169724847588,5.460150305818093]],["welch",[1,2,3,4],[1,2,3,4],0,0,6,1,[-2.2337146951647133,2.2337146951647133]],["student",[1,2,3,4],[1,2,3,4],0,0,6,1,[-2.2337146951647133,2.2337146951647133]],["paired",[20,21,19,23,22,18],[21,23,19,25,25,19],1.5,3.5032452487268535,5,0.01722454968034138,[0.3993426152919868,2.600657384708013]],["paired",[1,2,4,9],[2,2,2,11],0.25,0.29277002188455997,3,0.788779981789736,[-2.467530883796015,2.967530883796015]],["paired",[100,200,300,400,500],[102,199,303,405,498],1.3999999999999773,1.086610735988866,4,0.33830688737888004,[-2.17719928447011,4.97719928447011]],["welch",[100000000,100000001,100000002,100000003],[100000003,100000004,100000006],2.8333333283662796,2.5924756911094677,3.9593147751605993,0.06114410226001369,[-0.21339813040616296,5.880064787138722]],["student",[100000000,100000001,100000002,100000003],[100000003,100000004,100000006],2.8333333283662796,2.6680004827637522,5,0.04445499933405281,[0.1034555658792824,5.563211090853277]],["welch",[1,1.001,1.002],[200,201,202],199.999,346.40825625888306,2.000004,0.000008333147695105174,[197.51486580722386,202.48313419277613]],["student",[1,1.001,1.002],[200,201,202],199.999,346.40825625888306,4,4.1665268555526863e-10,[198.39601786963337,201.60198213036662]],["paired",[1,2],[2,6],2.5,1.6666666666666667,1,0.34404173924526144,[-16.55930710426204,21.55930710426204]]];
const distribution=[[1,12.706204736174694,0.06345103486110713],[2,4.302652729749462,0.00985245702332569],[3.7,2.8675207071911895,0.0008239668418246423],[5,2.5705818356363146,0.00017094757574296363],[10,2.228138851986274,0.0000015895531755964125],[100,1.9839715185235518,9.90168898459413e-17],[9998,1.9602012873568369,1.9633795694947156e-23]];
let n=0;
function close(a,b,tol=5e-8){if(!Number.isFinite(a)||Math.abs(a-b)>tol*Math.max(1,Math.abs(b)))throw Error(JSON.stringify({a,b,tol}));n++;}
function relative(a,b){if(Math.abs(a/b-1)>1e-7)throw Error(JSON.stringify({a,b}));n++;}
for(const [method,a,b,delta,t,df,p,ci] of fixtures){
 const r=compareMeans(a,b,method==='paired').tests.find(x=>x.name===method);
 close(r.delta,delta);close(r.t,t);close(r.df,df);relative(r.p,p);close(r.ci[0],ci[0]);close(r.ci[1],ci[1]);
 const swap=compareMeans(b,a,method==='paired').tests.find(x=>x.name===method);close(swap.delta,-r.delta);close(swap.p,r.p);close(swap.ci[0],-r.ci[1]);
}
for(const [df,q,p] of distribution){close(criticalT(df),q);relative(twoSidedT(10,df),p);close(twoSidedT(0,df),1);}
for(const pair of [[[1,1],[2,2],false],[[1,2],[2,3],true]])for(const t of compareMeans(...pair).tests){if(t.p!==null)throw Error('zero SE');n++;}
for(const [a,b,paired] of [[[1],[2,3],false],[[1,2],[1,2,3],true],[[NaN,2],[1,2],false],[[1e10,2],[1,2],false]]){let failed=false;try{compareMeans(a,b,paired)}catch{failed=true}if(!failed)throw Error('input');n++;}
if(JSON.stringify(parseValues('1,5\n-2.5 3e1'))!==JSON.stringify([1.5,-2.5,30]))throw Error('parse');n++;
for(const s of ['1','1,2,3 4','1 NA','2 Infinity','1e99 2']){let failed=false;try{parseValues(s)}catch{failed=true}if(!failed)throw Error('parse');n++;}
for(const h of [histogram([[1,2,3],[3,4]]),histogram([[2,2],[2,2]])])for(const a of h.counts)close(a.reduce((s,x)=>s+x,0),1);
console.log('Mean comparison: '+n+' checks passed (18 SciPy method fixtures, 7 t distributions, symmetry, parsing and boundaries)');

for(const [a,b,paired] of [[[10,12,11,13,14,9],[13,16,15,12,17,14],false],[[20,21,19],[21,23,19],true],[[3,3,3],[5,5,5],false],[[1,2,3],[2,3,4],true]]){
 const result=compareMeans(a,b,paired),code=meansRCode(a,b,result);
 assert.ok(code.includes('a <- c('+a.join(', ')+')'));
 assert.ok(code.includes('b <- c('+b.join(', ')+')'));
 if(result.tests.every(row=>row.p===null)){
  assert.ok(!code.includes('t.test('));assert.ok(code.includes('test and CI undefined'));
 }else{
  assert.ok(code.includes('t.test(b, a, '+(paired?'paired=TRUE':'var.equal=FALSE')));
  assert.ok(code.includes('alternative="two.sided", conf.level=0.95'));
  if(!paired)assert.ok(code.includes('var.equal=TRUE'));
 }
}
