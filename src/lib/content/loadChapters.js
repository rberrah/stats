// Charge les chapitres Markdown (français), parse frontmatter + blocs `step`.
// import.meta.glob en mode eager pour un usage synchrone côté client.
// @ts-nocheck
import matter from 'gray-matter';
import katex from 'katex';
import MarkdownIt from 'markdown-it';
import {withChapterQuizFeedback} from './chapterQuizFeedback.js';

// Polyfill Buffer pour le navigateur (gray-matter en a besoin).
const BufferPoly =
  typeof Buffer !== 'undefined'
    ? Buffer
    : class extends Uint8Array {
        static from(str) {
          return new TextEncoder().encode(str);
        }
        static isBuffer(b) {
          return b instanceof Uint8Array;
        }
      };
if (!globalThis.Buffer) globalThis.Buffer = BufferPoly;

const md = new MarkdownIt({ html: true, linkify: true, breaks: true });

// Encadrés pédagogiques : syntaxe `:::type … :::` en Markdown.
const CALLOUTS = {
  pitfall: 'Piège',
  key: 'À retenir',
  clinical: 'En clinique',
  note: 'Note',
  math: 'Côté calcul',
  howto: 'Comment la lire',
  recall: 'Rappel'
};

function renderMd(src) {
  return md.render(renderMath(src));
}

/**
 * Rend un corps Markdown en HTML en gérant les encadrés `:::type … :::`.
 * @param {string} body
 * @returns {string}
 */
function renderBody(body,lang='fr') {
  const re = /^:::(\w+)[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm;
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(body)) !== null) {
    out += renderMd(body.slice(last, m.index));
    const type = m[1].toLowerCase();
    const label = (lang==='en'?{pitfall:'Pitfall',key:'Key points',clinical:'In clinical practice',note:'Note',math:'Calculation',howto:'Reading the plot',recall:'Reminder'}:CALLOUTS)[type] ?? type;
    const inner = renderMd(m[2]);
    out += `<aside class="callout callout-${type}"><p class="callout-label">${label}</p>${inner}</aside>\n`;
    last = re.lastIndex;
  }
  out += renderMd(body.slice(last));
  return out;
}

const files = import.meta.glob('../../content/chapters/*.md', { query: '?raw', import: 'default', eager: true });

/**
 * @typedef {{title:string, html:string, viz?:string}} Step
 * @typedef {{id:string, slug:string, title:string, description:string, order:number, track:string, duration:string, programItem:string, theme:string, level:string, layer:string, tags:string[], prerequisites:string[], glossary:string[], sources:string[], reviewed_on:string, status:string, quiz:{prompt:string,options:string[],correct:number}[], steps:Step[]}} Chapter
 */

const chapters = Object.entries(files)
  // Les fichiers préfixés par « _ » (ex. `_TEMPLATE.md`) sont ignorés au build.
  .filter(([path]) => !/\/_[^/]*\.md$/.test(path))
  .map(([path, raw]) => parseChapter(path, raw));

function parseChapter(path, raw) {
  const { data, content } = matter(raw);
  /** @type {Step[]} */
  const steps = extractSteps(content);
  /** @type {Chapter} */
  const chapter = {
    id: data.id ?? data.slug,
    track: data.track ?? 'pharmaco',
    slug: data.slug,
    title: data.title,
    description: data.description ?? '',
    order: Number(data.order ?? 999),
    duration: data.duration ?? '',
    programItem: data.programItem ?? '',
    theme: data.theme ?? '',
    level: data.level ?? '',
    layer: data.layer ?? '',
    tags: data.tags ?? [],
    prerequisites: data.prerequisites ?? [],
    glossary: data.glossary ?? [],
    // Schéma commun aux 3 sites : vérifiabilité
    sources: data.sources ?? [],
    reviewed_on: data.reviewed_on ? String(data.reviewed_on) : '',
    status: data.status ?? '',
    quiz: data.quiz ?? [],
    steps
  };
  return chapter;
}

/** @type {Chapter[]} */
const sorted = chapters.sort((a, b) => a.order - b.order);

export default sorted;

// English overlays preserve original slug, numeric keys, source IDs and viz bindings.
const englishFiles=import.meta.glob('../../content/translations/en/*.json',{eager:true,import:'default'});
const english=Object.fromEntries(Object.entries(englishFiles).map(([p,v])=>[p.split('/').pop().replace(/\.json$/,''),v]));
export const hasEnglish=slug=>Object.hasOwn(english,slug);
export function localizeChapter(chapter,lang){
 if(!chapter)return chapter;
 const en=lang==='en'&&english[chapter.slug];
 if(!en)return {...chapter,quiz:withChapterQuizFeedback(chapter.slug,'fr',chapter.quiz),contentLanguage:'fr'};
 if(en.steps.length!==chapter.steps.length||en.quiz.length!==chapter.quiz.length||en.quiz.some((q,i)=>q.correct!==chapter.quiz[i].correct||q.options.length!==chapter.quiz[i].options.length))throw Error('Translation structure mismatch '+chapter.slug);
 return {...chapter,title:en.title,description:en.description,quiz:withChapterQuizFeedback(chapter.slug,'en',en.quiz),steps:chapter.steps.map((step,i)=>({...step,title:en.steps[i].title,html:renderBody(en.steps[i].body,'en')})),contentLanguage:'en'};
}


/**
 * @param {string} content
 * @returns {Step[]}
 */
function extractSteps(content) {
  /** @type {Step[]} */
  const blocks = [];
  const regex = /<!--\s*step:([^>]*)-->([\s\S]*?)<!--\s*\/step\s*-->/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const meta = parseMeta(m[1]);
    const body = m[2].trim();
    blocks.push({
      title: meta.title ?? 'Étape',
      html: renderBody(body),
      viz: meta.viz
    });
  }
  return blocks;
}

/**
 * Rend les délimiteurs LaTeX avant MarkdownIt (KaTeX au build : pas de flash).
 * @param {string} source
 * @returns {string}
 */
function renderMath(source) {
  return source
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const html = katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false });
      return `\n<div class="math-rendered math-display">${html}</div>\n`;
    })
    .replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      return katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false });
    });
}

/**
 * @param {string} str
 * @returns {Record<string, string>}
 */
function parseMeta(str) {
  /** @type {Record<string, string>} */
  const meta = {};
  // Valeur entre guillemets doubles (peut contenir des apostrophes) OU entre
  // apostrophes (peut contenir des guillemets doubles).
  const re = /(\w+)=(?:"([^"]*)"|'([^']*)')/g;
  let m;
  while ((m = re.exec(str)) !== null) meta[m[1]] = m[2] ?? m[3];
  return meta;
}
