// Editorial classification from the 45-chapter audit. Not a quality certification.
const groups={
 KEEP:['C1','E1','F1','G5','G7'],
 REWORK:['A3','A4','A6','A8','B1','B3','B4','B5','B7','B8','C3','C5','D2','D3','D5','E3','E4','G2','G3','G4','G6','G8','G9','G10'],
 MERGE:['A1','A2','A7','B2','B9','C2','C4','D1','D4','E2','F2','F3','F4'],
 MOVE:['A5','B6','G1']
};
export const editorialStatus=Object.freeze(Object.fromEntries(Object.entries(groups).flatMap(([status,ids])=>ids.map(id=>[id,status]))));
/** @param {string|undefined|null} item */
export const statusFor=item=>editorialStatus[String(item??'').replace('-','')]??'REWORK';
export const recoverySequence=Object.freeze([
 {id:'design',slug:'g-5-schemas-etude',fr:'Définir le plan et la question',en:'Define the design and question'},
 {id:'effect',slug:'g-2-risque-relatif-odds-ratio',fr:'Quantifier et interpréter un effet',en:'Quantify and interpret an effect'},
 {id:'compare',slug:'a-4-comparaison-deux-pourcentages',fr:'Comparer deux proportions et leur précision',en:'Compare two proportions and their precision'},
 {id:'independence',slug:'a-6-chi2-independance',fr:'Construire les effectifs attendus',en:'Construct expected counts'},
 {id:'exact',slug:'a-8-test-exact-fisher',fr:'Comprendre une probabilité exacte',en:'Understand an exact probability'}
]);
/** @template {{programItem?:string}} T
 * @param {T[]} chapters */
export function partitionChapters(chapters){
 /** @type {T[]} */
 const core=[];
 /** @type {T[]} */
 const reference=[];
 for(const chapter of chapters)(['MERGE','MOVE'].includes(statusFor(chapter.programItem))?reference:core).push(chapter);
 return {core,reference};
}
