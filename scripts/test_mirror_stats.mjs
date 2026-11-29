import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {mirrorHeader,mirrorHome,MIRROR_ROUTES} from '../vendor/explain-core/mirror.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url));
for(const [file,sha] of [['mirror.mjs','66cdf8a1813002141e1e22ce695289f7293f365d'],['mirror.css','792664ce8903ddf4746a27e8cbc60e6700bd286d'],['visual-pmx.css','14f448f75be7075f67ea6fdcd75bff49c3b07aa3']]){
 const bytes=read('vendor/explain-core/'+file);
 assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),sha);
}
const topics=JSON.parse(read('src/lib/content/bilingual-basics.json')),registry=JSON.parse(read('src/lib/ecosystem.json')),manifest=JSON.parse(read('src/lib/platform.json'));
const registryBytes=read('src/lib/ecosystem.json');
assert.equal(createHash('sha1').update('blob '+registryBytes.length+'\0').update(registryBytes).digest('hex'),'cfe98d34bbb615309354e068ae270b039a592402');
const tracks=[{label:['Fondations','Foundations'],title:['Méthodes','Methods'],items:topics.map(x=>({id:x.id,title:[x.fr[0],x.en[0]],description:[x.fr[1],x.en[1]]}))}];
const pair=['Texte français','English text'];
for(const lang of ['fr','en'])for(const theme of ['system','light','dark']){
 const header=mirrorHeader({base:'/stats/',brand:'Stats',mark:'St',lang,theme,ecosystem:registry});
 const home=mirrorHome({base:'/stats/',lang,brand:'Stats',eyebrow:pair,title:pair,highlight:pair,suffix:pair,description:pair,disclaimer:pair,news:{date:'2026-11-29',title:pair},game:{title:pair,description:pair},tracks});
 const connections=header.split('data-mirror-group="connections"')[1].split('</details>')[0];
 assert.deepEqual([...connections.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),registry.map(x=>x.url+(x.localized?'?lang='+lang:'')));
 assert.equal((header.match(/data-mirror-group=/g)||[]).length,5);
 assert.equal((home.match(/class="mirror-track"/g)||[]).length,9);
 assert.ok(header.includes('data-mirror-language="'+lang+'" aria-pressed="true"'));
 for(const match of (header+home).matchAll(/href="\/stats\/([^"?]*)\?lang=(fr|en)(?:#([^"]+))?"/g)){
  const [_,route,locale,anchor]=match;
  assert.equal(locale,lang);
  assert.ok(fs.existsSync(new URL('../src/routes/'+route+'+page.svelte',import.meta.url)),route);
  if(anchor){assert.equal(route,'chapitres/');assert.ok(topics.some(t=>t.id===anchor));}
 }
}
for(const s of manifest.spaces)assert.equal(s.route,'/'+MIRROR_ROUTES[s.id]);
const layout=read('src/routes/+layout.svelte').toString(),home=read('src/routes/+page.svelte').toString();
assert.ok(layout.includes('mirrorHeader(')&&layout.includes('wireMirrorHeader(')&&layout.includes('{@html headerHtml}'));
assert.ok(home.includes('homeSections(')&&home.includes('{@html blocks.intro}')&&home.includes('{@html blocks.map}'));
assert.ok(read('src/routes/chapitres/+page.svelte').toString().includes('id="catalogue-fr"'));
assert.ok(read('src/routes/exercices/+page.svelte').toString().includes('id="banque-fr"'));
console.log('Pinned Mirror files, generated FR/EN routes and consumer integration structure passed');
