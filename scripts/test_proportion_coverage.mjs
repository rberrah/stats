import assert from 'node:assert/strict';
import {proportionInterval,binomialMass,coverageComparison,recoveryReportContext,meanIntervals,studentReference} from '../src/lib/content/proportionCoverage.js';
// Independent scipy.stats.binom.pmf and norm.ppf(.975) enumeration.
for(const [n,p,w,v] of [[20,.01,.1820504414751267,.9831406623643484],[20,.05,.6389401372568057,.9245163262115039],[80,.4,.9483503096180864,.9483503096180864],[100,.5,.943112066359019,.943112066359019],[200,.99,.8650077679915176,.948253736369214],[40,.1,.9144632503276877,.9433171743852011],[400,.01,.9068388826542193,.9318120309429301]]){
 const q=coverageComparison(n,p);assert.ok(Math.abs(q.wald-w)<1e-12);assert.ok(Math.abs(q.wilson-v)<1e-12);
}
for(const n of [1,10,20,40,80,100,200,400])for(let i=0;i<=100;i++){
 const p=i/100,m=binomialMass(n,p),q=coverageComparison(n,p);
 assert.ok(Math.abs(m.reduce((a,b)=>a+b,0)-1)<1e-12);
 assert.ok(Math.abs(m.reduce((a,b,k)=>a+k*b,0)-n*p)<1e-10);
 assert.ok(q.wald>=0&&q.wald<=1&&q.wilson>=0&&q.wilson<=1);
 assert.ok(Math.abs(m[0]-(1-p)**n)<1e-12);
}
assert.deepEqual(proportionInterval(0,20,'wald'),[0,0]);
assert.ok(Math.abs(proportionInterval(0,20,'wilson')[1]-.16112515805281938)<1e-12);
assert.throws(()=>binomialMass(401,.2));assert.throws(()=>binomialMass(20,-.01));assert.throws(()=>proportionInterval(21,20,'wald'));
const ctx=recoveryReportContext('chi','95',3);
for(const [m,l,t] of [['fisher','95',3],['chi','99',3],['chi','95',6]])assert.notEqual(recoveryReportContext(m,l,t),ctx);
console.log('Binomial coverage and analysis-linked report context passed');

const m=meanIntervals(25,5.2,.6);
assert.ok(Math.abs(m.se-.12)<1e-15);
assert.ok(Math.abs(m.student[0]-4.952332172604637)<1e-12);
assert.ok(Math.abs(m.student[1]-5.447667827395363)<1e-12);
assert.equal(meanIntervals(5,5.2,.6).normalCoverage,.8784403402128016);
for(const n of Object.keys(studentReference).map(Number))for(let i=2;i<=15;i++){
 const a=meanIntervals(n,5.2,i/10);
 assert.ok(a.student[0]<a.normal[0]&&a.student[1]>a.normal[1]);
 assert.ok(a.student[0]>=3&&a.student[1]<=7.4);
 assert.ok(Math.abs((a.student[0]+a.student[1])/2-5.2)<1e-12);
}
assert.throws(()=>meanIntervals(11,5.2,.6));assert.throws(()=>meanIntervals(25,5.2,0));
console.log('Student vs estimated-SD normal interval comparisons passed');
