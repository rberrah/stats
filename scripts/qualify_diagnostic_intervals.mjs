// Standalone Playwright evidence helper; invoke with a fresh page and practice URL.
export async function qualifyDiagnosticIntervals(page, url, lang, width, output) {
  await page.setViewportSize({width,height:900});
  await page.goto(url);
  await page.locator('[data-mirror-ready=true]').waitFor();
  await page.waitForFunction(locale=>document.documentElement.lang===locale,lang);
  const transfer=page.locator('input[name="diagnostic-transfer"][value="lower"]');
  await transfer.check();
  const details=page.getByTestId('diagnostic-uncertainty');
  await details.locator('summary').click();
  const figure=page.getByTestId('diagnostic-interval-figure');
  await figure.waitFor({state:'visible'});
  const figureText=await figure.innerText();
  if(figureText.includes('IC/CI') || !(lang==='fr'?/\(IC\s+27,77/.test(figureText):/\(CI\s+27\.77/.test(figureText)))throw Error('Confidence interval label not localized: '+lang);
  if (!/32[.,]27/.test(figureText)||!/4[.,]15/.test(figureText)) throw Error('Missing reference PPV');
  await figure.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await page.screenshot({path:output+'/interval-viewport-'+lang+'-'+width+'.png',animations:'disabled'});
  await figure.screenshot({path:output+'/interval-'+lang+'-'+width+'.png',animations:'disabled',style:'[data-testid="site-header"], .mirror-header {visibility:hidden!important}'});
  const radios=details.locator('input[type="radio"]');
  const feedback=page.getByTestId('diagnostic-uncertainty-feedback');
  for(const [index,pattern] of [[0,/sensibilit|sensitivity/i],[2,/échantillonnage|sampling error/i],[1,/validation externe|external validation/i]]) {
    await radios.nth(index).check();
    await feedback.waitFor({state:'visible'});
    if(!pattern.test(await feedback.innerText())) throw Error('Incorrect choice feedback '+index);
    await feedback.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    const visible=await feedback.evaluate(el=>{const r=el.getBoundingClientRect(), hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.top>=0&&r.bottom<=innerHeight+1&&!!hit&&el.contains(hit);});
    if(!visible) throw Error('Feedback not visible in viewport '+index);
    await page.screenshot({path:output+'/feedback-viewport-'+lang+'-'+width+'-'+index+'.png',animations:'disabled'});
  }
  await page.waitForFunction(()=>localStorage.getItem('stats-wisconsin-uncertainty-v1')===JSON.stringify('conditional'));
  await page.reload();
  await page.locator('[data-mirror-ready=true]').waitFor();
  await details.waitFor({state:'visible'});
  if(await details.getAttribute('open')===null)await details.locator('summary').click();
  if(!await radios.nth(1).isChecked()) throw Error('Choice not restored');
  await page.getByTestId('diagnostic-population-reset').click();
  await page.waitForFunction(()=>localStorage.getItem('stats-wisconsin-uncertainty-v1')===JSON.stringify(''));
  if(await details.count()) throw Error('Reset did not hide result');
}
