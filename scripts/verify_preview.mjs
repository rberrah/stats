import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:4173/stats/';
const registry=JSON.parse(fs.readFileSync(new URL('../src/lib/ecosystem.json',import.meta.url),'utf8'));
const topics=JSON.parse(fs.readFileSync(new URL('../src/lib/content/bilingual-basics.json',import.meta.url),'utf8'));
assert.equal(topics.length,7);
assert.equal(new Set(topics.map(t=>t.id)).size,7);
for (const topic of topics) for(const lang of ['fr','en']) assert.ok(topic[lang].length===6&&topic[lang].every(s=>typeof s==='string'&&s.trim()));
for (const path of ['','game/','game/survival/','game/cox/','learn/','practice/','tools/','explore/','chapitres/','exercices/','resume/','fiches/','glossaire/','references/','a-propos/']) {
  assert.ok(fs.existsSync('build/'+path+'index.html'),path+' must be prerendered');
}
const sitemap=fs.readFileSync('build/sitemap.xml','utf8');
for(const route of ['game','game/survival','game/cox','learn','practice','tools','explore','chapitres','exercices']) assert.ok(sitemap.includes('https://rberrah.github.io/stats/'+route+'/'),route+' sitemap');
const browser=await chromium.launch();
try {
 for(const width of [375,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=async(route,language='en')=>{const r=await page.goto(origin+route+'?lang='+language);assert.ok(r?.ok(),route);await page.waitForFunction(l=>document.documentElement.lang===l,language);};
  const overflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow at '+page.url());
  await open('');
  await page.getByText('Ecosystem',{exact:true}).click();
  const actual=await page.locator('header details').first().locator('a').evaluateAll(a=>a.map(x=>x.href));
  assert.deepEqual(actual,registry.map(r=>r.url+(r.localized?'?lang=en':'')));
  await page.getByText('Ecosystem',{exact:true}).click();
  await page.getByLabel('Theme').selectOption('dark');
  await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
  await overflow();
  await open('game/');
  await page.getByRole('radio',{name:/Randomized trial/}).check();
  await page.getByRole('radio',{name:/All patients in their randomized groups/}).check();
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByRole('button',{name:'Next',exact:true}).click();
  await page.getByRole('heading',{name:'Calculate the proportions'}).waitFor();
  await page.getByLabel('Dexamethasone (%)',{exact:true}).fill('22.9');
  await page.getByLabel('Usual care (%)',{exact:true}).fill('25.7');
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByLabel('Language',{exact:true}).selectOption('fr');
  await page.getByRole('heading',{name:'Construire les proportions'}).waitFor();
  assert.equal(await page.getByLabel('Dexaméthasone (%)',{exact:true}).inputValue(),'22.9');
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
  await page.reload();
  await page.getByRole('heading',{name:'Construire les proportions'}).waitFor();
  assert.equal(await page.getByLabel('Dexaméthasone (%)',{exact:true}).inputValue(),'22.9');
  await page.getByLabel('Niveau de confiance',{exact:true}).selectOption('99');
  await page.getByLabel('Langue',{exact:true}).selectOption('en');
  assert.equal(await page.getByLabel('Confidence level',{exact:true}).inputValue(),'99');
  await overflow();
  for(const [route,title] of [['learn/','Learn biostatistics'],['practice/','Independent practice'],['tools/','Statistical tools'],['explore/','Interactive explorations']]){
    await open(route);await page.getByRole('heading',{name:title,exact:true}).waitFor();await overflow();
    assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
  }
  await open('practice/');
  const section=page.locator('#design');await section.getByRole('radio').first().check();await section.getByRole('button',{name:'Check'}).click();await section.getByRole('status').filter({hasText:'Correct.'}).waitFor();
  await open('game/survival/');
  await page.getByRole('heading',{name:'Understand censoring'}).waitFor();
  await page.getByRole('radio',{name:'Follow-up ends without an observed death'}).check();
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByRole('button',{name:'2. Calculate'}).click();
  await page.getByRole('heading',{name:'Build Kaplan–Meier'}).waitFor();
  await page.getByLabel('S(t) (%)',{exact:true}).fill('99.432');
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await overflow();
  await page.getByLabel('Follow-up day',{exact:false}).fill('180');
  await page.getByText('S(180) =',{exact:false}).first().waitFor();
  await open('game/cox/');
  await page.getByRole('heading',{name:'Build a multivariable model'}).waitFor();
  await page.getByRole('checkbox',{name:'Age (+10 years)',exact:true}).check();
  await page.getByRole('checkbox',{name:'Recorded sex',exact:true}).check();
  await page.getByText('n = 227',{exact:false}).waitFor();
  await page.getByText('Age (+10 years)',{exact:true}).last().waitFor();
  await page.getByLabel('Language',{exact:true}).selectOption('fr');
  await page.getByRole('heading',{name:'Construire un modèle multivariable'}).waitFor();
  assert.ok(await page.getByRole('checkbox',{name:'Âge (+10 ans)',exact:true}).isChecked());
  await page.reload();
  await page.getByRole('heading',{name:'Construire un modèle multivariable'}).waitFor();
  assert.ok(await page.getByRole('checkbox',{name:'Sexe enregistré',exact:true}).isChecked());
  await overflow();
  await open('chapitres/');await page.getByText('This existing course or exercise is currently available in French only.',{exact:false}).waitFor();
  assert.deepEqual(errors,[],'browser page errors');
  await context.close();
  console.log('Browser smoke passed at',width);
 }
}finally{await browser.close();}
