import assert from 'node:assert/strict';
import {editorialStatus,partitionChapters,recoverySequence,statusFor} from '../src/lib/content/curriculum.js';
import {checkedSteps,invalidateStep,canVisitStep,parseTeachingDecimal,decimalWithin} from '../src/lib/game/journeyProgress.js';
assert.equal(Object.keys(editorialStatus).length,45);
const chapters=Object.keys(editorialStatus).map(id=>({programItem:id[0]+'-'+id.slice(1)}));
const {core,reference}=partitionChapters(chapters);
assert.equal(core.length,29);assert.equal(reference.length,16);
assert.equal(new Set([...core,...reference]).size,45);
assert.equal(recoverySequence.length,5);
for(const c of chapters)assert.equal(statusFor(c.programItem),editorialStatus[c.programItem.replace('-','')]);
for(let mask=0;mask<16;mask++){
 const done=[0,1,2,3].filter(i=>mask&(1<<i));
 const first=[0,1,2,3].find(i=>!done.includes(i))??4;
 for(let i=0;i<5;i++){assert.equal(canVisitStep(i,done,false),i<=first);assert.equal(canVisitStep(i,done,true),true);}
 for(let i=0;i<4;i++){const changed=invalidateStep(done,i);assert.equal(changed.includes(i),false);assert.equal(changed.length,done.length-Number(done.includes(i)));}
}
assert.deepEqual(checkedSteps([0,0,1,2,4,-1],[true,false,true,true]),[0,2]);
assert.deepEqual(checkedSteps(null,[true]),[]);
assert.equal(canVisitStep(-1,[],true),false);
assert.equal(canVisitStep(5,[],true),false);
console.log('Curriculum and guided progression passed');

for(const [v,n] of [['1.906',1.906],[' 75,94 ',75.94],['−2,78',-2.78],['+.5',.5],['0',0],['+01',1]])assert.equal(parseTeachingDecimal(v),n);
for(const v of ['', ' ', '0x2','0b10','1e2','Infinity','NaN','1.2.3','1,2.3','1 000','75%', '1,',null,2,{},['2']])assert.equal(parseTeachingDecimal(v),null);
for(const [v,target,tol,min,max,expected] of [['0x2',1.992,.03,0,Infinity,false],['0x4c',75.943,.15,0,100,false],['100.1',100,.15,0,100,false],['-0.1',0,.15,0,100,false],['99.432',99.431818,.15,0,100,true],['75,94',75.943396,.15,0,100,true],['−2.78',-2.77975,.12,-100,100,true],['0.892',.89179,.015,0,Infinity,true]])assert.equal(decimalWithin(v,target,tol,min,max),expected);
assert.equal(decimalWithin('2',2,0,0,3,true),true);
assert.equal(decimalWithin('2',2,0,0,3),false);
assert.equal(decimalWithin('2',NaN,.1,0,3),false);
assert.equal(decimalWithin('2',2,-.1,0,3),false);
for(let i=0;i<=1000;i++){
 const n=i/10;
 assert.equal(decimalWithin(n.toFixed(1),n,.01,0,100),true);
 assert.equal(decimalWithin(n.toFixed(1).replace('.',','),n,.01,0,100),true);
}
console.log('Strict bilingual decimal input and domain boundaries passed');

// Tab-local workshop restoration rejects malformed or out-of-domain stored controls.
import {workshopNumber} from '../src/lib/content/workshopState.js';
for(const value of [null,undefined,'1',NaN,Infinity,-1,51,1.2,{},[]])assert.equal(workshopNumber(value,10,1,50,true),10);
assert.equal(workshopNumber(1,10,1,50,true),1);
assert.equal(workshopNumber(50,10,1,50,true),50);
assert.equal(workshopNumber(.69,0,-1.5,2),.69);
assert.equal(workshopNumber(2.1,0,-1.5,2),0);
console.log('Workshop restoration bounds passed');
