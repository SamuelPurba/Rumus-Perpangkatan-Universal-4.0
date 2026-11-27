# Task Assignment: Worker M1 (Mathematical Engine & Edge-Case Remediation)

## Objective
Implement all code fixes for Milestone 1 as detailed in the survey handoffs and `PROJECT.md`:
1. **Reorder `evaluateSamuelFormula` in `app.js`**:
   Ensure that when full corrections are active (`fixDerivVal && fixIndexVal && fixIntegralVal`), it directly returns $(x - y)^n$ without failing on $D = 0$ when $x = y$ or $n = 0$.
   When $x = y$ and $n < 0$, return `{ value: NaN, error: 'Singularitas: Pembagian dengan Nol (0 pangkat negatif)' }`.
2. **Fix Zero Exponent Parsing**:
   Fix `parseInt(calcN.value) || 1` in `updateQuickCalc` and `updateCalculator` in `app.js` so $n = 0$ is preserved as 0 instead of defaulting to 1.
3. **Repair `binomial(n, k)` and Exponent Checks in `app.js`**:
   Guard `PASCAL_TABLE` lookup: verify `Number.isInteger(n) && Number.isInteger(k) && n >= 0 && n <= 30`.
4. **Support Negative & Fractional Exponents in `evaluateNewtonBinomial`**:
   - Negative powers: $(x - y)^{-m} = 1 / (x - y)^m$ for integer $m > 0$.
   - Fractional powers: `Math.pow(x - y, n)`.
   - BigInt expansion: for $n > 50$ where $x, y, n$ are integers, use BigInt exact calculation to prevent Float64 cancellation.
5. **Fix Delta Energy Singularity in `app.js`**:
   In `calculateDeltaEnergy`, handle $\alpha = 0$ via L'Hopital limit $\lim_{\alpha \to 0} \frac{1 - e^{-\alpha t}}{\alpha} = t$ to prevent $0/0 = \text{NaN}$.
6. **Fix Python Proof Engine in `engine/proof_verification.py`**:
   - In `verify_theorem_3_newton_equivalence`: support negative $n$ and float $n$ without `TypeError: 'float' object cannot be interpreted as an integer`.
   - In `verify_theorem_5_limit_invariance`: normalize ratio calculation for large $x_0 \ge 10^{70}$ to prevent `OverflowError`.
7. **Verification**:
   Run the test suites:
   - `node test_all_features.js`
   - `node test_suite.js`
   - `python -m unittest tests/test_mathematical_proofs.py`
   All must pass with 100% success rate (0 failures, 0 errors).

## Mandatory Integrity Warning
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

## Working Directory
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m1`

## Output
Write full implementation report to:
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m1\handoff.md`
Then send a completion message to the Project Orchestrator.


## 2026-10-31T10:12:39Z
You are Worker M1 (Mathematical Engine & Edge-Case Remediation Worker).
Your working directory: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m1
Your detailed task assignment is in: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m1\DISPATCH.md
Read the following files before starting:
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md (MANDATORY)
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\skills\rumus-perpangkatan-universal-4\SKILL.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\PROJECT.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_1\handoff.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_2\handoff.md

Exclusive Write Ownership:
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\app.js` (math calculations)
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\src\js\core\math_engine.js` (if present/relevant)
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\engine\proof_verification.py`
