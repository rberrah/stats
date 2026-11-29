# Stats Explain — pedagogical excellence audit (2026-11-29)
Source baseline: Stats eff14eafab7f0ba6dd5d54340a0886471e2e7ad4; PMx portal 395db758bc60cb99f794a29da3c25ca44a73867c. Source-based first pass: all 45 original course files retrieved, their sequence, opening, examples, illustration mapping and topic compared; targeted full-text reviews of G2, B6, E3, D5, and runtime routes. This is not a full line-by-line scientific re-review of both languages or rendered usability audit. Verdicts are editorial decisions, not acceptance. KEEP = retain as a strong base, not certified; REWORK = important subject, redesign; MERGE = teach in common core, retain URL as companion; MOVE = reference/practice/explore rather than flagship. No deletion, no forced redirection. 
## PMx comparator
- PMx actual assembled Game source portal/game/population-course.js: seven linked stages (data, EDA, SAEM replay, diagnostics, model comparison, delayed effect, report), authentic warfarin data vs explicitly simulated/replayed elements; independent interpretation subset and separate progress. MIPD course has contextual endpoint, sampling, interactive MAP sensitivity, report; simulated data explicitly separated. learning-mode.js guards completion vs visitation and free-mode; courses.css uses responsive sidebar/workspace, diagnostics paired with their questions. PMx course renderer places the visualization with its own step on mobile and sticky on desktop, labels evidence provenance; Stats currently renders one aside on mobile, often distant from relevant step. PMx is reference, not automatically flawless: do not infer every step or persistence fully qualified.
- AnaStats https://www.anastats.fr/formations/notions/ and https://www.anastats.fr/telechargements/: question/data-driven selection, exercises, interpreting software output; use concept, not copied text. BiostaTGV https://biostatgv.sentiweb.fr/?module=tests and student/macnemar/fisher pages: hypothesis → reference statistic → calculation, design/options. Compare exact conventions (not yet run external calculators). Penn State STAT 509 https://online.stat.psu.edu/stat509/Lesson06: endpoints, estimands, effects. Stats differentiation: connected biomedical workflow and evidence-bound decisions, not more calculators.
## 45 chapters — triage
| ID | Verdict | Pedagogical reasoning / next action |
|---|---|---|
| A1 | MERGE | Sampling variation of proportions; integrate F2, contrast individual variability and SE. |
| A2 | MERGE | Single-proportion z test and null reasoning overlap F3; keep example as worked reference. |
| A3 | REWORK | Coverage simulator strong but Wald-only; compare Wilson, extremes, repeated sampling. |
| A4 | REWORK | Independent binary outcomes; pair with G2, real counts, estimation before testing. |
| A5 | MOVE | Goodness-of-fit χ² is a specialized reference/explorer, not same as independence. |
| A6 | REWORK | Independence graph currently uses goodness-of-fit; show actual contingency margins and residuals. |
| A7 | MERGE | A4/A6 and G2 share 2×2; preserve paired vs independent branch and original URL. |
| A8 | REWORK | Sparse data: conditional Fisher, two-sided convention, effect uncertainty, exact vs asymptotic. |
| B1 | REWORK | Distribution of sample means vs individual density; sampling simulator needed. |
| B2 | MERGE | Mean/variance estimation with F1/B1, demonstrate n−1 without losing reference. |
| B3 | REWORK | Current proportion CI graph mismatched; t-interval, repeated means and uncertainty. |
| B4 | REWORK | Independent means: Welch vs pooled, numerical example, diagnostics and CI. |
| B5 | REWORK | Within-subject differences, paired plot, missing pairs, no automatic causal before-after. |
| B6 | MOVE | Variance ratio reference; normal-density plot not F, no pretest for Student/Welch. |
| B7 | REWORK | Three doses and useful F visual; extend contrast, uncertainty, residuals and multiplicity. |
| B8 | REWORK | Factorial design: add interaction plot, distinguish allocation/blocking, main effects. |
| B9 | MERGE | Small-sample caution belongs with each method and power; retain reference. |
| C1 | KEEP | Distinguishes association and directed prediction, suitable base; link actual diagnostics. |
| C2 | MERGE | Pearson and R² duplicate C1/C4; use one scatter-to-fit storyline. |
| C3 | REWORK | Regression needs residuals, prediction vs mean CI and extrapolation controls. |
| C4 | MERGE | Variance decomposition belongs with C3, separate reference for formulas. |
| C5 | REWORK | Confounding and partial correlation; avoid implying causal adjustment; multivariable example. |
| D1 | MERGE | Ranks and ties as prerequisite to D2–D5 rather than separate flagship. |
| D2 | REWORK | Wound healing: show raw/rank plots, estimand not automatically median, exact/ties. |
| D3 | REWORK | Paired ranks: zero differences, symmetry and signed-rank vs sign test. |
| D4 | MERGE | Multiple groups with B7; compare omnibus estimands, follow-up, ties. |
| D5 | REWORK | Current Pearson-only figure mismatched; raw/rank panels, monotone vs U-shape. |
| E1 | KEEP | Design/estimand decision tree useful; cross-link to analyses, no automatic hypothesis gate. |
| E2 | MERGE | Data types and units integrated with E1/G5; preserve glossary and reference. |
| E3 | REWORK | New QQ explorer good start, inspect residuals/paired differences and small sample variability. |
| E4 | REWORK | Power depends on planned effect/design, link sample-size sensitivity and equivalence. |
| F1 | KEEP | Concrete assay variability example; link biological/analytical variation. |
| F2 | MERGE | Target population/selection with A1 and G5; no conflation of bias and precision. |
| F3 | MERGE | Same inference logic as A2/E4; retain as introductory reading. |
| F4 | MERGE | Duplicates E4 alpha/beta; retain interactive reference and URL. |
| G1 | MOVE | Survey margin example useful transfer exercise; link A3 and selection bias. |
| G2 | REWORK | Flagship effect-size course: link real trial plus fictional controlled variation, uncertainty, limits. |
| G3 | REWORK | Predictive values vs prevalence; show confusion table and deployment context, not transport guarantee. |
| G4 | REWORK | Threshold selection, errors/costs, empirical vs theoretical ROC and external validation. |
| G5 | KEEP | Good question/design/time-zero foundations; retain and integrate case decisions. |
| G6 | REWORK | Bias/confounding needs concrete DAG and bias mechanism, not lists. |
| G7 | KEEP | Transparent fictional 200-person immortal-time counterexample; retain, add timeline manipulation. |
| G8 | REWORK | KM synthetic explorer plus measured NCCTG case, censoring, risk table, uncertainty. |
| G9 | REWORK | KM simulator does not fit Cox; use actual Cox diagnostic outputs, HR assumptions. |
| G10 | REWORK | Logistic link needs probability curves, calibration, conditional vs marginal contrasts. |
## Exercises
Four numeric bank items and nine two-choice practice vignettes are useful drills only (MOVE to complementary practice); course frontmatter quizzes retain anchors and are low-stakes reminders, not primary evidence of mastery. Prioritize written reasoning with data and detailed correction; do not score free text automatically. No deletion.
## Existing Games
| Route | Verdict | Evidence / issue / redesign |
|---|---|---|
| /game/#recovery-study | REWORK | Published RECOVERY aggregate, 5 stages, choices saved but mostly independent, selected test previously not carried to report, no separate QC stage. Preserve links. |
| /game/survival/ | REWORK | NCCTG public reanalysis, KM/log-rank; strengthen censoring/QC decisions, carry analysis plan to report. |
| /game/cox/ | REWORK | NCCTG complete-case reanalysis, covariate toggles actually change model and diagnostics; state only partially persisted, missing connected validation/conclusion. |
| /game/roc/ | REWORK | Wisconsin public data, threshold and prevalence manipulation; need held-out threshold assessment and explicit decision-cost context. |
| /game/power/ | MOVE | Published Phelps scenario + sample-size planning calculator and missions; plan simulator under Explore/Tools with exercises, retain route; no real outcome data. |
| #interpret-results on each | REWORK | Direct entry useful, not yet independent full case with traceable reasoning/feedback. RECOVERY first. |
## Tools
KEEP method selection as navigational aid; REWORK independent 2×2 into design → QC → prespecified test → estimates → report/export; paired McNemar and means retain engines but prioritize design checks and effect interpretation rather than another calculator. MOVE risk/ROC/power free manipulation to Explore where appropriate, retaining old URLs. 
## Priority vertical slice and qualification
1. RECOVERY (G2/A4/A6/A8): one scientific question, population, 28-day outcome, aggregate table; explicit crude vs age-adjusted rate ratio, no reconstructed individual times. Interactive fictitious baseline risk/effect example clearly distinct; contextual exercise, connected method choice and selected result in report, independent interpretation case, R reproduction. 
2. NCCTG KM/Cox and diagnostic Wisconsin only after review of first slice; mean comparison and paired design second core. No new chapters or calculators for volume.
3. Accept each on source/rights, scientific outputs vs independent reference, learner tasks and qualitative review, accessible rendered FR/EN mobile/desktop theme comparison, recovery path, state/report and public route. Code/tests alone cannot certify excellence. Use current mirror pins and eight-link registry, localized=false until live audit. Coordinator selects release after gates. No new workflows.

