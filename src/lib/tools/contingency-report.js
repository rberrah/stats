// Deliberately limited to validated independent binary tables; no individual data.
/** @param {number[]} cells
 * @param {string} method
 * @param {boolean} zero */
export function rCode(cells,method,zero){
  if(!Array.isArray(cells)||cells.length!==4||!cells.every(Number.isSafeInteger)||cells.some(v=>v<0)||!['pearson','fisher'].includes(method))throw Error('invalid export');
  const [a,b,c,d]=cells;
  if(!a&&!b||!c&&!d||!a&&!c||!b&&!d)throw Error('empty margin');
  if(zero!==cells.some(v=>v===0))throw Error('zero status');
  return ['# Educational crude independent binary analysis (no adjusted time-to-event model).',
    'm <- matrix(c('+cells.join(', ')+'), nrow=2, byrow=TRUE)',
    method==='pearson'?'chisq.test(m, correct=FALSE)':'fisher.test(m, alternative="two.sided")',
    'a <- m[1,1]; b <- m[1,2]; c <- m[2,1]; d <- m[2,2]',
    'n1 <- a+b; n2 <- c+d; p1 <- a/n1; p2 <- c/n2',
    'rd <- p1-p2; rr <- if (p2>0) p1/p2 else NA_real_',
    'or <- if (b*c>0) a*d/(b*c) else NA_real_',
    'c(risk1=p1, risk2=p2, RD=rd, RR=rr, OR=or)',
    'if (all(m > 0)) {',
    '  z <- qnorm(.975)',
    '  seRD <- sqrt(p1*(1-p1)/n1+p2*(1-p2)/n2)',
    '  seRR <- sqrt(1/a-1/n1+1/c-1/n2)',
    '  seOR <- sqrt(1/a+1/b+1/c+1/d)',
    '  print(rbind(RD=rd+c(-1,1)*z*seRD, RR=exp(log(rr)+c(-1,1)*z*seRR), OR=exp(log(or)+c(-1,1)*z*seOR)))',
    '} else { message("Wald and log-Wald intervals suppressed for zero cells.") }',
    '# Fisher test conditional OR differs from the crude cross-product OR above.'
  ].join('\n')+'\n';
}
/** @param {number[]} cells
 * @param {ReturnType<typeof import('./contingency.js').contingency>} result
 * @param {string} method */
export function csvReport(cells,result,method){
  if(!['pearson','fisher'].includes(method))throw Error('method');
  const p=result[method==='pearson'?'pearsonP':'fisherP'];
  // A floating-point underflow is not a probability of exactly zero.
  const rows=[['item','estimate','lower_95','upper_95'],['group1_event',cells[0]],['group1_nonevent',cells[1]],['group2_event',cells[2]],['group2_nonevent',cells[3]],
    ['p_'+method,p===0?null:p],['risk1',result.risk1],['risk2',result.risk2],['RD',result.rd,...(result.rdCI||[])],['RR',result.rr,...(result.rrCI||[])],['OR',result.or,...(result.orCI||[])]];
  // Preserve the four-column CSV schema; append explicit machine-readable status rows.
  if(p===0)rows.push(['p_'+method+'_underflow',1],['p_'+method+'_upper_bound',1e-300]);
  if(method==='fisher')rows.push(['log_p_fisher',result.logFisher]);
  return rows.map(row=>Array.from({length:4},(_,i)=>row[i]??'').join(',')).join('\n')+'\n';
}
