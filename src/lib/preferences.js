import { writable } from 'svelte/store';
export const language = writable('fr');
export const theme = writable('system');
export const languageKey='pharmacometrie-language';
export const themeKey='pk-theme';
/** @param {string} key @param {string} value */
export function persist(key,value){try{localStorage.setItem(key,value)}catch{}}
/** @param {string} key */
export function read(key){try{return localStorage.getItem(key)}catch{return null}}