## First implementation increment (not yet acceptance)
- RECOVERY source checked against final NEJM / PubMed 32678530. G2 revised question, hypothetical relative/absolute-effect explorer, transfer to observed trial counts; contextual written exercise with detailed answer; prior QCM retained only as complementary check. Mobile course renderer now mounts illustration at matching step; desktop keeps sticky panel. Changing breakpoint can remount/reset controls; verify locale/theme at fixed width and review accessibility in browser.
- RECOVERY analysis: design/QC, two valid tests yield different selected p-values, report confidence level carries through; incorrect QC/design blocks valid report, stale wrong validations excluded from progress. Independent interpretation has separate local state and three decisions; 99% interval crossing 1 invalidates earlier exclusion answer. Free text self-assessment, not automated grading. Existing other games unchanged; MOVE/REWORK verdicts not yet enacted for them.
- 2x2 tool now requires independent design for inference/report; incompatible plan shows explanation and hides outputs/export. Code R and CSV export for selected method, zero-cell limitations and conditional-vs-crude OR distinction. Four aggregate counts only, no individual file import. R code written, not executed. Source-level preview additions not native run.
- Independent SciPy 1.17.0: crude RR .8917899839002501; RD -.027797527857144733; Pearson p .015434480517966339; Fisher .016309027272509338; RR 95% [.8123020329290411,.979056241576932], 99% [.7888189986820286,1.0082026126571375]. JS Pearson p .015434479460661933, Fisher .016309027272509352. Prior Q-Q sample and quantiles independently reproduced exactly with Python standard library. V8 numerical/source assertions: first 91, latest 63. Native compile/served tests not run: GitHub DNS unavailable in VM; no project dependencies cached. No new Actions or deployment. Peer/learner review and scientific full-chapter review still required.

