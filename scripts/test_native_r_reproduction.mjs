import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {pairedBinary} from '../src/lib/tools/paired-binary.js';
import {compareMeans} from '../src/lib/tools/means.js';
import {pairedRCode, meansRCode} from '../src/lib/tools/reproduction.js';

// Execute the exact user-facing R code; instrument print without replacing computations.
const prelude = [
 'options(digits=17)',
 'emit <- function(key, value) {',
 '  cat("RESULT", key, ifelse(is.na(value), "NA", sprintf("%.17g", value)), sep=intToUtf8(9))',
 '  cat(intToUtf8(10))',
 '}',
 'print <- function(x, ...) {',
 '  if (inherits(x, "htest")) {',
 '    if (grepl("t-test", x$method, fixed=TRUE)) {',
 '      method <- if (grepl("Welch", x$method)) "welch" else if (grepl("Paired", x$method)) "paired" else "student"',
 '      emit(paste0(method, ".t"), unname(x$statistic))',
 '      emit(paste0(method, ".df"), unname(x$parameter))',
 '      emit(paste0(method, ".p"), x$p.value)',
 '      emit(paste0(method, ".lo"), x$conf.int[1])',
 '      emit(paste0(method, ".hi"), x$conf.int[2])',
 '    } else if (grepl("McNemar", x$method, fixed=TRUE)) {',
 '      emit("chi2", unname(x$statistic))',
 '      emit("asymptotic_p", x$p.value)',
 '    } else if (grepl("binomial", x$method, ignore.case=TRUE)) {',
 '      emit("exact_p", x$p.value)',
 '    } else stop(paste("Unexpected test:", x$method))',
 '  } else {',
 '    stopifnot(is.numeric(x), !is.null(names(x)))',
 '    for (i in seq_along(x)) emit(names(x)[i], x[i])',
 '  }',
 '  invisible(x)',
 '}'
].join('\n')+'\n';
const pairedCases=[[40,25,10,25],[40,4,0,56],[8,1,1,10],[50,0,0,50],[100,12,25,200],[0,1,0,0],[0,100000,0,0]];
const meanCases=[
 [[10,12,11,13,14,9],[13,16,15,12,17,14],false],
 [[9,10,11,10,9,11,10,10],[3,7,10,13,19],false],
 [[20,21,19,23,22,18],[21,23,19,25,25,19],true],
 [[21,23,19,25,25,19],[20,21,19,23,22,18],true],
 [[3,3,3],[5,5,5],false],
 [[1,2,3],[2,3,4],true],
 [[3,3,3,3],[2,4,8],false],
 [[1,2],[4,9],false]
];
export function buildCases(){
 const cases=[];
 for(const cells of pairedCases){
  const r=pairedBinary(cells);
  const expected={before:r.before,after:r.after,difference:r.difference,exact_p:r.exactP,log_exact_p:r.logExactP,chi2:r.chi2,corrected_chi2:r.corrected};
  if(r.m>0)Object.assign(expected,{asymptotic_p:r.asymptoticP,corrected_p:r.correctedP});
  if(r.ci)Object.assign(expected,{lower_95:r.ci[0],upper_95:r.ci[1]});
  cases.push({id:'paired-'+cells.join('-'),code:pairedRCode(cells),expected,undefinedCount:0});
 }
 for(const [i,[a,b,paired]] of meanCases.entries()){
  const result=compareMeans(a,b,paired),expected={};
  let undefinedCount=0;
  for(const r of result.tests){
   if(r.p===null){undefinedCount++;continue;}
   for(const [key,val] of Object.entries({t:r.t,df:r.df,p:r.p,lo:r.ci[0],hi:r.ci[1]}))expected[r.name+'.'+key]=val;
  }
  cases.push({id:'means-'+i,code:meansRCode(a,b,result),expected,undefinedCount});
 }
 return cases;
}
export function parseOutput(stdout){
 const values={};
 for(const line of stdout.split(/\r?\n/)){
  if(!line.startsWith('RESULT\t'))continue;
  const [tag,key,raw]=line.split('\t');
  assert.ok(key && raw!==undefined && !Object.hasOwn(values,key), 'invalid or duplicate output: '+line);
  values[key]=raw==='NA'?null:Number(raw);
  assert.ok(values[key]===null || Number.isFinite(values[key]), 'nonfinite output: '+line);
 }
 return values;
}
export function compareOutput(values,expected,id){
 assert.deepEqual(Object.keys(values).sort(),Object.keys(expected).sort(),id+': returned fields');
 for(const [key,want] of Object.entries(expected)){
  const got=values[key];
  if(want===null){assert.equal(got,null,id+': '+key);continue;}
  assert.ok(Number.isFinite(got),id+': '+key);
  const tol=key==='asymptotic_p'||key==='corrected_p'?2e-7:key==='log_exact_p'?1e-7*Math.max(1,Math.abs(want)):key.endsWith('.p')||key==='exact_p'?1e-10+1e-7*Math.abs(want):5e-8*Math.max(1,Math.abs(want));
  assert.ok(Math.abs(got-want)<=tol,JSON.stringify({id,key,got,want,tol}));
 }
}
const cases=buildCases();
if(process.argv.includes('--plan')){
 console.log(JSON.stringify(cases.map(({id,expected,undefinedCount})=>({id,fields:Object.keys(expected),undefinedCount})),null,2));
}else{
 for(const c of cases){
  const out=spawnSync('Rscript',['--vanilla','-'],{input:prelude+c.code,encoding:'utf8',timeout:30000});
  if(out.error)throw out.error;
  assert.equal(out.status,0,c.id+': '+out.stderr);
  compareOutput(parseOutput(out.stdout),c.expected,c.id);
  const omitted=(out.stderr.match(/test and CI undefined/g)||[]).length;
  assert.equal(omitted,c.undefinedCount,c.id+': omitted undefined tests');
  console.log('PASS '+c.id+' '+Object.keys(c.expected).length+' numerical fields; '+omitted+' undefined tests');
 }
 console.log('Native R generated-code concordance: '+cases.length+' cases passed. Browser CSV export concordance is a separate gate.');
}
