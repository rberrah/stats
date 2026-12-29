// Standalone Playwright evidence helper; invoke with a fresh page and practice URL.
export async function qualifyDiagnosticIntervals(page, url, lang, width, output) {
  await page.setViewportSize({width,height:900});
  await page.goto(url);
  const transfer=page.locator('input[name="diagnostic-transfer"][value="lower"]');
  await transfer.check();
  const details=page.getByTestId('diagnostic-uncertainty');
  await details.locator('summary').click();
  const figure=page.getByTestId('diagnostic-interval-figure');
  await figure.waitFor({state:'visible'});
  const figureText=await figure.innerText();
  if (!/32[.,]27/.test(figureText)||!/4[.,]15/.test(figureText)) throw Error('Missing reference PPV');
  await figure.screenshot({path:output+'/interval-'+lang+'-'+width+'.png'});
  const radios=details.locator('input[type="radio"]');
  const feedback=page.getByTestId('diagnostic-uncertainty-feedback');
  for(const [index,pattern] of [[0,/sensibilit|sensitivity/i],[2,/échantillonnage|sampling error/i],[1,/validation externe|external validation/i]]) {
    await radios.nth(index).check();
    await feedback.waitFor({state:'visible'});
    if(!pattern.test(await feedback.innerText())) throw Error('Incorrect choice feedback '+index);
    await feedback.screenshot({path:output+'/feedback-'+lang+'-'+width+'-'+index+'.png'});
  }
  await page.waitForFunction(()=>localStorage.getItem('stats-wisconsin-uncertainty-v1')===JSON.stringify('conditional'));
  await page.reload();
  await details.locator('summary').click();
  if(!await radios.nth(1).isChecked()) throw Error('Choice not restored');
  await page.getByTestId('diagnostic-population-reset').click();
  await page.waitForFunction(()=>localStorage.getItem('stats-wisconsin-uncertainty-v1')===JSON.stringify(''));
  if(await details.count()) throw Error('Reset did not hide result');
}
