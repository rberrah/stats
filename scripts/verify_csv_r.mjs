import assert from 'node:assert/strict';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
import {chromium} from 'playwright';

const fixtures=[
 {id:'published-recovery',cells:[482,1622,1110,3211]},
 {id:'asymmetric-small',cells:[2,17,7,9]},
 {id:'zero-cell',cells:[0,20,5,15]},
 {id:'extreme-underflow',cells:[5000,0,0,5000]}
];
const labels={en:['Group 1: event','Group 1: no event','Group 2: event','Group 2: no event'],fr:['Groupe 1 : événement','Groupe 1 : sans événement','Groupe 2 : événement','Groupe 2 : sans événement']};
export function parseCSV(raw){
 const lines=raw.trimEnd().split(/\r?\n/);
 assert.equal(lines.shift(),'item,estimate,lower_95,upper_95');
 const out={};
 const value=s=>{if(s==='')return null;const n=Number(s);assert.ok(Number.isFinite(n),'Nonfinite CSV value '+s);return n};
 for(const line of lines){
  const [key,...v]=line.split(',');
  assert.equal(v.length,3,line);assert.ok(key&&!Object.hasOwn(out,key),line);
  out[key]=v.map(value);
 }
 return out;
}
export function parseR(raw){
 const out={};
 for(const line of raw.split(/\r?\n/)){
  if(!line.startsWith('RESULT\t'))continue;
  const [tag,key,v]=line.split('\t');
  assert.ok(key&&v!==undefined&&!Object.hasOwn(out,key),line);
  out[key]=v==='NA'?null:Number(v);
  assert.ok(out[key]===null||Number.isFinite(out[key]),line);
 }
 return out;
}
export function compare(csv,r,method,id){
 const pkey='p_'+method,base=['group1_event','group1_nonevent','group2_event','group2_nonevent',pkey,'risk1','risk2','RD','RR','OR'];
 const wantKeys=[...base,...(method==='fisher'?['log_p_fisher']:[])];
 const under=csv[pkey]?.[0]===null;
 if(under)wantKeys.push(pkey+'_underflow',pkey+'_upper_bound');
 assert.deepEqual(Object.keys(csv).sort(),wantKeys.sort(),id+': fields');
 let compared=0;
 const close=(a,b,key,tol=5e-8)=>{
  if(a===null||b===null){assert.equal(a,b,id+': '+key);compared++;return}
  assert.ok(Number.isFinite(a)&&Number.isFinite(b),id+': '+key);
  assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),JSON.stringify({id,key,csv:a,r:b,tol}));
  compared++;
 };
 for(const key of base.filter(k=>k!==pkey)){
  assert.ok(Object.hasOwn(r,key),id+': missing R '+key);
  close(csv[key][0],r[key],key);
  close(csv[key][1],r[key+'.lo']??null,key+'.lo');
  close(csv[key][2],r[key+'.hi']??null,key+'.hi');
 }
 assert.ok(Number.isFinite(r.p),id+': R p');
 if(under){
  assert.deepEqual(csv[pkey],[null,null,null]);assert.deepEqual(csv[pkey+'_underflow'],[1,null,null]);assert.deepEqual(csv[pkey+'_upper_bound'],[1e-300,null,null]);
  assert.ok(r.p<1e-300,id+': underflow contradicts native R');
 }else{
  const p=csv[pkey][0];
  assert.ok(p>=0&&p<=1,id+': p range');
  const tolerance=method==='pearson'?2e-7:1e-10+1e-7*Math.abs(r.p);
  assert.ok(Math.abs(p-r.p)<=tolerance,JSON.stringify({id,p,rp:r.p,tolerance}));
  if(p>0&&r.p>0&&p<1e-8)assert.ok(Math.abs(Math.log(p)-Math.log(r.p))<1e-4,id+': small probability relative accuracy');
  assert.deepEqual(csv[pkey].slice(1),[null,null]);
 }
 compared++;
 if(method==='fisher'){
  close(csv.log_p_fisher[0],r.log_p_fisher,'log_p_fisher',1e-8);
  assert.deepEqual(csv.log_p_fisher.slice(1),[null,null]);
 }
 return compared;
}

async function main(){
 const out=resolve('csv-r-evidence');mkdirSync(out,{recursive:true});
 const browser=await chromium.launch();
 const evidence=[];
 try{
  for(const [lang,width] of [['fr',320],['en',390],['en',1440]]){
   const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
   const response=await page.goto('http://127.0.0.1:4173/stats/tools/contingency/?lang='+lang);
   assert.ok(response?.ok());await page.waitForFunction(l=>document.documentElement.lang===l,lang);await page.locator('[data-mirror-ready=true]').waitFor();
   for(const fixture of fixtures){
    for(let i=0;i<4;i++)await page.getByLabel(labels[lang][i],{exact:true}).fill(String(fixture.cells[i]));
    await page.getByTestId('binary-design').selectOption('independent');
    for(const method of ['pearson','fisher']){
     const id=[lang,width,fixture.id,method].join('-');
     await page.getByTestId('report-method').selectOption(method);
     const download=async(label,name)=>{
      const [d]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:label,exact:true}).click()]);
      assert.equal(d.suggestedFilename(),name);const path=resolve(out,id+'-'+name);await d.saveAs(path);return path;
     };
     const rfile=await download(lang==='fr'?'Télécharger le code R':'Download R code','stats-2x2.R');
     const cfile=await download(lang==='fr'?'Exporter les résultats CSV':'Export CSV results','stats-2x2.csv');
     const raw=readFileSync(cfile,'utf8'),csv=parseCSV(raw);
     assert.deepEqual(['group1_event','group1_nonevent','group2_event','group2_nonevent'].map(k=>csv[k][0]),fixture.cells,id+': input orientation');
     const run=spawnSync('Rscript',['--vanilla','scripts/check_downloaded_contingency.R',rfile],{encoding:'utf8',timeout:30000});
     if(run.error)throw run.error;
     writeFileSync(resolve(out,id+'-native-R.txt'),run.stdout+'\n'+run.stderr);
     assert.equal(run.status,0,id+': '+run.stderr);
     const fields=compare(csv,parseR(run.stdout),method,id);
     evidence.push({id,fields,underflow:csv['p_'+method][0]===null});
     console.log('PASS '+id+' '+fields+' result fields');
    }
   }
   assert.deepEqual(errors,[]);
   await context.close();
  }
 }finally{await browser.close();writeFileSync(resolve(out,'results.json'),JSON.stringify(evidence,null,2))}
 assert.equal(evidence.length,24);
 console.log('24 actual browser CSV/R download comparisons passed.');
}
if(process.argv[1]?.endsWith('verify_csv_r.mjs'))await main();
