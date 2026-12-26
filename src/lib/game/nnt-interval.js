// ARR expressed in percentage points; continuous reciprocal, not rounded patients.
import { effects } from './recovery.js';

/** @param {{point:number,lo:number,hi:number}} interval */
export function reciprocalInterval({point,lo,hi}){
  if(![point,lo,hi].every(Number.isFinite)||lo>point||point>hi) throw new RangeError('ordered finite ARR interval required');
  // Positive ARR: benefit (NNT); negative ARR: harm (NNH). Zero has no finite reciprocal.
  // null means no branch or, within a branch, no finite upper bound.
  return {
    benefit: hi>0 ? {min:100/hi,max:lo>0?100/lo:null} : null,
    harm: lo<0 ? {min:100/(-lo),max:hi<0?100/(-hi):null} : null,
    point: point===0?null:{kind:point>0?'benefit':'harm',value:100/Math.abs(point)},
    includesZero: lo<=0&&hi>=0
  };
}

export function nntScenarios(){
  const e=effects(), point=-100*e.rd;
  return [
    {id:'observed',point,lo:-100*e.rdCI[1],hi:-100*e.rdCI[0]},
    {id:'near',point,lo:.1,hi:2*point-.1},
    {id:'cross',point,lo:-.5,hi:2*point+.5}
  ];
}
