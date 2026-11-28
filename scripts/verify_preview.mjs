import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:4173/stats/';
const registry=JSON.parse(fs.readFileSync(new URL('../src/lib/ecosystem.json',import.meta.url),'utf8'));
const topics=JSON.parse(fs.readFileSync(new URL('../src/lib/content/bilingual-basics.json',import.meta.url),'utf8'));
assert.equal(topics.length,9);
assert.equal(new Set(topics.map(t=>t.id)).size,9);
for (const topic of topics) for(const lang of ['fr','en']) assert.ok(topic[lang].length===6&&topic[lang].every(s=>typeof s==='string'&&s.trim()));
for (const path of ['','game/','game/survival/','game/cox/','game/roc/','game/power/','learn/','practice/','tools/','explore/','chapitres/','exercices/','resume/','fiches/','glossaire/','references/','a-propos/']) {
  assert.ok(fs.existsSync('build/'+path+'index.html'),path+' must be prerendered');
}
const sitemap=fs.readFileSync('build/sitemap.xml','utf8');
for(const route of ['game','game/survival','game/cox','game/roc','game/power','learn','practice','tools','explore','chapitres','exercices']) assert.ok(sitemap.includes('https://rberrah.github.io/stats/'+route+'/'),route+' sitemap');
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
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('header details').first().getAttribute('open'),null);
  assert.ok(await page.locator('header details').first().locator('summary').evaluate(e=>e===document.activeElement));
  await page.getByLabel('Theme').selectOption('dark');
  await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
  await overflow();
  await open('game/');
  assert.equal(await page.locator('.journey-choice').count(),5);
  assert.equal(await page.locator('.journey-choice a').count(),10);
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
  await page.locator('#diagnostics').getByText('Global test',{exact:false}).waitFor();
  await page.getByRole('radio',{name:'Insufficient evidence against the null for this alternative; continue diagnostics.'}).check();
  await page.getByRole('button',{name:'Check diagnostics'}).click();
  await page.locator('#diagnostics').getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByLabel('Language',{exact:true}).selectOption('fr');
  await page.getByRole('heading',{name:'Construire un modèle multivariable'}).waitFor();
  assert.ok(await page.getByRole('checkbox',{name:'Âge (+10 ans)',exact:true}).isChecked());
  await page.reload();
  await page.getByRole('heading',{name:'Construire un modèle multivariable'}).waitFor();
  assert.ok(await page.getByRole('checkbox',{name:'Sexe enregistré',exact:true}).isChecked());
  await overflow();
  await open('game/roc/');
  await page.getByRole('heading',{name:'Define the reference outcome'}).waitFor();
  await page.getByRole('radio',{name:'The malignant/benign diagnosis supplied in the dataset'}).check();
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByRole('button',{name:'2. Calculate'}).click();
  await page.getByLabel('Sensitivity (%)',{exact:true}).fill('75.94');
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByRole('button',{name:'3. Choose cutoff'}).click();
  const exact=page.getByLabel('Exact cutoff',{exact:true});
  await exact.selectOption({label:'13.61'});
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByLabel('Prevalence',{exact:true}).fill('25');
  await page.getByLabel('Language',{exact:true}).selectOption('fr');
  await page.getByRole('heading',{name:'Évaluer un test diagnostique'}).waitFor();
  assert.equal(await page.getByLabel('Prévalence',{exact:true}).inputValue(),'25');
  await page.reload();
  await page.getByRole('heading',{name:'Évaluer un test diagnostique'}).waitFor();
  assert.equal(await page.getByLabel('Prévalence',{exact:true}).inputValue(),'25');
  await overflow();
  await open('game/power/');
  await page.getByRole('heading',{name:'Plan the size of a clinical trial'}).waitFor();
  await page.getByRole('radio',{name:'Probability of rejecting H₀ if the target effect and assumptions are true.'}).check();
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByRole('button',{name:'2. Calculate'}).click();
  await page.getByLabel('Evaluable group size',{exact:true}).fill('834');
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correct'}).waitFor();
  await page.getByLabel('Target reduction',{exact:true}).fill('5');
  await page.getByText('3,526',{exact:true}).waitFor();
  await page.getByLabel('Language',{exact:true}).selectOption('fr');
  await page.getByRole('heading',{name:'Dimensionner un essai clinique'}).waitFor();
  assert.equal(await page.getByLabel('Réduction cible',{exact:true}).inputValue(),'5');
  await page.reload();
  await page.getByRole('heading',{name:'Dimensionner un essai clinique'}).waitFor();
  assert.equal(await page.getByLabel('Réduction cible',{exact:true}).inputValue(),'5');
  await overflow();
  await open('chapitres/');await page.getByText('This existing course or exercise is currently available in French only.',{exact:false}).waitFor();
  // Independently open all interpretation links in a clean storage context, both locales and themes.
  const independent=await browser.newContext({viewport:{width:width===375?320:1280,height:900}});
  const direct=await independent.newPage();
  const directErrors=[];direct.on('pageerror',e=>directErrors.push(e.message));
  for(const locale of ['en','fr']){
    await direct.goto(origin+'game/?lang='+locale);
    await direct.waitForFunction(l=>document.documentElement.lang===l,locale);
    const links=await direct.locator('.journey-choice a:not(.btn)').evaluateAll(as=>as.map(a=>a.href));
    assert.equal(links.length,5);
    for(const mode of ['light','dark']){
      await direct.getByLabel(locale==='en'?'Theme':'Thème',{exact:true}).selectOption(mode);
      for(const url of links){
        const before=new URL(direct.url()),target=new URL(url);
        const sameDocument=before.origin===target.origin&&before.pathname===target.pathname&&before.search===target.search;
        const r=await direct.goto(url);
        assert.ok(r?r.ok():sameDocument,url);
        await direct.waitForFunction(l=>document.documentElement.lang===l,locale);
        await direct.waitForFunction(m=>document.documentElement.dataset.theme===m,mode);
        assert.equal(new URL(direct.url()).hash,'#interpret-results');
        assert.equal(await direct.locator('#interpret-results').count(),1);
        assert.ok(await direct.locator('#interpret-results').isVisible());
        assert.ok(await direct.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+url+' '+mode);
        for(const slider of await direct.locator('main input[type=range]').all()){
          assert.ok(await slider.evaluate(e=>e.getBoundingClientRect().height>=24),'slider hit area');
        }
      }
    }
  }
  assert.deepEqual(directErrors,[],'independent journey errors');
  await independent.close();
  assert.deepEqual(errors,[],'browser page errors');
  await context.close();
  console.log('Browser smoke passed at',width);
 }
}finally{await browser.close();}
