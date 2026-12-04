import {pairedRCode} from '../src/lib/tools/reproduction.js';
import assert from 'node:assert/strict';
import {pairedBinary} from '../src/lib/tools/paired-binary.js';
// Independent statsmodels 0.14.6 mcnemar, SciPy 1.17.0; paired Wald CI from NumPy.
const fixtures=[
  [
    [
      40,
      25,
      10,
      25
    ],
    0.016673847800120715,
    6.428571428571429,
    0.011229886652916672,
    5.6,
    0.01796047752607879,
    0.15,
    [
      0.0378359342847574,
      0.2621640657152426
    ]
  ],
  [
    [
      40,
      4,
      0,
      56
    ],
    0.125,
    4,
    0.04550026389635857,
    2.25,
    0.13361440253771584,
    0.04,
    null
  ],
  [
    [
      8,
      1,
      1,
      10
    ],
    1,
    0,
    1,
    0.5,
    0.47950012218695337,
    0,
    [
      -0.13859038243496777,
      0.13859038243496777
    ]
  ],
  [
    [
      0,
      0,
      0,
      10
    ],
    1,
    null,
    null,
    null,
    null,
    0,
    null
  ],
  [
    [
      0,
      1,
      0,
      0
    ],
    1,
    1,
    0.31731050786291115,
    0,
    1,
    1,
    null
  ],
  [
    [
      10,
      12,
      12,
      20
    ],
    1,
    0,
    1,
    0.041666666666666664,
    0.8382564863858263,
    0,
    [
      -0.17781154356871517,
      0.17781154356871517
    ]
  ],
  [
    [
      0,
      50,
      50,
      0
    ],
    1,
    0,
    1,
    0.01,
    0.920344325445942,
    0,
    [
      -0.1959963984540054,
      0.1959963984540054
    ]
  ],
  [
    [
      100,
      25,
      12,
      200
    ],
    0.04703102743951604,
    4.5675675675675675,
    0.03258279838561265,
    3.891891891891892,
    0.04851973828025081,
    0.03857566765578635,
    [
      0.0034393863528325574,
      0.07371194895874014
    ]
  ],
  [
    [
      100,
      12,
      25,
      200
    ],
    0.04703102743951604,
    4.5675675675675675,
    0.03258279838561265,
    3.891891891891892,
    0.04851973828025081,
    -0.03857566765578635,
    [
      -0.07371194895874014,
      -0.0034393863528325574
    ]
  ],
  [
    [
      1,
      1,
      49998,
      50000
    ],
    0,
    49995.0000800016,
    0,
    49993.0001800036,
    0,
    -0.49997,
    [
      -0.5030690991124723,
      -0.4968709008875278
    ]
  ],
  [
    [
      0,
      50000,
      50000,
      0
    ],
    1,
    0,
    1,
    0.00001,
    0.9974768716831944,
    0,
    [
      -0.006197950323045616,
      0.006197950323045616
    ]
  ],
  [
    [
      30,
      25,
      10,
      35
    ],
    0.016673847800120715,
    6.428571428571429,
    0.011229886652916672,
    5.6,
    0.01796047752607879,
    0.15,
    [
      0.0378359342847574,
      0.2621640657152426
    ]
  ]
];
for(const [v,...ref] of fixtures){
 const r=pairedBinary(v),vals=[r.exactP,r.chi2,r.asymptoticP,r.corrected,r.correctedP,r.difference];
 for(let i=0;i<vals.length;i++)assert.ok(ref[i]===null?vals[i]===null:Math.abs(vals[i]-ref[i])<(i===0?1e-10:i===2||i===4?2e-7:1e-9),JSON.stringify({v,i,vals,ref}));
 if(ref[6]===null)assert.equal(r.ci,null);else for(let i=0;i<2;i++)assert.ok(Math.abs(r.ci[i]-ref[6][i])<1e-12);
 const s=pairedBinary([v[0],v[2],v[1],v[3]]);assert.ok(Math.abs(r.exactP-s.exactP)<1e-12);assert.ok(Math.abs(r.difference+s.difference)<1e-12);assert.ok(Math.abs(r.after-r.before-r.difference)<1e-12);
}
for(const v of [[0,0,0,0],[1,-1,2,3],[1,1.5,2,3],['1',2,3,4],[100001,0,0,0]])assert.throws(()=>pairedBinary(v));
const ex=pairedBinary([0,100000,0,0]);assert.ok(ex.logExactP<-69000&&ex.exactP===0);assert.equal(pairedBinary([40,25,10,25]).exactP,pairedBinary([4000,25,10,4000]).exactP);
console.log('Paired binary calculator: 12 independent reference tables, symmetry and boundary checks passed');

// Exhaustive small binomial reference from direct probability recursion, independent of log weights.
for(let m=1;m<=64;m++){
 const weights=[2**(-m)];for(let i=1;i<=m;i++)weights.push(weights[i-1]*(m-i+1)/i);
 for(let b=0;b<=m;b++){
  const p=Math.min(1,2*weights.slice(0,Math.min(b,m-b)+1).reduce((a,v)=>a+v,0));
  assert.ok(Math.abs(pairedBinary([0,b,m-b,0]).exactP-p)<1e-12);
 }
}
console.log('Exhaustive binomial checks: 2144 small discordant-count cases');

for(const cells of [[40,25,10,25],[40,4,0,56],[8,1,1,10],[50,0,0,50]]){
 const code=pairedRCode(cells);
 assert.ok(code.includes('matrix(c('+cells.join(', ')+'), nrow=2, byrow=TRUE)'));
 assert.ok(code.includes('if (m > 0)'));
 assert.ok(code.includes('exact_p=1, log_exact_p=0'));
 assert.ok(code.includes('(abs(b-c)-1)^2/m'));
 assert.ok(code.includes('pbinom(min(b,c), m, 0.5, log.p=TRUE)'));
 assert.ok(code.includes('if (b > 0 && c > 0)'));
 assert.ok(code.includes('delta <- (b-c)/N'));
}
