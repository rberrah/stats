// Fixed fictional Gaussian draw (Python random.Random(137).gauss, rounded to 6 decimals).
// Reference quantiles: Python statistics.NormalDist.inv_cdf((i+0.5)/25), rounded to 8 decimals.
const quantiles=[-2.05374891,-1.55477359,-1.28155157,-1.08031934,-0.91536509,-0.77219321,-0.64334541,-0.52440051,-0.41246313,-0.30548079,-0.20189348,-0.10043372,0,0.10043372,0.20189348,0.30548079,0.41246313,0.52440051,0.64334541,0.77219321,0.91536509,1.08031934,1.28155157,1.55477359,2.05374891];
const sample=[0.923028,0.451228,0.723298,-0.044344,-1.078115,1.508125,0.97271,-0.708222,1.857691,-0.454807,-0.534318,-0.086232,-1.084357,0.533937,0.227,0.002967,0.545311,-0.089222,0.49425,-0.382733,0.532008,-1.90945,1.745486,-0.430736,-0.058728];
/** @param {string} shape */
export function qqData(shape,mu=0,sigma=1){
  const values=sample.map((v,i)=>mu+sigma*(shape==='skew'?Math.exp(v):shape==='tails'?v**3:shape==='outlier'&&i===0?8:v)).sort((a,b)=>a-b);
  const mean=values.reduce((s,v)=>s+v,0)/values.length;
  const sd=Math.sqrt(values.reduce((s,v)=>s+(v-mean)**2,0)/(values.length-1));
  return {points:values.map((y,i)=>({x:quantiles[i],y})),line:[mean+sd*quantiles[0],mean+sd*quantiles[24]],mean,sd};
}
