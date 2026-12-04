// Educational base-R scripts matching existing calculator conventions.
/** @param {number[]} cells */
export function pairedRCode(cells){
 return [
 '# Rows: before negative/positive; columns: after negative/positive.',
 'tab <- matrix(c('+cells.join(', ')+'), nrow=2, byrow=TRUE)',
 'b <- tab[1,2]; c <- tab[2,1]; N <- sum(tab); m <- b+c',
 'before <- sum(tab[2,])/N; after <- sum(tab[,2])/N',
 'delta <- (b-c)/N',
 'print(c(before=before, after=after, difference=delta))',
 'if (m > 0) {',
 '  print(mcnemar.test(tab, correct=FALSE))',
 '  print(binom.test(min(b,c), m, p=0.5, alternative="two.sided"))',
 '  # Same correction as the displayed statsmodels convention (also when b=c).',
 '  corrected <- (abs(b-c)-1)^2/m',
 '  print(c(corrected_chi2=corrected, corrected_p=pchisq(corrected, 1, lower.tail=FALSE)))',
 '  print(c(log_exact_p=min(0, log(2)+pbinom(min(b,c), m, 0.5, log.p=TRUE))))',
 '} else {',
 '  print(c(exact_p=1, log_exact_p=0, chi2=NA_real_, corrected_chi2=NA_real_))',
 '}',
 'if (b > 0 && c > 0) {',
 '  se <- sqrt(max(0, m/N-delta^2)/N)',
 '  print(c(lower_95=delta-qnorm(.975)*se, upper_95=delta+qnorm(.975)*se))',
 '} else {',
 '  message("Paired Wald interval suppressed when either discordant count is zero.")',
 '}',
 '# Proportions and differences are fractions; multiply by 100 for percentage points.',
 '# A zero printed p-value may represent numerical underflow, not exact probability zero.'
 ].join('\n')+'\n';
}
/**
 * @param {number[]} a
 * @param {number[]} b
 * @param {{tests: {name: "welch"|"student"|"paired", p: number|null}[]}} result
 */
export function meansRCode(a,b,result){
 const args={welch:'var.equal=FALSE',student:'var.equal=TRUE',paired:'paired=TRUE'};
 return [
 '# Contrast: second sample minus first; two-sided tests; 95% confidence intervals.',
 'a <- c('+a.join(', ')+')',
 'b <- c('+b.join(', ')+')',
 ...result.tests.flatMap(row=>[
 '# '+row.name,
 row.p===null?'message("'+row.name+': test and CI undefined in this calculator (zero or noncomputable standard error).")':
 'tryCatch(print(t.test(b, a, '+args[row.name]+', alternative="two.sided", conf.level=0.95)), error=function(e) message(conditionMessage(e)))'
 ]),
 '# R may reject numerically near-constant samples using its own tolerance.',
 '# No imputation, equivalence claim or causal interpretation.'
 ].join('\n')+'\n';
}
