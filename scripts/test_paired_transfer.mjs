import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('../src/lib/content/bilingual-basics.json',import.meta.url),'utf8'));
const se=r=>Math.sqrt((32-32*r)/25);
assert.equal(se(.75).toFixed(2),'0.57');
assert.equal(se(0).toFixed(2),'1.13');
assert.equal(se(-.5).toFixed(2),'1.39');
const d=rows.find(x=>x.id==='design'), t=rows.find(x=>x.id==='pairing-transfer');
for(const [l,v] of [['fr',['0,57','1,13','1,39']],['en',['0.57','1.13','1.39']]]){
 assert.ok(d.wrong[l].includes(v[0]) && d.wrong[l].includes(v[1]));
 assert.equal(t[l].length,6);
 assert.ok(t[l][5].includes(v[2]) && t.wrong[l]);
}
console.log('Paired transfer PASS');
