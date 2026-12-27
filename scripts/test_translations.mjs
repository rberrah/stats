import assert from 'node:assert/strict';
import fs from 'node:fs';
import matter from 'gray-matter';
import {exercises,localizedExercises} from '../src/lib/content/exercises.js';
import {markedTerms} from '../src/lib/content/marks.js';
import {chapterQuizFeedback,withChapterQuizFeedback} from '../src/lib/content/chapterQuizFeedback.js';
const root=new URL('../src/content/',import.meta.url);
const translated=fs.readdirSync(new URL('translations/en/',root)).filter(x=>x.endsWith('.json'));
assert.equal(translated.length,45);
const allOriginal=fs.readdirSync(new URL('chapters/',root)).filter(x=>x.endsWith('.md')&&!x.startsWith('_')).map(x=>x.replace(/\.md$/,'.json'));
assert.equal(allOriginal.length,45);assert.deepEqual([...translated].sort(),[...allOriginal].sort(),'Every full chapter must have exactly one English overlay');
for(const prefix of ['g-5-','g-6-','g-7-','g-8-','g-9-','g-10-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
for(const prefix of ['g-1-','g-2-','g-3-','g-4-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
for(const prefix of ['f-1-','f-2-','f-3-','f-4-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
for(const prefix of ['e-1-','e-2-','e-3-','e-4-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
for(const prefix of ['d-1-','d-2-','d-3-','d-4-','d-5-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
for(const prefix of ['c-1-','c-2-','c-3-','c-4-','c-5-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
for(const prefix of ['b-1-','b-2-','b-3-','b-4-','b-5-','b-6-','b-7-','b-8-','b-9-'])assert.equal(translated.filter(x=>x.startsWith(prefix)).length,1,'Missing or duplicate translated lesson '+prefix);
const originalSlugs=fs.readdirSync(new URL('chapters/',root)).filter(x=>/^a-\d+-.*\.md$/.test(x)).map(x=>x.replace(/\.md$/,'.json'));
assert.equal(originalSlugs.length,8);
for(const slug of originalSlugs)assert.ok(translated.includes(slug),'Missing proportions chapter '+slug);
let feedbackQuestions=0,feedbackOptions=0;
for(const file of translated){
 const slug=file.replace(/\.json$/,'');
 const original=matter(fs.readFileSync(new URL('chapters/'+slug+'.md',root),'utf8'));
 const en=JSON.parse(fs.readFileSync(new URL('translations/en/'+file,root),'utf8'));
 const steps=[...original.content.matchAll(/<!--\s*step:([^>]*)-->([\s\S]*?)<!--\s*\/step\s*-->/g)];
 assert.ok(en.title.trim()&&en.description.trim());
 assert.equal((original.content.match(/<!--\s*\/step\s*-->/g)||[]).length,steps.length,'Unmatched step ending: '+slug);
 assert.equal((original.content.match(/<!--\s*step:/g)||[]).length,steps.length,'Unmatched step opening: '+slug);
 assert.equal(en.steps.length,steps.length);
 assert.equal(en.quiz.length,original.data.quiz.length);
 for(let i=0;i<steps.length;i++){
  assert.ok(en.steps[i].title.trim()&&en.steps[i].body.trim());
  assert.deepEqual([...en.steps[i].body.matchAll(/^:::(\w+)/gm)].map(x=>x[1]),[...steps[i][2].matchAll(/^:::(\w+)/gm)].map(x=>x[1]));
  assert.equal((en.steps[i].body.match(/\$\$/g)||[]).length,(steps[i][2].match(/\$\$/g)||[]).length);
 }
 for(let i=0;i<en.quiz.length;i++){assert.equal(en.quiz[i].correct,original.data.quiz[i].correct);assert.equal(en.quiz[i].options.length,original.data.quiz[i].options.length);assert.ok(en.quiz[i].prompt.trim()&&en.quiz[i].options.every(x=>x.trim()));}
 for(const [lang,quiz] of [['fr',original.data.quiz],['en',en.quiz]]){
  const enriched=withChapterQuizFeedback(slug,lang,quiz);
  if(!Object.hasOwn(chapterQuizFeedback,slug)){assert.strictEqual(enriched,quiz);continue;}
  assert.equal(enriched.length,quiz.length);
  for(const [i,q] of enriched.entries()){
   const {feedback,...unchanged}=q;assert.deepEqual(unchanged,quiz[i]);
   assert.equal(feedback.length,q.options.length);assert.equal(new Set(feedback).size,feedback.length);
   assert.ok(feedback.every(x=>typeof x==='string'&&x.trim().length>20));
   feedbackQuestions++;feedbackOptions+=feedback.length;
  }
  assert.throws(()=>withChapterQuizFeedback(slug,lang,[{...quiz[0],correct:-1},...quiz.slice(1)]),/Stale chapter quiz feedback/);
 }
}
assert.ok(feedbackQuestions>=104&&feedbackOptions>=312);
for(const slug of ['a-1-ecart-reduit','a-4-comparaison-deux-pourcentages'])assert.ok(Object.hasOwn(chapterQuizFeedback,slug),'Missing proportion-specific feedback: '+slug);
assert.ok(translated.filter(file=>/^[ef]-/.test(file)).every(file=>Object.hasOwn(chapterQuizFeedback,file.replace(/\.json$/,''))),'All foundations and test-selection chapters require option-specific feedback');
assert.ok(translated.filter(file=>file.startsWith('g-')).every(file=>Object.hasOwn(chapterQuizFeedback,file.replace(/\.json$/,''))),'All clinical-statistics chapters require option-specific feedback');
assert.ok(Object.keys(chapterQuizFeedback).every(slug=>translated.includes(slug+'.json')));
console.log('Chapter option feedback coverage: '+feedbackQuestions+' localized questions, '+feedbackOptions+' explanations');
for(const [i,e] of localizedExercises('en').entries()){assert.equal(e.answer,exercises[i].answer);assert.equal(e.tol,exercises[i].tol);assert.equal(e.chapter,exercises[i].chapter);assert.equal(e.unit,exercises[i].unit);assert.deepEqual(markedTerms(e.q),e.indices.map(x=>x.mot));assert.ok(e.explain.trim());}
console.log('Chapter translation structural parity, original answer keys and localized exercises passed: '+translated.length+' full English chapter files');

const {chooserLeaves,localizedChooser}=await import('../src/lib/content/choixTest.js');
const frLeaves=chooserLeaves('fr'),enLeaves=chooserLeaves('en');
assert.ok(frLeaves.length>=20);assert.equal(new Set(frLeaves.map(x=>x.id)).size,frLeaves.length);assert.deepEqual(frLeaves.map(x=>[x.id,x.liens.map(l=>l.slug)]),enLeaves.map(x=>[x.id,x.liens.map(l=>l.slug)]));
function checkTree(fr,en){if(fr.result){assert.ok(fr.result&&en.result&&fr.detail&&en.detail);assert.equal(fr.id,en.id);return;}assert.ok(fr.q&&en.q);assert.equal(fr.options.length,en.options.length);for(let i=0;i<fr.options.length;i++){assert.ok(fr.options[i].label&&en.options[i].label);checkTree(fr.options[i].node,en.options[i].node);}}
checkTree(localizedChooser('fr'),localizedChooser('en'));

const {glossary,localizedGlossary,searchGlossary,glossaryLabel}=await import('../src/lib/content/glossary.js');
const {referenceGroups,localizedReferenceGroups}=await import('../src/lib/content/references.js');
const {tracks,localizedTracks}=await import('../src/lib/content/tracks.js');
assert.equal(glossary.length,45);
assert.equal(new Set(glossary.map(x=>x.term)).size,45);
for(const [i,e] of localizedGlossary('en').entries()){assert.equal(e.key,glossary[i].term);assert.ok(e.term.trim()&&e.def.trim());assert.equal(glossaryLabel(e.key,'en'),e.term);assert.ok(searchGlossary(e.key,'en').some(x=>x.key===e.key));}
for(const lang of ['fr','en']){const groups=localizedReferenceGroups(lang);assert.deepEqual(groups.map(g=>g.id),referenceGroups.map(g=>g.id));for(let i=0;i<groups.length;i++)assert.deepEqual(groups[i].items.map(r=>[r.id,r.url,r.doi,r.pmid,r.isbn]),referenceGroups[i].items.map(r=>[r.id,r.url,r.doi,r.pmid,r.isbn]));assert.deepEqual(localizedTracks(lang).map(t=>t.id),tracks.map(t=>t.id));}

// All primers have an explicit, independently authored explanation of the rejected alternative.
const primerFeedback=JSON.parse(fs.readFileSync(new URL('../src/lib/content/bilingual-basics.json',import.meta.url),'utf8'));
assert.equal(primerFeedback.length,11);
assert.equal(new Set(primerFeedback.map(t=>t.id)).size,11);
for(const topic of primerFeedback)for(const locale of ['fr','en']){
 assert.equal(topic[locale].length,6);
 assert.ok(typeof topic.wrong?.[locale]==='string'&&topic.wrong[locale].trim().length>40,topic.id+' '+locale);
 assert.notEqual(topic.wrong[locale],topic[locale][5]);
}
assert.equal(new Set(primerFeedback.flatMap(t=>Object.values(t.wrong))).size,primerFeedback.length*2);
console.log('Eleven bilingual primer distractor explanations verified.');
