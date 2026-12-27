import assert from 'node:assert/strict';
import { chapterQuizFeedback } from '../src/lib/content/chapterQuizFeedback.js';
const cases = Array(10).fill(0.5), controls = Array(10).fill(0.5);
for (const inclusive of [true,false]) {
  const positive = s => inclusive ? s >= 0.5 : s > 0.5;
  assert.equal(cases.filter(positive).length, inclusive ? 10 : 0);
  assert.equal(controls.filter(positive).length, inclusive ? 10 : 0);
}
assert.equal(cases.flatMap(a=>controls.map(b=>a>b?1:a===b?0.5:0)).reduce((a,b)=>a+b,0)/100,0.5);
for (const locale of ['fr','en']) {
  const feedback = Object.values(chapterQuizFeedback).flatMap(ch=>ch[locale]??[]).flatMap(q=>q.feedback??[]);
  assert.ok(feedback.some(s=>s.includes('≥ 0') && s.includes('> 0') && s.includes('10') && s.includes(locale==='fr'?'fictifs':'hypothetical')));
}
console.log('ROC constant-score regression passed');
