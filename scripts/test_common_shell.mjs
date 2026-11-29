import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PREFS,SPACES,resolveLanguage,resolveTheme,languageHref,validateManifest} from '../src/lib/explain-contract.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const manifest=JSON.parse(read('src/lib/platform.json'));
assert.deepEqual(validateManifest(manifest),[]);
assert.deepEqual(manifest.spaces.map(s=>s.id),SPACES);
assert.equal(PREFS.language,'pharmacometrie-language');assert.equal(PREFS.theme,'pk-theme');
const registry=JSON.parse(read('src/lib/ecosystem.json'));
assert.deepEqual(registry.map(x=>x.url),['https://rberrah.github.io/ecosystem/','https://rberrah.github.io/pharmacometrie/','https://rberrah.github.io/multiomics/','https://rberrah.github.io/stats/','https://rberrah.github.io/Omics2PK/','https://rberrah.github.io/pgx/','https://rberrah.github.io/aih/','https://rberrah.github.io/biomarkers/']);
assert.deepEqual(registry.map(x=>x.localized),[true,true,true,false,true,true,true,true]);
for(const lang of ['fr','en']){assert.equal(resolveLanguage({search:'?lang='+lang,stored:lang==='fr'?'en':'fr'}),lang);assert.equal(resolveLanguage({search:'?lang=invalid',stored:lang}),lang);for(const item of registry){assert.ok(item[lang]);const u=item.localized?languageHref(item.url,lang):item.url;assert.equal(u,item.url+(item.localized?'?lang='+lang:''));}}
assert.equal(resolveLanguage({stored:'invalid'}),'fr');assert.equal(resolveTheme('invalid'),'system');for(const mode of ['light','dark','system'])assert.equal(resolveTheme(mode),mode);
assert.equal(languageHref('/stats/game/?foo=1#interpret-results','en'),'/stats/game/?foo=1&lang=en#interpret-results');assert.equal(languageHref('https://www.r-project.org/','en'),'https://www.r-project.org/');
for(const s of manifest.spaces)assert.ok(fs.existsSync(new URL('../src/routes'+s.route+'+page.svelte',import.meta.url)),s.route);
console.log('Common shell contract and route checks passed');
