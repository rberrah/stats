import assert from 'node:assert/strict';
import {editorialStatus,partitionChapters,recoverySequence,statusFor} from '../src/lib/content/curriculum.js';
import {checkedSteps,invalidateStep,canVisitStep} from '../src/lib/game/journeyProgress.js';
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
