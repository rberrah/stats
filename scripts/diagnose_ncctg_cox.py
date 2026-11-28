"""Reproduce the diagnostics and independently validate the frozen Cox estimates.
Usage: python scripts/diagnose_ncctg_cox.py path/to/cancer.csv
Dependencies used: numpy, scipy, statsmodels 0.14.6. Source CSV is not committed.
"""
import csv
import hashlib
import io
import json
from pathlib import Path
import sys
import numpy as np
from scipy.stats import chi2
from statsmodels.duration.hazard_regression import PHReg

raw = Path(sys.argv[1]).read_bytes()
blob = hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()
assert blob == "344a7483996f7b8c6e8bfa007b8283b3225ef65b", blob
rows = list(csv.DictReader(io.StringIO(raw.decode())))
assert len(rows) == 228
rows = [r for r in rows if r["ph.ecog"] and r["age"] and r["sex"]]
t, e, age, sex, ecog = np.array([[int(r["time"]), int(r["status"])-1, int(r["age"]), int(r["sex"])-1, int(int(r["ph.ecog"]) >= 2)] for r in rows]).T
assert len(t) == 227 and e.sum() == 164
X = np.column_stack([ecog, (age-60)/10, sex])
root = Path(__file__).resolve().parents[1]
refs = json.loads((root / "src/lib/game/ncctg-cox.json").read_text())["models"]
diagnostics = json.loads((root / "src/lib/game/ncctg-cox-diagnostics.json").read_text())["models"]
for k, cols in enumerate([[0], [0,1], [0,2], [0,1,2]]):
    x = X[:, cols]
    f = PHReg(t, x, status=e, ties="breslow").fit(disp=False)
    b = f.params
    p = len(b)
    ref = refs[k]
    np.testing.assert_allclose(np.exp(b), [c["hr"] for c in ref["coefficients"]], rtol=1e-8)
    np.testing.assert_allclose(np.exp(f.conf_int()), [[c["lo"], c["hi"]] for c in ref["coefficients"]], rtol=1e-8)
    np.testing.assert_allclose(f.llf, ref["logLik"], rtol=1e-10)
    U = np.zeros(2*p)
    I = np.zeros((2*p, 2*p))
    for day in np.unique(t[e == 1]):
        d = (t == day) & (e == 1)
        z = x[t >= day]
        w = np.exp(z @ b)
        w /= w.sum()
        m = w @ z
        V = (z-m).T @ (w[:, None]*(z-m))
        g = np.log(day/100)
        u = x[d].sum(0)-d.sum()*m
        U += np.r_[u, g*u]
        I += d.sum()*np.block([[V,g*V],[g*V,g*g*V]])
    # The null score and information reproduce the independent PHReg fit.
    assert np.max(np.abs(U[:p])) < 1e-5
    np.testing.assert_allclose(I[:p,:p], np.linalg.inv(f.cov_params()), atol=1e-6)
    J = I[p:,p:] - I[p:,:p] @ np.linalg.solve(I[:p,:p], I[:p,p:])
    S = U[p:] - I[p:,:p] @ np.linalg.solve(I[:p,:p], U[:p])
    stat = S @ np.linalg.solve(J,S)
    np.testing.assert_allclose(stat, diagnostics[k]["global"]["chi2"], rtol=1e-7)
    np.testing.assert_allclose(chi2.sf(stat,p), diagnostics[k]["global"]["p"], rtol=1e-7)
    per = S**2 / np.diag(J)
    np.testing.assert_allclose(per, [r["chi2"] for r in diagnostics[k]["individual"]], rtol=1e-7)
    np.testing.assert_allclose(chi2.sf(per,1), [r["p"] for r in diagnostics[k]["individual"]], rtol=1e-7)
    if 1 in cols:
        alt = PHReg(t,np.column_stack([x,X[:,1]**2]),status=e,ties="breslow").fit(disp=False)
        lr = 2*(alt.llf-f.llf)
        np.testing.assert_allclose(lr,diagnostics[k]["quadratic"]["lr"],rtol=1e-7)
        np.testing.assert_allclose(chi2.sf(lr,1),diagnostics[k]["quadratic"]["p"],rtol=1e-7)
    print("PASS",cols,"HR",np.exp(b),"PH score",stat,"p",chi2.sf(stat,p))
