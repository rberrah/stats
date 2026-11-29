import { writable } from 'svelte/store';
import { PREFS } from './explain-contract.mjs';
export const language = writable('fr');
export const theme = writable('system');
export const languageKey=PREFS.language;
export const themeKey=PREFS.theme;
/** @param {string} key @param {string} value */
export function persist(key,value){try{localStorage.setItem(key,value)}catch{}}
/** @param {string} key */
export function read(key){try{return localStorage.getItem(key)}catch{return null}}
