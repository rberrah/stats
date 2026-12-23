import assert from 'node:assert/strict';
import {chapterQuizFeedback} from '../src/lib/content/chapterQuizFeedback.js';
const q=chapterQuizFeedback['b-3-precision-moyenne'];
for(const lang of ['fr','en']){
 const x=q[lang][1];
 assert.equal(x.correct,0);
 assert.equal(new Set(x.feedback).size,3);
 assert.ok(x.feedback[1].includes(lang==='fr'?'0,424':'0.424'));
 assert.ok(x.feedback[2].includes(lang==='fr'?'0,15':'0.15'));
}
for(const [n,w] of [[200,.424264],[400,.3],[1600,.15]]) assert.ok(Math.abs(.6*Math.sqrt(100/n)-w)<1e-6);
for(const lang of ['fr','en']){
 const x=q[lang][2];
 assert.equal(x.correct,1);
 assert.equal(new Set(x.feedback).size,3);
 for(const [i,w] of [[0,'0.45'],[1,'0.30'],[2,'0.367']]) assert.ok(x.feedback[i].includes(lang==='fr'?w.replace('.',','):w));
}
for(const [n,w] of [[400,.45],[900,.30],[600,.367423]]) assert.ok(Math.abs(.6*1.5*Math.sqrt(100/n)-w)<1e-6);
console.log('Precision feedback and transfer passed');
