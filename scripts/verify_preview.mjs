import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:4173/stats/';
const registry=JSON.parse(fs.readFileSync(new URL('../src/lib/ecosystem.json',import.meta.url),'utf8'));
const topics=JSON.parse(fs.readFileSync(new URL('../src/lib/content/bilingual-basics.json',import.meta.url),'utf8'));
const translationDir=new URL('../src/content/translations/en/',import.meta.url);
const translations=fs.readdirSync(translationDir).filter(x=>x.endsWith('.json')).map(file=>({slug:file.slice(0,-5),...JSON.parse(fs.readFileSync(new URL(file,translationDir),'utf8'))}));
const originalSlugs=fs.readdirSync(new URL('../src/content/chapters/',import.meta.url)).filter(x=>x.endsWith('.md')&&!x.startsWith('_')).map(x=>x.slice(0,-3));
assert.equal(topics.length,9);
assert.equal(new Set(topics.map(t=>t.id)).size,9);
for (const topic of topics) for(const lang of ['fr','en']) assert.ok(topic[lang].length===6&&topic[lang].every(s=>typeof s==='string'&&s.trim()));
for (const path of ['','game/','game/survival/','game/cox/','game/roc/','game/power/','learn/','practice/','tools/','tools/contingency/','tools/paired-binary/','tools/means/','explore/','laboratoires/','outils/','actualites/','parcours/debutant/','chapitres/','exercices/','resume/','fiches/','glossaire/','references/','a-propos/']) {
  assert.ok(fs.existsSync('build/'+path+'index.html'),path+' must be prerendered');
}
for(const topic of topics)assert.ok(fs.existsSync('build/chapitres/methode/'+topic.id+'/index.html'),'primer '+topic.id);
const sitemap=fs.readFileSync('build/sitemap.xml','utf8');
for(const topic of topics)assert.ok(sitemap.includes('https://rberrah.github.io/stats/chapitres/methode/'+topic.id+'/'));
for(const route of ['game','game/survival','game/cox','game/roc','game/power','learn','practice','tools','tools/contingency','tools/paired-binary','tools/means','explore','laboratoires','outils','actualites','parcours/debutant','chapitres','exercices']) assert.ok(sitemap.includes('https://rberrah.github.io/stats/'+route+'/'),route+' sitemap');
const browser=await chromium.launch();
try {
 for(const width of [320,390,1440]){
  const context=await browser.newContext({viewport:{width,height:900}});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const open=async(route,language='en')=>{const r=await page.goto(origin+route+'?lang='+language);assert.ok(r?.ok(),route);await page.waitForFunction(l=>document.documentElement.lang===l,language);await page.locator('[data-mirror-ready=true]').waitFor();};
  const overflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow at '+page.url());
  const revealPreferences=async target=>{await target.locator('[data-mirror-ready=true]').waitFor();const burger=target.locator('.mirror-burger');if(await burger.isVisible()&&await burger.getAttribute('aria-expanded')!=='true')await burger.click();await target.locator('.mirror-theme').waitFor({state:'visible'});};
  const hidePreferences=async target=>{const burger=target.locator('.mirror-burger');if(await burger.isVisible()&&await burger.getAttribute('aria-expanded')==='true')await burger.click();};
  const setLang=async l=>{await revealPreferences(page);await page.locator('.mirror-language').getByRole('button',{name:l.toUpperCase(),exact:true}).click();await page.waitForFunction(v=>document.documentElement.lang===v,l);await page.locator('[data-mirror-language="'+l+'"][aria-pressed=true]').waitFor({state:'attached'});await page.locator('[data-mirror-ready=true]').waitFor();await hidePreferences(page);};
  const changeTheme=async(target,m)=>{for(let i=0;i<3;i++){await revealPreferences(target);const button=target.locator('.mirror-theme'),before=await button.getAttribute('data-theme-mode');if(before===m)break;await button.click();await target.waitForFunction(v=>document.querySelector('.mirror-theme')?.dataset.themeMode!==v,before);await target.locator('[data-mirror-ready=true]').waitFor();}await target.waitForFunction(v=>document.documentElement.dataset.theme===v,m);await hidePreferences(target);};
  const setTheme=m=>changeTheme(page,m);
  await open('');
  const toggle=page.locator('.mirror-header .mirror-burger');
  if(await toggle.isVisible())await toggle.click();
  await page.locator('[data-mirror-group="connections"]').locator('summary').click();
  const actual=await page.locator('[data-mirror-group="connections"]').locator('a').evaluateAll(a=>a.map(x=>x.href));
  assert.deepEqual(actual,registry.map(r=>r.url+(r.localized?'?lang=en':'')));
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-mirror-group="connections"]').getAttribute('open'),null);
  assert.ok(await page.locator('[data-mirror-group="connections"]').locator('summary').evaluate(e=>e===document.activeElement));
  await page.locator('[data-mirror-group="learn"]').locator('summary').click();
  assert.equal(await page.locator('[data-mirror-group="learn"]').locator('a').count(),3);
  await page.keyboard.press('Escape');
  if(await toggle.isVisible()){await page.keyboard.press('Escape');assert.equal(await toggle.getAttribute('aria-expanded'),'false');}
  await setTheme('dark');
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
  await setLang('fr');
  await page.getByRole('heading',{name:'Construire les proportions'}).waitFor();
  assert.equal(await page.getByLabel('Dexaméthasone (%)',{exact:true}).inputValue(),'22.9');
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
  await page.reload();
  await page.getByRole('heading',{name:'Construire les proportions'}).waitFor();
  assert.equal(await page.getByLabel('Dexaméthasone (%)',{exact:true}).inputValue(),'22.9');
  await page.getByLabel('Niveau de confiance',{exact:true}).selectOption('99');
  await setLang('en');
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
  await page.locator('#diagnostics').getByText('Global test: χ²(3) = 7.074 · p = 0.070',{exact:true}).waitFor();
  await page.getByRole('radio',{name:'Insufficient evidence against the null for this alternative; continue diagnostics.'}).check();
  await page.getByRole('button',{name:'Check diagnostics'}).click();
  await page.locator('#diagnostics').getByRole('status').filter({hasText:'Correct'}).waitFor();
  await setLang('fr');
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
  await setLang('fr');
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
  await setLang('fr');
  await page.getByRole('heading',{name:'Dimensionner un essai clinique'}).waitFor();
  assert.equal(await page.getByLabel('Réduction cible',{exact:true}).inputValue(),'5');
  await page.reload();
  await page.getByRole('heading',{name:'Dimensionner un essai clinique'}).waitFor();
  assert.equal(await page.getByLabel('Réduction cible',{exact:true}).inputValue(),'5');
  await overflow();
  await open('chapitres/');await page.getByRole('heading',{name:'Learn biostatistics',exact:true}).waitFor();
  assert.equal(await page.locator('#catalogue-fr a[lang="en"]').count(),translations.length);assert.equal(await page.locator('#catalogue-fr a[lang="fr"]').count(),originalSlugs.length-translations.length);
  assert.equal(await page.locator('#catalogue-fr a[href*="/chapitres/"]').count()>0,true);
  await open('exercices/');assert.equal(await page.locator('#banque-fr').count(),1);
  await open('');assert.deepEqual(await page.locator('main [data-mirror]').evaluateAll(es=>es.map(e=>e.dataset.mirror)),['hero','game-feature','beginner','objectives','teaching-resources','learning-map','featured-chapters']);
  assert.equal(await page.locator('.mirror-track').count(),9);
  const links=await page.locator('.mirror-track').evaluateAll(es=>es.map(e=>e.href));
  for(const url of links){const response=await page.goto(url);assert.ok(response?.ok()||new URL(page.url()).hash===new URL(url).hash,url);await page.waitForFunction(()=>document.documentElement.lang==='en');const id=new URL(url).hash.slice(1);assert.equal(await page.locator('#'+id).count(),1);}
  for(const topic of topics){await open('chapitres/methode/'+topic.id+'/');await page.getByRole('heading',{name:topic.en[0],exact:true}).waitFor();assert.equal(await page.locator('main').getAttribute('lang'),'en');}
  await open('');if(await toggle.isVisible())await toggle.click();await page.locator('[data-mirror-group="learn"] summary').click();await page.locator('main').evaluate(e=>e.click());assert.equal(await page.locator('[data-mirror-group="learn"]').getAttribute('open'),null);
  if(await toggle.isVisible())assert.equal(await toggle.getAttribute('aria-expanded'),'false');
  for(const locale of ['fr','en'])for(const mode of ['light','dark','system']){
    await open('',locale);
    await setTheme(mode);
    await page.waitForFunction(m=>document.documentElement.dataset.theme===m,mode);
    for(const route of ['','game/','game/survival/','game/cox/','game/roc/','game/power/','learn/','practice/','tools/','tools/contingency/','tools/paired-binary/','tools/means/','explore/','laboratoires/','outils/','actualites/','parcours/debutant/','chapitres/','exercices/','references/','chapitres/methode/tests/']){
      await open(route,locale);await overflow();
      assert.equal(await page.locator('main').getAttribute('lang'),locale);
      assert.equal(await page.locator('.translation-note').count(),0);
      if(route.startsWith('game/')){assert.equal(await page.locator('#interpret-results').count(),1);assert.ok(await page.locator('#interpret-results').isVisible());}
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),mode);
      await page.evaluate(async()=>{for(const family of ['Source Serif 4 Variable','Inter Variable','JetBrains Mono Variable']){const faces=await document.fonts.load('16px "'+family+'"');if(!faces.length)throw Error('Missing local font '+family);}await document.fonts.ready;});
      const style=await page.evaluate(()=>({bg:getComputedStyle(document.body).backgroundColor,ink:getComputedStyle(document.body).color,body:getComputedStyle(document.body).fontFamily,heading:getComputedStyle(document.querySelector('h1')).fontFamily,accent:getComputedStyle(document.documentElement).getPropertyValue('--accent-pk').trim(),radius:getComputedStyle(document.documentElement).getPropertyValue('--radius').trim(),header:getComputedStyle(document.querySelector('header')).position,fonts:['Source Serif 4 Variable','Inter Variable','JetBrains Mono Variable'].map(x=>document.fonts.check('16px "'+x+'"'))}));
      const dark=mode==='dark'||(mode==='system'&&await page.evaluate(()=>matchMedia('(prefers-color-scheme: dark)').matches));
      assert.equal(style.bg,dark?'rgb(20, 22, 26)':'rgb(251, 250, 248)');
      assert.equal(style.ink,dark?'rgb(232, 230, 225)':'rgb(20, 23, 26)');
      assert.equal(style.accent,dark?'#e8845c':'#a4441f');assert.equal(style.radius,'5px');assert.equal(style.header,'sticky');
      assert.ok(style.heading.includes('Source Serif 4 Variable')&&style.body.includes('Inter Variable')&&style.fonts.every(Boolean));
      // Check the actual CTA, not just its theme token. A transition from the SSR
      // light background can produce an unreadable intermediate colour on hydration.
      await page.mouse.move(0,899);
      const primary=await page.locator('main a.btn-primary:visible,main a.mirror-primary:visible').evaluateAll(es=>es.map(e=>{const s=getComputedStyle(e);return {background:s.backgroundColor,color:s.color,transition:s.transitionProperty};}));
      for(const b of primary){assert.equal(b.background,dark?'rgb(232, 230, 225)':'rgb(20, 23, 26)');assert.equal(b.color,dark?'rgb(20, 22, 26)':'rgb(251, 250, 248)');assert.equal(b.transition,'none');}
      if(width===320)assert.ok(await page.locator('header.mirror-header').evaluate(e=>e.getBoundingClientRect().height<=65),'compact 320px header');
      await revealPreferences(page);
      for(const control of await page.locator('header .mirror-language button,header .mirror-theme,header .mirror-burger:visible').all())assert.ok(await control.evaluate(e=>e.getBoundingClientRect().width>=44&&e.getBoundingClientRect().height>=44));
      await hidePreferences(page);
      if(mode!=='system'&&['','game/','game/survival/','game/cox/','game/roc/','game/power/','learn/','tools/','tools/contingency/','tools/paired-binary/','tools/means/','explore/','laboratoires/','outils/','actualites/','parcours/debutant/','chapitres/','exercices/','references/','chapitres/methode/tests/'].includes(route)){fs.mkdirSync('visual-evidence',{recursive:true});await page.screenshot({path:'visual-evidence/'+width+'-'+locale+'-'+mode+'-'+(route.replaceAll('/','')||'home')+'.png',fullPage:false});}
    }
    await page.reload();
    await page.waitForFunction(m=>document.documentElement.dataset.theme===m,mode);
  }
  // Independent interpretation links with fresh state, not completion-gated.
  for(const locale of ['en','fr'])for(const mode of ['light','dark']){
    const independent=await browser.newContext({viewport:{width,height:900}});
    const direct=await independent.newPage();
    await direct.goto(origin+'game/?lang='+locale);
    await direct.waitForFunction(l=>document.documentElement.lang===l,locale);
    await changeTheme(direct,mode);
    const links=await direct.locator('.journey-choice a:not(.btn)').evaluateAll(as=>as.map(a=>a.href));assert.equal(links.length,5);
    for(const url of links){
      const before=new URL(direct.url()),target=new URL(url);
      const sameDocument=before.pathname===target.pathname&&before.search===target.search;
      const response=await direct.goto(url);assert.ok(response?response.ok():sameDocument,url);
      await direct.waitForFunction(l=>document.documentElement.lang===l,locale);
      await direct.waitForFunction(m=>document.documentElement.dataset.theme===m,mode);
      assert.equal(new URL(direct.url()).hash,'#interpret-results');assert.ok(await direct.locator('#interpret-results').isVisible());
      assert.equal(await direct.locator('main').getAttribute('lang'),locale);
      assert.equal(await direct.locator('.translation-note').count(),0);
      assert.ok(await direct.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+url);
    }
    await independent.close();
  }
  await open('tools/');assert.equal(await page.locator('#external-resources a[href="https://www.anastats.fr/telechargements/"]').count(),1);assert.equal(await page.locator('#external-resources a[href="https://biostatgv.sentiweb.fr/?module=tests"]').count(),1);
  await open('tools/contingency/');
  await page.getByRole('heading',{name:'Compare two proportions',exact:true}).waitFor();
  assert.equal(await page.getByTestId('pearson-p').textContent(),'0.015434');
  assert.equal(await page.getByTestId('fisher-p').textContent(),'0.016309');
  await page.getByRole('button',{name:'Small sample (fictional)'}).click();
  await page.getByTestId('assumption-note').filter({hasText:'below 5'}).waitFor();
  await page.getByRole('button',{name:'Zero cell (fictional)'}).click();
  await page.getByText('At least one cell is zero:',{exact:false}).waitFor();
  await page.getByLabel('Group 1: event',{exact:true}).fill('');
  assert.equal(await page.locator('#interpret-results').count(),0);
  await page.getByRole('button',{name:'RECOVERY (published)'}).click();
  await setLang('fr');
  await page.getByRole('heading',{name:'Comparer deux proportions',exact:true}).waitFor();
  assert.equal(await page.getByTestId('pearson-p').textContent(),'0,015434');
  assert.equal(await page.getByLabel('Groupe 1 : événement',{exact:true}).inputValue(),'482');
  await overflow();
  await open('tools/paired-binary/');
  await page.getByRole('heading',{name:'Compare paired proportions',exact:true}).waitFor();
  assert.equal(await page.getByTestId('exact-p').textContent(),'0.016674');
  assert.equal(await page.getByTestId('discordant-count').textContent(),'35');
  assert.equal(await page.getByTestId('paired-difference').textContent(),'15 percentage points');
  await page.getByRole('button',{name:'Few discordances'}).click();
  assert.equal(await page.getByTestId('exact-p').textContent(),'0.125');
  await page.getByTestId('discordant-note').filter({hasText:'Few discordant pairs'}).waitFor();
  await page.getByRole('button',{name:'No change'}).click();
  assert.equal(await page.getByTestId('exact-p').textContent(),'1');
  assert.equal(await page.getByTestId('asymptotic-p').textContent(),'—');
  await page.getByLabel('Before negative, after negative',{exact:true}).fill('');
  assert.equal(await page.locator('#interpret-results').count(),0);
  await page.getByRole('button',{name:'Initial example'}).click();
  await setLang('fr');
  await page.getByRole('heading',{name:'Comparer deux proportions appariées',exact:true}).waitFor();
  assert.equal(await page.getByTestId('exact-p').textContent(),'0,016674');
  assert.equal(await page.getByLabel('Avant négatif, après positif',{exact:true}).inputValue(),'25');
  await overflow();
  await open('tools/means/');
  await page.getByRole('heading',{name:'Compare two means',exact:true}).waitFor();
  assert.equal(await page.getByTestId('p-welch').textContent(),'0.019536');
  assert.equal(await page.getByTestId('delta-welch').textContent(),'3');
  await page.getByRole('button',{name:'Different variances'}).click();
  assert.equal(await page.getByTestId('p-welch').textContent(),'0.890313');
  assert.equal(await page.getByTestId('p-student').textContent(),'0.853343');
  await page.getByRole('button',{name:'Before / after',exact:true}).click();
  assert.equal(await page.getByTestId('p-paired').textContent(),'0.017225');
  await page.getByRole('textbox',{name:'After',exact:true}).fill('1\n2');
  await page.getByRole('status').filter({hasText:'equal list lengths'}).waitFor();
  assert.equal(await page.locator('#interpret-results').count(),0);
  await page.getByRole('button',{name:'Constant data'}).click();
  assert.equal(await page.getByTestId('p-welch').textContent(),'—');
  await page.getByRole('button',{name:'Before / after',exact:true}).click();
  await setLang('fr');
  await page.getByRole('heading',{name:'Comparer deux moyennes',exact:true}).waitFor();
  assert.equal(await page.getByTestId('p-paired').textContent(),'0,017225');
  assert.equal(await page.getByRole('textbox',{name:'Après',exact:true}).inputValue(),'21\n23\n19\n25\n25\n19');
  await overflow();
  await open('chapitres/a-1-ecart-reduit/');
  await page.getByRole('heading',{name:'Sampling variability of a proportion: the z-score',exact:true}).waitFor();
  assert.equal(await page.locator('main').getAttribute('lang'),'en');
  assert.equal(await page.locator('.step[data-index]').count(),6);
  assert.equal(await page.locator('.translation-note').count(),0);
  await page.getByRole('button',{name:'Hints',exact:true}).click();
  await page.getByRole('textbox',{name:'Numeric answer'}).fill('0.04');
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByText('Answer: 0.04',{exact:true}).waitFor();
  await setLang('fr');
  await page.getByRole('heading',{name:"Fluctuations d'échantillonnage d'un pourcentage : l'écart-réduit",exact:true}).waitFor();
  assert.equal(await page.getByRole('textbox',{name:'Réponse numérique'}).inputValue(),'0.04');
  await open('chapitres/a-2-principe-des-tests/');
  await page.getByRole('heading',{name:'Comparing a proportion with a theoretical value: principles of hypothesis testing',exact:true}).waitFor();
  assert.equal(await page.locator('.step[data-index]').count(),6);
  await page.getByText('one-sided',{exact:false}).first().waitFor();
  for(const chapter of translations){
    await open('chapitres/'+chapter.slug+'/');
    await page.getByRole('heading',{name:chapter.title,exact:true}).waitFor();
    assert.equal(await page.locator('main').getAttribute('lang'),'en');
    assert.equal(await page.locator('.step[data-index]').count(),chapter.steps.length);
    assert.equal(await page.locator('.translation-note').count(),0);
    await overflow();
  }
  await open('chapitres/b-1-loi-normale-moyenne/');
  await page.getByRole('img',{name:'Normal distribution curve',exact:true}).waitFor();
  await setLang('fr');
  await page.getByRole('img',{name:'Courbe de la loi normale',exact:true}).waitFor();
  await setLang('en');
  await open('chapitres/b-7-analyse-variance/');
  const anova=page.getByRole('img',{name:'Three-group scatter plot, analysis of variance',exact:true});
  await anova.waitFor();
  const originalPoints=await anova.locator('circle').evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('cx'),n.getAttribute('cy')]));
  await page.getByRole('button',{name:'Resample ↻',exact:true}).click();
  await page.waitForFunction(old=>JSON.stringify([...document.querySelectorAll('svg[aria-label="Three-group scatter plot, analysis of variance"] circle')].map(n=>[n.getAttribute('cx'),n.getAttribute('cy')]))!==JSON.stringify(old),originalPoints);
  const currentPoints=await anova.locator('circle').evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('cx'),n.getAttribute('cy')]));
  await setLang('fr');
  const frenchAnova=page.getByRole('img',{name:'Nuage de trois groupes, analyse de la variance',exact:true});
  await frenchAnova.waitFor();
  assert.deepEqual(await frenchAnova.locator('circle').evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('cx'),n.getAttribute('cy')])),currentPoints);
  await setLang('en');
  const untranslated=originalSlugs.find(slug=>!translations.some(c=>c.slug===slug));
  if(untranslated){
    await open('chapitres/'+untranslated+'/');
    assert.equal(await page.locator('main').getAttribute('lang'),'fr');
    assert.equal(await page.locator('.translation-note').count(),1);
  }
  // Explicit system dark/light, not only the runner's default.
  await open('', 'en');await setTheme('system');
  for(const scheme of ['dark','light']){
    await page.emulateMedia({colorScheme:scheme});
    assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),scheme==='dark'?'rgb(20, 22, 26)':'rgb(251, 250, 248)');
  }
  assert.deepEqual(errors,[],'browser page errors');
  await context.close();
  console.log('Browser smoke passed at',width);
 }
}finally{await browser.close();}
