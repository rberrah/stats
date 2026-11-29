import topics from '$lib/content/bilingual-basics.json';
import {error} from '@sveltejs/kit';
export const prerender=true;
export const entries=()=>topics.map(t=>({id:t.id}));
/** @type {import('./$types').PageLoad} */
export const load=({params})=>{const topic=topics.find(t=>t.id===params.id);if(!topic)error(404,'Unknown primer');return {topic};};
