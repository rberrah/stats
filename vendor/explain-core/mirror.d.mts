/** Local declaration for the verbatim shared runtime (Core 6f972a7141a97744f28b0fd1faef8aba405aa87d). */
export type Locale='fr'|'en';
export type Theme='system'|'light'|'dark';
export type Pair=[string,string];
export type Route='home'|'game'|'learn'|'practice'|'explore'|'tools'|'news'|'resources';
export const MIRROR_ROUTES:Readonly<Record<Route,string>>;
export function mirrorHref(base:string,route:Route,lang:Locale,fragment?:string):string;
export function mirrorHeader(config:{base:string;brand:string;mark:string;lang:Locale;theme:Theme;active?:Route;ecosystem:Array<{key:string;url:string;fr:string;en:string;localized?:boolean}>}):string;
export function mirrorHome(config:{base:string;lang:Locale;brand:string;eyebrow:Pair;title:Pair;highlight:Pair;suffix:Pair;description:Pair;disclaimer:Pair;news:{date:string;title:Pair};game:{title:Pair;description:Pair};tracks:Array<{label:Pair;title:Pair;items:Array<{id:string;title:Pair;description:Pair}>}>}):string;
export function wireMirrorHeader(root:HTMLElement,callbacks:{onLanguage:(value:Locale)=>void;onTheme:(value:Theme)=>void}):()=>void;
