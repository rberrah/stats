import assert from 'node:assert/strict';
import fs from 'node:fs';
import {sampleSize} from '../src/lib/game/power.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const topics=JSON.parse(read('src/lib/content/bilingual-basics.json'));
assert.equal(topics.length,9);assert.equal(new Set(topics.map(t=>t.id)).size,9);
for(const topic of topics){assert.equal(topic.fr.length,6);assert.equal(topic.en.length,6);for(let i=0;i<6;i++)assert.ok(topic.fr[i].trim()&&topic.en[i].trim());}
for(const route of ['game','game/survival','game/cox','game/roc','game/power']){const source=read('src/routes/'+route+'/+page.svelte');assert.ok(source.includes('id="interpret-results"'));assert.ok(source.includes('t('));assert.ok(!source.includes('z(puissance)'));}
assert.throws(()=>sampleSize(.3,.23,'toString',.9,.05));assert.throws(()=>sampleSize(.3,.23,.05,'constructor',.05));
console.log('Journey locale structure, interpretation anchors and input guards passed');
