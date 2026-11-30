// A visit is not a validation. A changed answer requires a fresh check.
/** @param {unknown} checked
 * @param {boolean[]} valid
 * @returns {number[]} */
export function checkedSteps(checked,valid){
 return [...new Set(Array.isArray(checked)?checked:[])].filter(i=>Number.isInteger(i)&&i>=0&&i<valid.length&&valid[i]).sort((a,b)=>a-b);
}
/** @param {number[]} checked
 * @param {number} index */
export function invalidateStep(checked,index){return checked.filter(i=>i!==index);}
/** @param {number} index
 * @param {number[]} checked */
export function canVisitStep(index,checked,free=false,total=5){
 if(!Number.isInteger(index)||index<0||index>=total)return false;
 const first=Array.from({length:total-1},(_,i)=>i).find(i=>!checked.includes(i))??total-1;
 return free||index<=first;
}

/** Human-entered decimal; accepts French comma, point, typographic minus.
 * @param {unknown} value @returns {number|null} */
export function parseTeachingDecimal(value){
 if(typeof value!=='string')return null;
 const normalized=value.trim().replace('−','-').replace(',','.');
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalized))return null;
 const n=Number(normalized);
 return Number.isFinite(n)?n:null;
}
/** @param {unknown} value @param {number} target @param {number} tolerance
 * @param {number} min @param {number} max @param {boolean} inclusive */
export function decimalWithin(value,target,tolerance,min=-Infinity,max=Infinity,inclusive=false){
 const n=parseTeachingDecimal(value);
 if(n===null||!Number.isFinite(target)||!Number.isFinite(tolerance)||tolerance<0||n<min||n>max)return false;
 const delta=Math.abs(n-target);
 return inclusive?delta<=tolerance:delta<tolerance;
}