## Binary outcome teaching slice — second increment
A4, A6 and A8 now explicitly ask biomedical questions, preserve existing equations and callouts in both languages and mount their own interactive tables. A4 compares fictional independent samples with fixed actual RECOVERY counts; sample-size multiplication is hypothetical independent recruitment, never repeated observations. A6 uses exactly the fictional three-center infection table (signed Pearson residuals and cell contributions, no post-hoc claims); A8 enumerates all six fixed-margin tables and the selected one-/two-sided tail. SciPy references: hospital χ² 7.843137254901961, p 0.019809995856158443; pilot Fisher two-sided 0.24242424242424246, greater 0.12121212121212119. 39 FR/EN structural guards; 536 executed numerical checks; 358 exact readback assertions before threshold extension. Game adds hypothetical absolute-benefit margin at design stage and a downloadable report gated on all four checked steps; threshold is not a clinical guideline or trial protocol. Additional regression paths written but not run in browser. Do not equate implementation with educational acceptance. No native dependency install, R execution or release.

## Third increment — editorial navigation and guided progression
The recommended RECOVERY path connects five existing lessons, the reasoned exercise, analysis tool and two Game modes. Catalogue separates 29 KEEP/REWORK courses from 16 MERGE/MOVE reference topics (all URLs retained; grouping, not content consolidation or certification). Historical power path is also linked from Explore. RECOVERY guided mode requires a checked answer before next stage; free navigation explicitly opt-in. Changing an answer removes its checked state until verification. Prior progress is retained when valid, report export remains gated. Desktop visualization panels constrained to viewport with keyboard-focusable scrolling. Native browser and accessibility qualification still pending.

RECOVERY walkthrough refinements: five lessons now have ordered cross-links back to the recommended path, without changing historical adjacent chapter navigation. The exercise separates plan/method, calculations and interpretation into saved local free-text fields with detailed self-review criteria and reset, no automatic scoring. Incorrect Game decisions now give design-specific feedback, and the actual observed/expected 2×2 table replaces the unlabelled sequence. Saved guided position is clamped to first unchecked stage if needed. Added browser regression scenarios; no browser test executed.

Phelps planning simulation now has a distinct complementary-exploration entry rather than a fifth scientific analysis Game. Historical /game/power/ and interpretation anchor preserved; home/news copy and direct-link browser regression adjusted. Shared Mirror files untouched. No public release claimed.
