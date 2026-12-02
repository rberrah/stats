# Scientific audit of the 45 chapters and three study Games — 2026-12-02

Reviewed source baseline: `0ab55725f3b42812b499bb63a0e7209bf5822e33` (PR #14). All 45 original French chapter bodies reviewed, including worked examples, definitions, assumptions, interpretation and attached source identifiers. Targeted English passages reviewed and revised where necessary; this is not an independent full English-language review. Source metadata and key primary articles checked selectively; no claim to have read every full cited book/article or performed an external peer review. Independent numerical checks are representative, not a proof of every widget or claim. No new chapters, games, datasets or tools.

## Chapter-by-chapter review

Status: A = acceptable on this conceptual review; C = correction implemented in audit candidate; R = remaining refinement / source verification (not a demonstrated blocking calculation error). A does not mean formal external scientific certification.

| ID | Topic | Status | Scientific finding / action |
|---|---|---|---|
| F1 | Variability | C | Sample SD and mean checked independently (2.00; 0.035355 and 0.118110). Opening says ten students but lists five illustrative values; corrected ten to five students in both FR occurrences. |
| F2 | Population/sample | A | Sampling frame, selection and independence distinguished; random sample does not guarantee representativeness. |
| F3 | Statistical decision | A | Null and alternatives, p-value and non-rejection separated; not posterior probability. |
| F4 | Alpha/beta | A | Power conditional on alternative; n=20/100 per arm powers 0.337939/0.940427 for d=0.5, two-sided alpha .05, independently verified using noncentral t. |
| A1 | Reduced deviation | C | State independent Bernoulli assumptions; normal coverage approximate; five expected counts heuristic; binomial exact for one proportion, not Fisher 2×2. |
| A2 | Tests | C | Reference p0 assumed fixed; hypothetical context, prespecification, nonrejection, binomial exact p=.025990 vs normal approximation, no causal claim. FR/EN decision p≤alpha harmonized. |
| A3 | Proportion CI | A | Wald vs Wilson and nominal coverage distinguished; sample size conditional on design. Added Brown/Cai/DasGupta (2001). |
| A4 | Two proportions | A | Pooled score statistic under null; unadjusted RECOVERY risks separate from adjusted published rate ratio. |
| A5 | Chi-square GOF | C | Expected-count heuristic, independence, fixed reference probabilities for k−1 df; estimated probabilities may change df. |
| A6 | Chi-square independence | A | Expected 30/170 for each group, chi-square=7.843137, p=.019810 independently verified; association not causation. |
| A7 | 2×2 table | C | Pearson/Yates/Fisher distinction mathematically coherent; clarified that McNemar itself can use a chi-square reference (not generic 'neither chi-square nor Fisher'). |
| A8 | Fisher exact | A | Correct fixed-margin hypergeometric test; two-sided convention, p=.242424 independently verified for [[5,1],[2,4]]. |
| B1 | Distribution of means | C | SD and SE are measures of spread, not hard bounds; normality/CLT conditions retained. |
| B2 | Mean/variance estimation | C | n−1 unbiased variance under iid, s not unbiased; clarified why n denominator remains appropriate for descriptive variance or normal MLE, df heuristic. |
| B3 | Precision of mean | A | t CI with unknown variance, nominal coverage and assumptions; no clinical effect inference from non-significance. |
| B4 | Student/Welch | C | Distinct assumptions and Satterthwaite df, previous independent SciPy verification; corrected formula escaping and added explicit Welch–Satterthwaite df in FR/EN. |
| B5 | Paired series | A | Pair-level differences, independence of pairs, paired t and hypothetical correlation separated; no causal claim. |
| B6 | F variance test | A | F=3, critical 2.963282, two-sided p=.047551 verified; degrees of freedom follow numerator/denominator and non-normality discussed. |
| B7 | ANOVA | A | F=7.5, df 2/12, p=.007707 verified. Independent-test multiplicity example explicitly conditional. |
| B8 | Experimental designs | C | Interaction contrast 10−5=5, mean contrast 7.5; clarified causal language for nonrandomized factors. |
| B9 | Small samples | C | Exact t inference needs distribution assumptions; corrected absolute low-power wording; power depends on alternative and design. |
| C1 | Correlation/regression | A | Symmetry vs directed prediction, association not causality. |
| C2 | Pearson | C | r measures linear association; corrected near-zero interpretation to weak linear correlation, not exactly no linear relationship. |
| C3 | Regression line | C | Earlier independent fit and prediction/mean CI checks retained; clarified age 120 and removed suggestion of plausible neonatal prediction. |
| C4 | Explained variance | C | Sum-of-squares decomposition not causal; removed biologically incoherent example of a cause of chronological age. |
| C5 | Partial correlation | C | Clarify residual linear adjustment vs conditional association and causal identification; synthetic construction not patient data. |
| D1 | Ranks | C | Midranks, asymptotic relative efficiency and assumptions appropriate; corrected those overstatements and clarified ordinal-score estimands. |
| D2 | Mann–Whitney | A | Independent/exchangeable observations; not generally a median test or omnibus test with power against every alternative; previous exact permutation check retained. |
| D3 | Wilcoxon paired | C | Wilcox omits zero difference from ranks, not patient from descriptive sample; t normality applies to differences; exact p=.03125 previously verified. |
| D4 | Kruskal–Wallis | C | H=8.653846; chi-square p=.013208; independent exact enumeration of 34,650 allocations yields 48 extreme, p=.001385. Both reject 5%; substantial approximation difference explicitly taught. |
| D5 | Spearman | A | Rank correlation, ties/independence and nonmonotone limitations; no general causality or exact test without exchangeability. |
| E1 | Choose a test | C | Estimand-first guide and assumptions; binary mean is a proportion; corrected wording. |
| E2 | Nature of information | C | Fixed vs observed design distinction; clarified observed vs assigned predictors, random assignment vs fixed levels. |
| E3 | Normality/Henry | A | QQ plot, test power and absence of universal n cutoff; no automatic test selection from normality pretest. |
| E4 | Alpha/beta/power | A | TOST with matching 90% CI at 5% one-sided levels; effect, alpha and variance matter; Added Schuirmann (1987). |
| G1 | Survey | C | Wald margin under simple random sampling, nonresponse, complex survey cautions; text now describes Wald/Wilson choice and exact coverage separately from simulation. |
| G2 | RR/OR | A | Distinguishes conditional odds, absolute risk and NNT; horizon matters; no extrapolated benefit claim. |
| G3 | Diagnostic test | A | Se/Sp conditional, predictive values prevalence-dependent, transport not guaranteed; Added STARD 2015. |
| G4 | ROC | A | Ranking interpretation, ties, threshold selection on same data, no calibration or external validation; Wisconsin AUC independently confirmed. |
| G5 | Study designs | C | Study types/causal assumptions suitable; added CONSORT 2025 and distinguished reporting from risk-of-bias assessment. |
| G6 | Bias | A | Confounding and standardization, target population and causal assumptions; synthetic example explicit. |
| G7 | Immortal time | A | Incorrect assignment of risk time, target trial/time-varying approach; time-dependent confounding not solved automatically. Added Hernán/Robins (2016). |
| G8 | KM/log-rank | C | KM risk sets, censure, log-rank and restricted mean; corrected instruction to traverse event times rather than modify the data. |
| G9 | Cox | C | Distinguish cumulative hazard H from cumulative event probability 1−S; PH/functional form diagnostics and noncausal conditional HR. |
| G10 | Logistic regression | A | Conditional log-odds and marginal risks, noncollapsibility with no confounding, not a fitted clinical model. |

## Appraisal of real-study teaching Games

### RECOVERY: retain (randomized intervention study)

RECOVERY Collaborative Group. Dexamethasone in Hospitalized Patients with Covid-19. NEJM 2021;384:693–704. https://doi.org/10.1056/NEJMoa2021436 ; PMID 32678530. Randomized, open-label, multicentre comparison, 6,425 participants (2,104 vs 4,321), objective 28-day mortality. Randomization supports assignment contrast; masking absent, possible differences in co-intervention/care, early pandemic context limits transport; respiratory subgroups are not independent trials. No formal RoB2 rating inferred from summary alone. Four published counts reproduce crude risks only, not age-adjusted rate ratio, survival analysis or subgroup interaction. Independent recalculation: risks .22908745 and .25688498, RR .89178998, log-Wald CI [.81230203,.97905624], RD −.02779753, inverse absolute difference 35.9744 (NNT rounded up 36; descriptive crude). Published adjusted rate ratio .83 [.75,.93] is distinct. Appraisal now in Game FR/EN.

### NCCTG: retain (prognostic association, secondary analysis)

Loprinzi CL et al. Prospective evaluation of prognostic variables from patient-completed questionnaires. J Clin Oncol 1994;12:601–607. https://doi.org/10.1200/JCO.1994.12.3.601 ; PMID 8120560. Original study describes 1,115 advanced lung/colorectal cancer patients, multiple clinical/prognostic variables. Public R survival lung dataset contains 228 observations, one missing ECOG, 227 complete; exact patient linkage to the full article cohort not established. Dictionary: https://stat.ethz.ch/R-manual/R-devel/library/survival/html/lung.html . Historical observational cohort; possible selection, measurement, missingness, censoring, residual confounding; no external validation. No formal QUIPS rating without full paper. Aggregated source counts: 176 ECOG 0–1 (119 deaths, 57 censored), 51 ECOG 2–3 (45 deaths, 6 censored). Independent event-risk-set computation yields KM day365 .47103531 and .21021776; log-rank chi-square 15.96409947; independent Newton maximization of Breslow univariate partial likelihood beta .68919406493, HR 1.99210937530. Adjusted models not independently refitted in this audit (previous qualification evidence remains). Appraisal added to survival journey FR/EN; Cox continuation already documents limitations.

### Wisconsin: retain (diagnostic discrimination, secondary development analysis)

Wolberg WH et al. Computerized breast cancer diagnosis and prognosis from fine-needle aspirates. Arch Surg 1995;130:511–516. PMID 7748089 https://pubmed.ncbi.nlm.nih.gov/7748089/ ; data UCI DOI https://doi.org/10.24432/C5DW2B . Original multivariable classifier developed on 569 consecutive cases and evaluated on 118 new cases (not included in Game). Differential reference verification (malignancy confirmed histologically, some benign diagnoses based on follow-up) may bias estimates; fine-needle aspiration referral population, historical context, not population screening. Public 569 cases are development observations; univariate radius threshold selected and evaluated on same data, not independent validation or replication of original multivariable classifier. No formal QUADAS rating or clinical recommendation. Independent pairwise rank AUC .93751651604; scikit-learn local dataset gives identical result, 212 malignant/357 benign, at cutoff >=15 TP161 FP13 FN51 TN344. Appraisal now in Game FR/EN.

## Evidence and gate

SciPy 1.17.0 independent noncentral t, exact binomial, Pearson, Fisher, F and rank enumeration; scikit-learn Wisconsin dataset. Prior PR #14 tests passed npm test/check/build/browser journey on exact PR #14 head (run 46885117754); this does not qualify subsequent audit commits. The audit changes are isolated on a separate branch, not published. Remaining tasks: full independent English-language and reference-full-text review, external expert review if required, browser validation of appraisal disclosures and full native qualification. No independent external scientific certification, no claim of exhaustive source full-text verification.


## Final audit disposition

All 45 chapters reviewed; 23 received substantive clarifications/corrections, 22 acceptable on initial conceptual review. Additional source attachments: Brown/Cai/DasGupta 2001 DOI 10.1214/ss/1009213286 (A3/G1), Schuirmann 1987 DOI 10.1007/BF01068419 (E4), STARD 2015 DOI 10.1136/bmj.h5527 (G3/G4), CONSORT 2025 DOI 10.1136/bmj-2024-081123 (G5), Hernán/Robins 2016 DOI 10.1093/aje/kwv254 (G7). These five metadata records and relevance verified against publisher, PubMed or scholarly index. Prior reference pool's existing metadata was not all independently re-resolved today. Final readback at af47ef3: 45/45 chapter pairs, 297/297 steps with matching callout order and display-math delimiter counts, 108/108 quiz correct-index pairs, all attached reference IDs resolved among 59 records. F1/B2 English edits following that readback preserve structure. Structural parity is not translation-quality proof. No added chapters/games; no external certification. Audit candidate still requires native compilation/browser qualification and coordinator publication.
