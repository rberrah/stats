/** Tab-local, route-scoped educational controls, no patient data. Read only on mount.
 * @param {string} name */
function storageKey(name){return 'stats-workshop-v1:'+location.pathname.replace(/\/$/,'')+':'+name;}
/** @param {string} name @returns {Record<string,unknown>|null} */
export function readWorkshopState(name){
 if(typeof window==='undefined')return null;
 try{const raw=JSON.parse(sessionStorage.getItem(storageKey(name))||'null');return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:null;}catch{return null;}
}
/** @param {string} name @param {Record<string,number|string>} state */
export function rememberWorkshopState(name,state){
 if(typeof window==='undefined')return;
 try{sessionStorage.setItem(storageKey(name),JSON.stringify(state));}catch{}
}
/** @param {unknown} value @param {number} fallback @param {number} min @param {number} max @param {boolean} integer */
export function workshopNumber(value,fallback,min,max,integer=false){
 return typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max&&(!integer||Number.isInteger(value))?value:fallback;
}
