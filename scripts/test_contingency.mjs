import assert from 'node:assert/strict';
import {contingency} from '../src/lib/tools/contingency.js';
import {rCode,csvReport} from '../src/lib/tools/contingency-report.js';
// Independent SciPy 1.17.0 chi2_contingency (both corrections), fisher_exact two-sided.
const fixtures=[
  [
    [
      482,
      1622,
      1110,
      3211
    ],
    5.8661832230593784,
    0.015434480517966339,
    5.717991673810077,
    0.016791926860980893,
    0.016309027272509338
  ],
  [
    [
      1,
      9,
      8,
      2
    ],
    9.8989898989899,
    0.0016536951637003395,
    7.272727272727273,
    0.00700094198944864,
    0.005477494641581329
  ],
  [
    [
      0,
      10,
      5,
      5
    ],
    6.666666666666667,
    0.009823274507519235,
    4.266666666666667,
    0.03886710381241731,
    0.032507739938080496
  ],
  [
    [
      5,
      5,
      5,
      5
    ],
    0,
    1,
    0,
    1,
    1
  ],
  [
    [
      1,
      2,
      2,
      1
    ],
    0.6666666666666666,
    0.4142161782425251,
    0,
    1,
    1
  ],
  [
    [
      3,
      97,
      1,
      99
    ],
    1.020408163265306,
    0.31242221124269054,
    0.2551020408163265,
    0.613505266127911,
    0.621202458995485
  ],
  [
    [
      0,
      1,
      1,
      0
    ],
    2,
    0.15729920705028105,
    0,
    1,
    1
  ],
  [
    [
      10,
      20,
      30,
      40
    ],
    0.7936507936507936,
    0.37299848361348686,
    0.4464285714285714,
    0.5040358664525046,
    0.5044757698516285
  ],
  [
    [
      100,
      900,
      150,
      850
    ],
    11.428571428571429,
    0.0007232327164301936,
    10.975999999999999,
    0.0009229943590897624,
    0.0008950875386906894
  ],
  [
    [
      25000,
      25000,
      25000,
      25000
    ],
    0,
    1,
    0,
    1,
    1
  ],
  [
    [
      1,
      49999,
      4,
      49996
    ],
    1.800090004500225,
    0.17970161415476474,
    0.8000400020001,
    0.3710814098522096,
    0.37498749968749123
  ]
];
for(const [v,x,p,y,q,f] of fixtures){const a=contingency(v);for(const [actual,expected,tol] of [[a.chi2,x,1e-9],[a.pearsonP,p,2e-7],[a.yates,y,1e-9],[a.yatesP,q,2e-7],[a.fisherP,f,1e-9]])assert.ok(Math.abs(actual-expected)<tol,JSON.stringify({v,actual,expected}));const b=contingency([v[2],v[3],v[0],v[1]]);assert.ok(Math.abs(a.fisherP-b.fisherP)<1e-9);assert.ok(Math.abs(a.rd+b.rd)<1e-12);assert.ok(a.expected.every(x=>x>0));}
for(const v of [[-1,2,3,4],[1.5,2,3,4],[NaN,2,3,4],[0,0,1,2],[0,1,0,2],[100001,1,1,1],['1',2,3,4]])assert.throws(()=>contingency(v));
const r=contingency([482,1622,1110,3211]);assert.ok(Math.abs(r.rr-.8917899839002501)<1e-12);assert.ok(Math.abs(r.rd-(-.027797527857144733))<1e-12);assert.ok(Math.abs(r.rrCI[0]-.8123020329290411)<1e-10);assert.ok(Math.abs(r.rrCI[1]-.979056241576932)<1e-10);
const extreme=contingency([50000,0,0,50000]);assert.ok(extreme.logFisher<-60000&&extreme.fisherP===0);assert.equal(extreme.rrCI,null);
console.log('2x2 calculator: 11 SciPy fixtures, row reversal, boundaries and effect checks passed');

// Verify the actual CSV export, including separation and underflow. The numeric schema is unchanged.
const rowsOf=csv=>Object.fromEntries(csv.trim().split('\n').slice(1).map(row=>{const [key,...values]=row.split(',');return [key,values]}));
for(const [cells] of fixtures){
 const v=contingency(cells);
 for(const method of ['pearson','fisher']){
  const rows=rowsOf(csvReport(cells,v,method));
  assert.equal(Number(rows['p_'+method][0]),method==='pearson'?v.pearsonP:v.fisherP);
  assert.equal(rows['p_'+method+'_underflow'],undefined);
  assert.equal(Number(rows.RD[0]),v.rd);
  assert.equal(Number(rows.group1_event[0]),cells[0]);
  assert.equal(Number(rows.group2_event[0]),cells[2]);
  if(method==='fisher')assert.equal(Number(rows.log_p_fisher[0]),v.logFisher);
  assert.match(rCode(cells,method,v.zero),method==='pearson'?/chisq.test\(m, correct=FALSE\)/:/fisher.test\(m, alternative="two.sided"\)/);
 }
}
for(const method of ['pearson','fisher']){
 const cells=[5000,0,0,5000],v=contingency(cells),rows=rowsOf(csvReport(cells,v,method));
 assert.equal(rows['p_'+method][0],'');
 assert.equal(rows['p_'+method+'_underflow'][0],'1');
 assert.equal(Number(rows['p_'+method+'_upper_bound'][0]),1e-300);
 assert.equal(rows.RR[0],'');assert.equal(rows.OR[0],'');
 if(method==='fisher')assert.equal(Number(rows.log_p_fisher[0]),v.logFisher);
}
console.log('2x2 reproducibility: CSV/R contracts, finite probabilities and underflow checked');
