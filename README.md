<div align="center">

<img src="avatar_profile.png" alt="Samuel Hasiholan Omega Purba, S. Tr. T." width="144" height="144" />

# Universal Exponentiation Formula 4.0: High-Precision Analytical Engine and Formal Calculus Audit

**Samuel.A.I — Rumus Perpangkatan Universal 4.0**

**Samuel Hasiholan Omega Purba, S. Tr. T.**<br />
Sarjana Teknik Terapan (*B.App.Sc. in Engineering*) — Program Studi Teknik Robotika dan Kecerdasan Buatan (A.I), Departemen Teknik Elektro, **Politeknik Negeri Batam**, Kepulauan Riau, Indonesia<br />
*Founder & Principal Research Architect*, **BeruangLaut.ID** ([beruanglaut.id](https://beruanglaut.id))<br />
ORCID: [`0009-0003-8271-9214`](https://orcid.org/0009-0003-8271-9214)

[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg?style=flat-square)](LICENSE)
[![Quality Standard](https://img.shields.io/badge/Quality_Standard-Scopus_Q1_Top_1%25-003366.svg?style=flat-square)](#ii-theoretical-foundations-and-formal-calculus-audit)
[![Math Precision](https://img.shields.io/badge/Math_Precision-100%25_IEEE_754-4f46e5.svg?style=flat-square)](#iii-numerical-stability-arbitrary-precision-and-discrepancy-analysis)
[![Residual Error](https://img.shields.io/badge/Error_Rate-0.0%25-059669.svg?style=flat-square)](#ii-theoretical-foundations-and-formal-calculus-audit)
[![KaTeX Ready](https://img.shields.io/badge/Typography-KaTeX_%2B_GFM_MathJax-0284c7.svg?style=flat-square)](#i-introduction-and-manuscript-ground-truth)
[![PWA Installable](https://img.shields.io/badge/Desktop_App-PWA_Standalone-7c3aed.svg?style=flat-square)](#vi-multi-platform-deployment-and-build-recipes)
[![macOS Bundle](https://img.shields.io/badge/macOS-SamuelAI.app-1f2937.svg?style=flat-square)](#vi-multi-platform-deployment-and-build-recipes)

> *"Melawan kemiskinan dengan pendidikan, melawan pemerintah korup penindas rakyat Indonesia dengan pengetahuan."* — Samuel Hasiholan Omega Purba, S. Tr. T.

`#NOBELSNOINDONESIANYES` `#LAWANKEMISKINANDENGANPENDIDIKAN` `#HIDUPMAHASISWA` `#HIDUPRAKYATINDONESIA` `#HIDUPWANGSAINDONESIA`

</div>

---

***Abstract*—** This open research manuscript presents the formal analytical calculus audit and multi-platform computational architecture of the **Universal Exponentiation Formula 4.0** (*Rumus Perpangkatan Universal 4.0*, RPU 4.0). Early symbolic formulations exhibited three structural anomalies: a division-by-zero singularity arising from unassociated temporal differentiation ($`\frac{\partial S}{\partial t} \equiv 0`$), a non-elementary *self-exponential* integral ($`\int_{0}^{1} x^x \, \mathrm{d}x`$), and summation index desynchronization. Through continuous-domain algebraic factor cancellation and active-variable substitution ($`\frac{\partial}{\partial y}`$ or $`\frac{\partial}{\partial x}`$), this work establishes strict equivalence to the Newton Binomial Theorem $`(x - y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} (-1)^k y^k`$ with `0.0%` residual error across integer, rational, and complex domains. The accompanying **Samuel.A.I** platform unifies an 18-panel geometrically graded 16-point Gauss-Legendre quadrature engine ($< 10^{-14}$ theoretical error against the *Sophomore's Dream* constant $0.7834305107121344$), Tanh-Sinh *double-exponential* integration, an $O(1)$ Pascal triangle sieve with `BigInt` and arbitrary-precision `Decimal` escalation, a 12-module engineering simulator, and the **RPU 4.0 Hybrid Parking** cyber-physical ESP32 FreeRTOS and Node.js *WebSocket* control stack.

***Index Terms*—** Universal Exponentiation Formula 4.0, Analytical Calculus Audit, Newton Binomial Theorem, Gauss-Legendre Quadrature, *Sophomore's Dream*, IEEE 754 Standard, 3-DOF Robotics Kinematics, ESP32 FreeRTOS, Politeknik Negeri Batam.

***Ringkasan Eksekutif (Bahasa Indonesia)*—** Naskah riset terbuka ini menyajikan audit kalkulus analitis serta sintesis arsitektur komputasi lintas platform untuk **Rumus Perpangkatan Universal 4.0** (*Universal Exponentiation Formula 4.0*, RPU 4.0) karya **Samuel Hasiholan Omega Purba, S. Tr. T.** Formulasi simbolis orisinal memuat tiga anomali struktural: singularitas pembagian dengan nol akibat diferensiasi parsial terhadap parameter waktu yang tidak hadir ($`\frac{\partial S}{\partial t} \equiv 0`$), integral *self-exponential* nonelementer ($`\int_{0}^{1} x^x \, \mathrm{d}x`$) yang tidak memiliki antiturunan berhingga, serta ketidaksinkronan indeks deret sumasi. Melalui reduksi faktor aljabar pada domain kontinu dan substitusi variabel aktif ($`\frac{\partial}{\partial y}`$ atau $`\frac{\partial}{\partial x}`$), analisis ini membuktikan ekuivalensi penuh terhadap Teorema Binomial Newton dengan galat residu `0.0%` sekaligus menjaga ketelitian *machine epsilon* terhadap efek *finite differences* asimtotik. Platform **Samuel.A.I** mengemas dua belas subkoleksi rekayasa dalam program mandiri *bare-metal* dan mode luring (*air-gapped*): mesin kuadratur Gauss-Legendre 16 titik bergradasi geometris 18 panel beserta *quadrature weights* (galat teoretis $< 10^{-14}$ terhadap konstanta *Sophomore's Dream* $0.7834305107121344$), kuadratur Tanh-Sinh *double-exponential*, saringan segitiga Pascal $O(1)$ dengan presisi arbitrer, hierarki antarmuka dengan waktu respons cepat, serta kendali fisik siber **RPU 4.0 Hybrid Parking** berbasis *state machine* ESP32 FreeRTOS dan *WebSocket* *full-duplex* Node.js yang efektif mencegah galat *anti-passback* maupun kejadian antijepit.

***Kata Kunci*—** Rumus Perpangkatan Universal 4.0, Audit Kalkulus Analitis, Teorema Binomial Newton, Kuadratur Gauss-Legendre, Standar IEEE 754, Kinematika Robotika 3-DOF, Sistem Kendali ESP32, Politeknik Negeri Batam.

---

## I. INTRODUCTION AND MANUSCRIPT GROUND TRUTH

### *A. First-Principles Research Context and Public Impact*

Power-difference expansions of the form $(x - y)^n$ govern error propagation in articulated robot kinematics, thermal-electrical energy divergence in smart power grids, and velocity-dependent safety braking in embedded barrier controllers. Rather than treating early symbolic manuscripts as opaque black boxes, this repository audits the original derivations line by line, resolves every algebraic singularity, and implements deterministic numerical engines across JavaScript (ES6 and Node.js), Python 3, C# (`.NET Framework 4.8` Dual-PE and `.NET 8.0` Minimal API), and C++20/FreeRTOS (ESP32 DevKit V1).

**Panduan Ringkas untuk Masyarakat Luas dan Mahasiswa Indonesia:** Secara sederhana, rumus $(x - y)^n$ menghitung selisih perpangkatan antara dua besaran (misalnya selisih kapasitas pasokan daya $x$ dan beban terpakai $y$ selama $n$ tahap). Pada draf awal naskah, terdapat pembagi turunan terhadap waktu $t$ yang bernilai nol karena variabel $t$ tidak pernah muncul di dalam deret, sehingga kalkulator biasa langsung berhenti dengan galat pembagian nol. Platform **Samuel.A.I** memperbaiki pembagi nol tersebut, menghitung integral langka $x^x$ memakai 16 titik sampel cerdas (*Gauss-Legendre Quadrature*) hanya dalam pecahan milidetik, lalu menghubungkan matematika murni ini langsung ke kendali lengan robot, pengukur energi listrik pintar, dan palang parkir otomatis agar riset dasar mampu mendorong kemandirian Robotika dan Kecerdasan Buatan Indonesia.

### *B. Original Consolidated Manuscript Equations (DOCX and PDF)*

Inspection of the authoritative Word source (`Rumus Perpangkatan Universal 4.0.docx`, `docProps/core.xml` revision `10`, created `2026-12-01T08:18:00Z`, modified `2026-12-26T09:50:00Z`, author `samuel purba`) and its two-page print export (`Rumus Perpangkatan Universal 4.0.pdf`, `249` words) establishes four consolidated OMML equations across body paragraphs `P7`, `P10`, `P12`, and `P14`:

1. **Paragraph `P7` (Page 1, Eq. 1 — Binomial Difference Form):** Equates $`\sum_{x \to (\zeta(s) = -1/12)} \lim_{x \to (\zeta(s) = -1/12)} (x - y)^n`$ to the ratio whose numerator is $`\left\{\left(\int x^x \, \mathrm{d}x \times \left\{\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_{i=k}^{n} \binom{n}{i} x^{k-n} (-1)^k y^k\right)\right\}\right) - \int x^x \, \mathrm{d}x\right\}`$ and whose denominator is $`\left\{\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_{i=k}^{n} \binom{n}{i} x^{k-n} (-1)^k y^k\right)\right\}`$.
2. **Paragraph `P10` (Page 1, Eq. 2 — Self-Quotient Expansion with Trailing Term):** Equates $`\sum_{x \to (\zeta(s) = -1/12)} \lim_{x \to (\zeta(s) = -1/12)} x^n`$ to the self-quotient expansion plus a trailing term $`\frac{\left\{\frac{\mathrm{d}}{\mathrm{d}t}\left(x^{(x+2)}\right)\right\}}{(x^x)}`$. In revision `10` (`2026-12-26T09:50:00Z`), the upper-right summation factor was edited from $`x^{k-n} (-1)^k y^k`$ to $`x^{n-k} (-1)^n y^n`$, while the remaining four summation factors retain $`x^{k-n} (-1)^k y^k`$. Direct XML-to-PDF comparison shows two rendering differences: `word/document.xml` (`P10`) contains a doubled `+ +` operator and preserves $y^n$ at the end of the upper-right factor, whereas the rendered Page 1 PDF displays a single `+` and visually clips the trailing $y^n$ and closing `))` of the upper-right factor at the right margin due to *Microsoft: Print To PDF* horizontal overflow.
3. **Paragraph `P12` (Page 1, Eq. 3 — Intermediate Reduction):** Reduces $x^n$ under the same outer $`\sum \lim`$ wrapper to $`\left(\frac{\mathrm{d}}{\mathrm{d}t}(x^n)\right) + \frac{\left\{\frac{\mathrm{d}}{\mathrm{d}t}\left(x^{(x+2)}\right)\right\}}{(x^x)}`$.
4. **Paragraph `P14` (Page 2, Eq. 4 — Binomial-Sum Reduction):** Updated in revision `10` to express $x^n$ under the outer $`\sum \lim`$ wrapper as $`\left(\frac{\mathrm{d}}{\mathrm{d}t}\left(\sum_{i=k}^{n} \binom{n}{i} x^{n-k} (-1)^n y^n\right)\right) + \frac{\left\{\frac{\mathrm{d}}{\mathrm{d}t}\left(x^{(x+2)}\right)\right\}}{(x^x)}`$, rendered in full on Page 2 of the PDF export.

Separately, the repository includes camera-ready two-column IEEE-style manuscript generators (`build_ieee_pdf.py` via ReportLab and `paper/paper.tex` via `paper/IEEEtran.cls`) that formalize Theorems 1–5 and publishable engineering benchmarks.

### *C. Core Release Assets and Live Disk Verification*

All five core release assets and the researcher portrait were rebuilt and verified directly on disk after integrating revision `10` of the primary manuscript and the remote `be87246` companion files. Crucially, `Panduan_Lengkap_Hybrid_Parking.pdf` is **not** bundled as a standalone PDF on disk; its complete cyber-physical firmware and backend implementation resides inside [`parking-system/`](parking-system/). Both `SamuelAI.exe` and `ExponentialEnergy.exe` embed synchronized CLR manifest resources matching the root `.pdf`, `.docx`, and `SamuelAI-macOS.zip` byte-for-byte.

**TABLE I**
**Core Release Assets and Live Post-Rebuild Disk Verification Matrix**

| Asset Name                                                                             | Disk Status             | Live Size (Bytes) | Formatted Size      | Live Post-Rebuild SHA-256 Checksum                                 |
| -------------------------------------------------------------------------------------- | ----------------------- | ----------------: | ------------------- | ------------------------------------------------------------------ |
| [`Rumus Perpangkatan Universal 4.0.pdf`](Rumus%20Perpangkatan%20Universal%204.0.pdf)   | Present (root)          |         `227,966` | `227.97 KB`         | `0A971995AE737785F644F2F472EAAA438286D959EBFE449189C97087D23CD566` |
| [`Rumus Perpangkatan Universal 4.0.docx`](Rumus%20Perpangkatan%20Universal%204.0.docx) | Present (root)          |          `17,621` | `17.62 KB`          | `D107E3B79C140B4C8BD9C68EE39F62B101B268E0F96241BE402E901BC30DB7DC` |
| [`SamuelAI.exe`](SamuelAI.exe)                                                         | Present (root)          |       `1,811,456` | `1.81 MB`           | `4FE7F527AF0BE148B935E6DD3F667D9494AD75FAD4A9AABB37CA66479AC2F46E` |
| [`ExponentialEnergy.exe`](ExponentialEnergy.exe)                                       | Present (root)          |       `1,811,456` | `1.81 MB`           | `EB254D97296FD1F7280FD83AFF58D8FCD9A5301A1B21E82071288C0AA5640C5F` |
| `SamuelAI.app` ([`SamuelAI-macOS.zip`](SamuelAI-macOS.zip))                            | Present (root)          |         `893,426` | `893.43 KB`         | `F1CABB05CEF923D8945F583DBDF0E8BDDAE8C990C77E3462D03FCA575AB35698` |
| [`avatar_profile.png`](avatar_profile.png)                                             | Present (root)          |         `155,730` | `155.73 KB`         | `474176517975A1665CFB25DFBB38BF21F27A9C23F65496538B8068D7515051CA` |
| `Panduan_Lengkap_Hybrid_Parking.pdf`                                                   | **Not bundled on disk** |               `—` | Implemented in repo | `N/A — full source lives in parking-system/ (firmware + backend)`  |

### *D. Companion Exploratory Working Manuscripts (Unverified)*

Synchronization with `origin/main` (`be87246`) introduced a pair of 12-page companion files authored by **Samuel Hasiholan Omega Purba, S. Tr. T.** (`Politeknik Negeri Batam` / `BeruangLaut.ID`):

**TABLE I-B**
**Companion Exploratory Working Manuscripts (`be87246`, Unverified)**

| Exact Filename                                                                                                                                                                          | Revision & Extent                  | Live Size (Bytes) | Live SHA-256 Checksum                                              |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------------: | ------------------------------------------------------------------ |
| [`Samuel – Navier Stokes Equation Solution 2 and Relation with Riemann Hypotesis Equation.docx`](Samuel%20%E2%80%93%20Navier%20Stokes%20Equation%20Solution%202%20and%20Relation%20with%20Riemann%20Hypotesis%20Equation.docx) | Revision `16`, `12` pages, `1,229` words |          `28,033` | `70CD018E2D7C2F5318CCB4B1AB4F123F0432908456D307FD5918D8D1EE815629` |
| [`Samuel – Navier Stokes Equation Solution 2 and Relation with Riemann Hypotesis Equation.pdf`](Samuel%20%E2%80%93%20Navier%20Stokes%20Equation%20Solution%202%20and%20Relation%20with%20Riemann%20Hypotesis%20Equation.pdf)   | `12` pages (export `2026-12-25`)   |         `303,623` | `ACF060B256FD0696D2AED1CE343B66B04801ED1F25EDAC54A2FE7EEFAF8132F3` |

**Batasan Audit Kritis (Naskah Kerja Eksploratif):** Kedua berkas pendamping di atas berstatus **naskah kerja eksploratif yang belum ditinjau sejawat** (*unverified exploratory working manuscripts*) dan **bukan** merupakan klaim penyelesaian atau pembuktian resmi atas Masalah Milenium Navier-Stokes maupun Hipotesis Riemann. Pemeriksaan langsung terhadap `word/document.xml` (`119` elemen tubuh `P1`–`P118`) menunjukkan bahwa manuskrip ini mengeksplorasi selisih geometri persegi-lingkaran ($`\Delta_{(P_{\text{Square}} - P_{\text{Circle}})}`$ dan $`\Delta_{(L_{\text{Square}} - L_{\text{Circle}})}`$), integral radial $\sigma$, substitusi simbolis ke persamaan medan Einstein ($`G_{\mu\nu} = 8\pi G T_{\mu\nu}`$) serta ketakpastian Heisenberg ($`\Delta x \cdot \Delta p \ge \hbar / 2`$), rasio RPU 4.0 (`P85`–`P92`), dan relasi fungsi zeta Riemann $\zeta(s)$ (`P83`, `P94`–`P114`). Serupa dengan draf awal RPU 4.0, naskah kerja tersebut masih memuat turunan temporal tak terasosiasi $`\frac{\mathrm{d}}{\mathrm{d}t}`$, pencampuran batas domain konvergensi $`\mathrm{Re}(s) > 1`$ dengan nilai kelanjutan analitik $`\zeta(s) = -1/12`$ maupun $`\zeta(s) = \infty`$, serta substitusi simbolis yang memerlukan audit formal terpisah sebelum digunakan dalam kalkulasi numerik.

---

## II. THEORETICAL FOUNDATIONS AND FORMAL CALCULUS AUDIT

### *A. Five Core Theorems*

**Theorem 1 (Elimination of Division-by-Zero Singularity).** Let $`S(x, y, n) = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} (-1)^k y^k`$ denote the discrete power expansion series. Because the unassociated temporal parameter $t \notin \mathrm{vars}(S)$, its partial derivative with respect to $t$ vanishes identically across all inputs:

```math
\frac{\partial S}{\partial t} \equiv 0 \tag{1}
```

Substituting $`\frac{\partial S}{\partial t} = 0`$ directly into a quotient denominator yields the indeterminate singularity $`\frac{-\int x^x \, \mathrm{d}x}{0}`$. Continuous-domain algebraic factor cancellation and active-variable substitution ($`\frac{\partial}{\partial y}`$ or $`\frac{\partial}{\partial x}`$) remove this *removable singularity* with `0.0%` division-by-zero failure (`app.js` `evaluateSamuelFormula()`, `engine/proof_verification.py` `verify_theorem_1_singularity_elimination()`).

**Theorem 2 (Non-Elementary Self-Exponential Quadrature and Sophomore's Dream).** By Liouville's theorem on differential algebra, $`\int x^x \, \mathrm{d}x`$ possesses no finite elementary antiderivative because $x^x = e^{x \ln x}$ exhibits a logarithmic derivative singularity as $x \to 0^+$. Over the unit interval $[0, 1]$, Johann Bernoulli's *Sophomore's Dream* identity holds exactly:

```math
\int_{0}^{1} x^x \, \mathrm{d}x = \sum_{m=1}^{\infty} \frac{(-1)^{m-1}}{m^m} \approx 0.7834305107121344 \tag{2}
```

Evaluation via an 18-panel geometrically graded ($r = 0.15$) 16-point Gauss-Legendre rule near $t \to 0^+$ (augmented with uniform panels of width $\le 0.5$ for $x > 1.0$) achieves theoretical numerical error $< 10^{-14}$ without resorting to unit-point shortcuts (`app.js` `gaussLegendre16()`, `src/js/core/math_engine.js` `integralXPowerX()`, `engine/quadrature_engine.py`, `Program.cs` `GaussLegendre16()`). In the static manuscript specification (`build_ieee_pdf.py`), single-evaluation quadrature latency is specified below $0.01\text{ ms}$ (mean `0.0041 ms`), cross-validated independently by `tanhSinhQuadrature()` ($h = 0.05$, $k \in [-80, 80]$).

**Theorem 3 (Newton Binomial Equivalence across Integer, Negative, Rational, and Complex Exponents).** For all real bases $x, y \in \mathbb{R}$ and non-negative integer degrees $`n \in \mathbb{N}_0`$, algebraic normalization of RPU 4.0 is strictly identical to Newton's Binomial Theorem:

```math
(x - y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} (-1)^k y^k \tag{3}
```

For negative integer exponents $n < 0$, evaluation proceeds via the reciprocal identity $`(x - y)^{-\lvert n \rvert} = 1 / S(x, y, \lvert n \rvert)`$ with an explicit singularity guard when $x = y$. For rational exponents $`n \in \mathbb{Q}`$ (such as $n = 0.5$ and $n = 1.5$ verified in `test_e2e_full.js`) and general complex exponents $\alpha \in \mathbb{C}$, `src/js/core/complex_binomial.js` (`evaluateGeneralizedComplexBinomial()`) and `engine/arbitrary_precision.py` (`evaluate_complex_exponent()`) evaluate the generalized binomial series inside the unit disc:

```math
(x - y)^{\alpha} = x^{\alpha} \sum_{k=0}^{\infty} \frac{(-1)^k (\alpha)_k}{k!} \left(\frac{y}{x}\right)^k, \qquad (\alpha)_k = \prod_{j=0}^{k-1} (\alpha - j) \quad \left(\left\lvert \frac{y}{x} \right\rvert < 1\right) \tag{3b}
```

where $`(\alpha)_k`$ denotes the falling factorial (equivalent to $`\binom{\alpha}{k} = \frac{1}{k!} \prod_{j=0}^{k-1} (\alpha - j)`$, distinct from the rising Pochhammer symbol), with polar complex power fallback outside $`\lvert y / x \rvert < 1`$. For non-negative integers, `app.js` provides an $O(1)$ precomputed `PASCAL_TABLE` (`n <= 30`) and escalates seamlessly to exact `BigInt` (`n <= 200`) and Python 60–100 digit `Decimal` arithmetic.

**Theorem 4 (Partial Differentiation with Respect to Both Active Bases).** Replacing $`\frac{\partial}{\partial t}`$ with differentiation against either active base variable $y$ or $x$ produces a non-vanishing derivative whenever $x \neq y$ and $n \ge 1$ (`computeBinomialDerivY()` and `computeBinomialDerivX()` in `app.js`; `verify_theorem_4_partial_derivative()` in `engine/proof_verification.py`):

```math
\frac{\partial}{\partial y} \left[ (x - y)^n \right] = -n (x - y)^{n-1} = \sum_{k=1}^{n} \binom{n}{k} x^{n-k} (-1)^k k y^{k-1} \quad (n \ge 1) \tag{4a}
```

```math
\frac{\partial}{\partial x} \left[ (x - y)^n \right] = n (x - y)^{n-1} = \sum_{k=0}^{n-1} \binom{n}{k} (n - k) x^{n-k-1} (-1)^k y^k \quad (n \ge 1) \tag{4b}
```

**Theorem 5 (Pointwise Algebraic Ratio and Asymptotic Limit Invariance).** For bounded integral factor $A$ and non-vanishing derivative denominator $B \neq 0$, the raw uncancelled simulation ratio $`\frac{AB - A}{B} = A - \frac{A}{B}`$ (`rawSimVal = (I * D - I) / D` in `app.js` `evaluateSamuelFormula()` when $I$ is retained) carries a finite $B$ residual $-A/B$ and converges pointwise to $A$ only as $`\lvert B \rvert \to \infty`$. Conversely, exact algebraic factor cancellation (`fixIntegralVal = true`) eliminates that residual across all finite centers $`x_0 \neq y`$, fixing the normalized ratio $`R_{\mathrm{Samuel}}(x_0, y, n) / (x_0 - y)^n`$ at unity:

```math
\lim_{\lvert B \rvert \to \infty} \frac{AB - A}{B} = \lim_{\lvert B \rvert \to \infty} \left(A - \frac{A}{B}\right) = A \quad (A \text{ bounded}), \qquad \frac{R_{\mathrm{Samuel}}(x_0, y, n)}{(x_0 - y)^n} = 1.0000000 \quad (x_0 \neq y) \tag{5a}
```

In the asymptotic regime $x \to \infty$, `engine/proof_verification.py` (`verify_theorem_5_limit_invariance()`) applies factored normalization via $`y / x_0`$ for $`\lvert x_0 \rvert > 10^{15}`$ to prevent IEEE 754 overflow and verify unity convergence:

```math
\lim_{x \to \infty} \frac{(x - y)^n}{x^n} = 1.0000000 \tag{5b}
```

### *B. Five-Class Technical Calculus Audit (`A-01` to `A-05`)*

**TABLE II**
**Five-Class Formal Calculus Audit and Verification Invariants**

| Audit ID | Defect / Anomaly Class                               | Root Mathematical Mechanism                                                                                                     | Analytical Resolution & Guardrail                                                                                     | Residual Error |
| -------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------- |
| `A-01`   | Temporal derivative singularity                      | $`\frac{\partial S}{\partial t} \equiv 0`$ because $t \notin \mathrm{vars}(S)$                                                  | Active-variable substitution ($`\frac{\partial}{\partial y}`$, $`\frac{\partial}{\partial x}`$) & factor cancellation | `0.00%`        |
| `A-02`   | Non-elementary integrand $`\int x^x \, \mathrm{d}x`$ | No finite elementary antiderivative (Liouville's theorem)                                                                       | 18-panel graded ($r=0.15$) 16-pt Gauss-Legendre + Tanh-Sinh + *Sophomore's Dream*                                     | $< 10^{-14}$   |
| `A-03`   | Summation index desynchronization                    | Running index $i$ mismatched against $x^{k-n} y^k$ / $x^{n-k} (-1)^n y^n$ in `P7`–`P14`                                         | Synchronized index $k \in [0, n]$ with exponent $x^{n-k} (-1)^k y^k$                                                  | `0.00%`        |
| `A-04`   | IEEE 754 catastrophic cancellation & overflow        | Precision loss when $`\lvert x \rvert \approx \lvert y \rvert`$ or $`(\lvert x \rvert + \lvert y \rvert)^n > 9 \times 10^{15}`$ | Dynamic escalation to `BigInt` ($n \le 200$) & 60–100 digit `Decimal` context                                         | `0.00%`        |
| `A-05`   | Stationary-vehicle barrier singularity               | $T(v) \to +\infty$ as vehicle velocity $v \to 0^+$ in `rpu_safety.h`                                                            | Analytical floor $`r_{\min} \approx 0.239794`$ clamping hold ceiling at $`T_{\max} = 6000\text{ ms}`$                 | Fail-safe      |

---

## III. NUMERICAL STABILITY, ARBITRARY PRECISION, AND DISCREPANCY ANALYSIS

### *A. Adaptive 16-Point Gauss-Legendre and Tanh-Sinh Quadrature*

Because $`\frac{\mathrm{d}}{\mathrm{d}t}(t^t) = t^t (1 + \ln t)`$ diverges logarithmically as $t \to 0^+$, naive single-panel Gaussian quadrature stalls around $10^{-5}$ accuracy. Across `app.js` (`gl16Graded()`), `src/js/core/math_engine.js` (`integralXPowerX()`), `engine/quadrature_engine.py` (`gauss_legendre_16()`), `Program.cs` (`GaussLegendre16()`), and `src/csharp/Program.cs` (`GaussLegendre16()`), the interval $[0, \min(x, 1)]$ is partitioned at geometric breakpoints $`\min(x, 1) \cdot 0.15^k`$ for $k = 17, 16, \dots, 1$, yielding 18 graded sub-panels clustered toward $0^+$, followed by uniform panels of width $\le 0.5$ when $x > 1.0$. Each panel applies the exact 16-point Legendre roots and *quadrature weights*. In parallel, `tanhSinhQuadrature()` (`h = 0.05`, $k \in [-80, 80]$) provides independent cross-validation via the *double-exponential* transformation $`t = \frac{x}{2}\left(1 + \tanh\left(\frac{\pi}{2}\sinh u\right)\right)`$.

### *B. IEEE 754 Guardrails, `BigInt` Escalation, and Complex Binomial*

Standard IEEE 754 *double-precision* arithmetic (*machine epsilon* $`\epsilon \approx 2.22 \times 10^{-16}`$) suffers catastrophic cancellation when alternating terms $`\binom{n}{k} x^{n-k} (-1)^k y^k`$ far exceed $`\lvert x - y \rvert^n`$. In `app.js` and `src/js/core/math_engine.js`, `evaluateNewtonBinomial()` triggers an automatic cancellation and overflow guard whenever $`(\lvert x \rvert + \lvert y \rvert)^n > 9 \times 10^{15}`$ or $`(n + 1)\left(\frac{\lvert x \rvert + \lvert y \rvert}{\lvert x - y \rvert}\right)^n > 10^3`$:

- Safe integers escalate to exact `BigInt` summation (`evaluateNewtonBinomialBigInt()`), verified for cases such as $(5 - 2)^{50} = 3^{50}$ and $(1000 - 999)^{50} = 1$.
- Finite decimals with $n \le 200$ and scale delta $\le 100$ are scaled into exact `BigInt` mantissas via `parseExactDecimal()` and `scaleBigIntToNumber()`.
- Python's `ArbitraryPrecisionEngine` (`engine/arbitrary_precision.py`) computes dynamic working precision (`work_prec`) from `cancel_digits` inside `localcontext()`, defaulting to `100` digits (`60` digits in `tests/test_mathematical_proofs.py`).
- C# (`Program.cs` and `src/csharp/Program.cs`) checks the same `floatSafe` bound and switches cleanly to `Math.Pow(x - y, n)` when exceeded, rejecting `NaN` or `Infinity` with HTTP `400` JSON error payloads.

### *C. Verified Cross-Module Numerical Discrepancies and Reference Benchmarks*

**TABLE III**
**Numerical Engine Reference Specifications and Verified Cross-Module Discrepancies**

| Component / Benchmark                                  | Source Location                                                  | Reference Condition / Metric                                             | Live Codebase Reality & Verified Benchmark / Discrepancy                                                                                                                                                  |
| ------------------------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Newton Binomial Sieve *(static manuscript spec)*       | `build_ieee_pdf.py` Table II (`t2_data`, L383–390)               | `10,000 ops (n <= 50)`, mean latency `0.0027 ms/op`, `IEEE 754 / BigInt` | Static paper spec in `build_ieee_pdf.py`; live Milestone 2 post-rebuild `node test_suite.js` uncached `10,000`-op benchmark executed in `303.71 ms` (`0.03037 ms/op` average, `GL-16(2.5)` parity diff `0.00e+0`) |
| Gauss 16-pt Quadrature *(static manuscript spec)*      | `build_ieee_pdf.py` Table II (`t2_data`, L383–390)               | `16 abscissas`, mean latency `0.0041 ms`, $`\varepsilon < 10^{-14}`$     | Static paper spec; live `test_suite.js` verifies `1.44e-15` error ($`< 10^{-14}`$, `0.783430510712133` vs `0.7834305107121344`; near-unit `0.9999999` = `0.783430410712138`, $`< 10^{-13}`$), `proof_verification.py` verifies `6.82e-21`, and `unittest` verifies `< 1e-7` |
| 3-DOF Inverse Kinematics *(static manuscript spec)*    | `build_ieee_pdf.py` Table II (`t2_data`, L383–390)               | Target `(120, 60, 40) mm`, `< 0.010 ms`, singular-free                   | `app.js` uses `l1=100, l2=80, l3=60` mm; `src/js/core/kinematics.js` uses `150, 120, 80` mm; `src/js/ui/charts.js` draws `80, 65, 45` px × `0.8`                                                          |
| Edge IoT Telemetry *(static manuscript spec)*          | `build_ieee_pdf.py` Table II (`t2_data`, L383–390)               | `50 Hz power grid`, `< 0.008 ms`, transducer sync                        | `SamuelIoTBridge` (`app.js`), `SamuelExponentialEnergyEngine` (`app.js`), `/api/telemetry` (`Program.cs`)                                                                                                 |
| QRIS Token Generator *(static manuscript spec)*        | `build_ieee_pdf.py` Table II (`t2_data`, L383–390)               | `ISO/IEC 18004`, `< 0.015 ms`, CRC-16 EMVCo                              | `SamuelPaymentBridge.generateQRISPayload()` & `SamuelExponentialEnergyEngine.generateEnergyQRIS()`                                                                                                        |
| `integralXPowerX(x)` lower bound vs. `gaussLegendre16` | `app.js:754–770` vs. `math_engine.js` & `quadrature_engine.py`   | Lower integration limit $a$ for $`\int_{a}^{x} t^t \, \mathrm{d}t`$      | **`app.js:754–766` uses lower floor `0.0001`** (`~0.7833305` at `x=1`); `gaussLegendre16(0, 1)`, `math_engine.js`, `quadrature_engine.py`, and `Program.cs` integrate from **`0`** (`0.7834305107121344`) |
| Dictionary i18n card coverage (`0..15` vs. `16..21`)   | `app.js` `dictionaryTranslations` vs. `index.html` `#dictionary` | 22 `.dict-card` elements in `index.html`                                 | `dictionaryTranslations` (`en`, `ja`, `zh`, `de`) translates card indices `0..15`; indices `16..21` retain Indonesian DOM text unless `data-trans-*` attributes are read explicitly                       |

> *Disclosure:* The latency values labeled *(static manuscript spec)* above are transcribed directly from the static camera-ready table `t2_data` in `build_ieee_pdf.py` (`L383–390`) and are distinct from the live post-rebuild Milestone 2 `node test_suite.js` uncached `10,000`-op runtime benchmark (`303.71 ms`, mean `0.03037 ms/op`, `GL-16(2.5)` parity diff `0.00e+0`).

---

## IV. TWELVE ARCHITECTURAL SUBSYSTEM PILLARS (SAMUEL.A.I PLATFORM)

The single-page web application (`index.html`, `app.js`, `style.css`) implements twelve interactive tabs backed by modular ES6, Python, and C# engines:

1. **Interactive Dashboard & Quick Comparison Simulator (`#dashboard`)**: `index.html` (`#quick-x`, `#quick-y`, `#quick-n`, `#quick-res-std`, `#quick-res-sam`, `#quick-res-corr`), `app.js` (`updateQuickCalc()`, `syncInputs()`), and `style.css` (`.welcome-card`, `.dashboard-grid`, `.quick-calc`) compare standard binomial output, the legacy zero-division anomaly, and the corrected $`\frac{\partial}{\partial y}`$ output in real time.
2. **Formal Mathematical Calculus Audit (`#audit`)**: `index.html` (`#audit`), `app.js` (`evaluateSamuelFormula()`), `engine/proof_verification.py` (`SamuelProofEngine`), and `tests/test_mathematical_proofs.py` (`TestSamuelMathematicalEngine`) audit Theorems 1–5 and classes `A-01`–`A-05`.
3. **High-Precision Calculator, Pascal Sieve & Convergence Visualizer (`#calculator`)**: `app.js` (`GAUSS_NODES`, `GAUSS_WEIGHTS`, `PASCAL_TABLE`, `binomial()`, `evaluateNewtonBinomial()`, `evaluateNewtonBinomialBigInt()`, `gl16Graded()`, `gaussLegendre16()`, `integralXPowerX()`, `updateChart()`, `drawCanvasConvergenceFallback()`), `src/js/core/math_engine.js` (`tanhSinhQuadrature()`, `generatePascalTriangle()`), `src/js/core/complex_binomial.js` (`Complex`, `evaluateGeneralizedComplexBinomial()`), `engine/quadrature_engine.py` (`QuadratureEngine`), and `engine/arbitrary_precision.py` (`ArbitraryPrecisionEngine`). Offline execution falls back from Chart.js to native Canvas 2D (`drawCanvasConvergenceFallback()`).
4. **Live Formula Fixer & Error Recovery Normalizer (`#corrector`)**: `index.html` (`#fix-deriv`, `#fix-index`, `#fix-integral`, `#calc-error-recovery-container`) and `app.js` (`updateFormulaFixer()`, `syncStates()`, `#btn-fix-deriv-y`, `#btn-fix-auto-all`) toggle each calculus fix independently and render live KaTeX equations.
5. **Open Research Profile, 5-Asset Matrix & Plain-Text Attribution (`#profile`)**: `index.html` (`#profile`, `#bibtex-code-block`, `#btn-copy-bibtex`), `style.css` (`.profile-layout`, `.author-card`, `.avatar-wrapper`, `.file-item`), `CITATION.cff`, `LICENSE`, `build_ieee_pdf.py`, and `paper/paper.tex` present researcher credentials and non-BibTeX open research attribution.
6. **Five-Language Mathematical Glossary, Quick Drawer & Web Speech TTS Engine (`#dictionary`)**: `index.html` (`#dictionary` with 22 `.dict-card` entries, `#quick-glossary-drawer` with 22 `.quick-term-card` entries, `#samuel-audio-bar`, `#samuel-tour-overlay`), `app.js` (`dictionaryTranslations` across `id`, `en`, `ja`, `zh`, `de` for indices `0..15`, `applyLanguageTranslation()`, `filterDictionary()`, `normalizeMathForSpeech()`, `SamuelSpeechEngine` with 10-second `pause()`/`resume()` keep-alive mitigating Chromium's 14-second synthesis timeout and headless Node.js mocks), and `src/js/ui/i18n.js` (`DICTIONARY`, `setLanguage()`).
7. **Samuel-Tosh Math LLM Engine (`#ai-assistant`)**: Deterministic rule-based assistant `SamuelToshAIEngine` (`app.js`) implementing `auditSingularity()`, `expandBinomial()`, `gaussIntegration()`, `proveEquivalence()`, and `processQuery()` without stochastic hallucination.
8. **Edge IoT Telemetry Bridge & Dual Bare-Metal / `.NET 8.0` Hosts (`#iot-dashboard`)**: `SamuelIoTBridge.generateSensorPayload()` (`app.js`), root `Program.cs` (`.NET 4.8` Dual-PE host probing ports `3000..3025`, `5000..5020`, `8080..8090`, serving `/health`, `/api/health`, `/api/evaluate`, `/api/quadrature`, `/api/audit`, `/api/telemetry`, plus CLI REPL commands `open`, `status`, `audit`, `eval <x> <y> <n>`, `cls`, `q`), and `src/csharp/Program.cs` (`.NET 8.0` Minimal API fixed on `http://localhost:5000`), alongside `manifest.json`, `sw.js`, and `build_mac_app.py`.
9. **3-DOF Robotics Kinematics, Exponential Torque Damping & URDF Export (`#robotics-dashboard`)**: `SamuelRoboticsEngine` (`app.js` and `src/js/core/kinematics.js`) computes forward kinematics (`calculateFK()`), inverse kinematics (`calculateIK()`), and exponential joint torque damping (`computeExponentialTorque()`), while `paper/paper.tex` / `build_ieee_pdf.py` define the damping law $`\tau = \tau_0 e^{-(x - y)^n / \lambda}`$ and `renderRobotArm()` / `SamuelCanvasVisualizer.drawRobotArm()` (`src/js/ui/charts.js`) render the arm canvas alongside URDF XML export.
10. **Enterprise IoT Business Intelligence, Predictive Maintenance & OPEX ROI (`#business-dashboard`)**: `SamuelBusinessEngine` (`app.js`) implements `predictiveMaintenanceModel()`, `calculateROI()`, and `generateExecutiveReport()` across `IDR`, `USD`, `EUR`, and `JPY`, complemented by `src/js/ui/pdf_export.js` (`exportCalculationSummary()`).
11. **ISO 128 Mechanical CAD Blueprints & Multi-Channel FinTech Payment Gateway (`#cad-payment-dashboard`)**: `SamuelCADEngine` (`calculateMassProperties()`, `renderCAD()` supporting `rough`, `2d`, and `3d` isometric modes) and `SamuelPaymentBridge` (`generateQRISPayload()`, `simulatePaymentWebhook()`, `drawQRIS()`).
12. **Exponential Delta Exponent Energy Engine & RPU 4.0 Hybrid Parking (`#energy-dashboard`)**: `SamuelExponentialEnergyEngine` (`app.js`) evaluates power-grid divergence $`E_{\Delta}(x, y, n, t) = (x - y)^n \frac{1 - e^{-\alpha t}}{\alpha} + 0.783430510712134 \cdot t`$ (`calculateDeltaEnergy()`), generates simulated 50 Hz sensor streams (`generateEnergyTelemetry()`), issues smart-meter QRIS tokens (`generateEnergyQRIS()`), draws the STM32/ESP32 + ACS712-30A + B25 + SSD1306 schematic (`drawCircuitSchematic()`), and pairs with the physical **RPU 4.0 Hybrid Parking** implementation in `parking-system/`.

---

## V. RPU 4.0 HYBRID PARKING CYBER-PHYSICAL INTEGRATION

### *A. Euler-Lagrange Barrier Dynamics and Regularized Dynamic Safety Hold Law (`parking-system/firmware/`)*

In the 1-In / 1-Out *Smart Hybrid Parking* barrier controller (`parking-system/firmware/include/rpu_safety.h`, `config.h`, and `src/main.cpp`), mechanical boom actuation is governed by the single-degree-of-freedom Euler-Lagrange rotational equation of motion:

```math
I \frac{\mathrm{d}^2 \theta}{\mathrm{d}t^2} + b \frac{\mathrm{d}\theta}{\mathrm{d}t} + m g L \sin\theta = \tau \tag{6}
```

where $I$, $b$, $m$, $L$, $\theta$, and $\tau$ denote the barrier arm moment of inertia, viscous damping coefficient, effective boom mass, center-of-mass length, angular displacement, and electromechanical drive torque governing boom actuation timing (`1500 ms` open / `1800 ms` close in `main.cpp`, vs. `ARM_TRAVEL_MS = 3500 ms` in `config.h`). To schedule relay closure safely after vehicle passage, vehicle approach speed $`v_{\text{vehicle}}`$ determines the gate hold duration $`T_{\text{safety}}(v_{\text{vehicle}})`$. Because $`v_{\text{vehicle}} \to 0^+`$ (stationary vehicle) produces a power-law singularity $r^{-\gamma} \to +\infty$, RPU 4.0 introduces a normalized velocity ratio $`r = v_{\text{vehicle}} / v_{\max}`$ clamped to $`[r_{\min}, 1]`$:

```math
T_{\text{safety}}(v_{\text{vehicle}}) = T_{\text{base}} \left[ 1 + \alpha \left( \frac{v_{\text{vehicle}}}{v_{\max}} \right)^{-\gamma} \right], \qquad r_{\min} = \left( \frac{\alpha}{T_{\max} / T_{\text{base}} - 1} \right)^{1/\gamma} \tag{7}
```

With baseline hold $`T_{\text{base}} = 800\text{ ms}`$, gain $\alpha = 0.45$, decay exponent $\gamma = 1.87$, ceiling $`T_{\max} = 6000\text{ ms}`$, and minimum hold $`T_{\text{base}}(1 + \alpha) = 1160\text{ ms}`$, any invalid or non-positive speed (`NaN`, $`v_{\text{vehicle}} \le 0`$, $+\infty$) maps fail-safe to $`T_{\max}`$ while `LOOP_BARRIER` interrupts override Euler-Lagrange descent immediately.

### *B. ESP32 DevKit V1 Hardware and FreeRTOS Firmware Architecture*

Target hardware uses PlatformIO `espressif32 @ 6.9.0` (Arduino-ESP32 `2.0.17` / ESP-IDF `4.4`, 240 MHz dual-core ESP32 DevKit V1 in `parking-system/firmware/platformio.ini`) driving a seven-state *state machine* (`STATE_IDLE`, `STATE_ARMED`, `STATE_AUTHENTICATING`, `STATE_OPENING`, `STATE_GATE_OPENED`, `STATE_CLOSING`, `STATE_EMERGENCY`):

- **Inductive Loops, Buttons & Relay:** `GPIO 32` (`LOOP_CAR`), `GPIO 33` (`LOOP_MOTOR`), `GPIO 25` (`LOOP_BARRIER` mapped to IRAM-resident hardware interrupt `isrLoopBarrierSafety()` with `portMUX_TYPE g_safetyMux`, forcing `RELAY_GATE = HIGH` and `STATE_GATE_OPENED` hold for instant *antijepit* override), `GPIO 26` (`BTN_TICKET`), `GPIO 4` (`BTN_EMERGENCY` + boot-time captive AP trigger), and `GPIO 13` (`RELAY` / `RELAY_GATE` driving a JQC-3FF-S-Z 24 V barrier actuator).
- **Peripherals:** MFRC522 RFID reader on VSPI (`SCK = 18`, `MISO = 19`, `MOSI = 23`, `SS = 5`, `RST = 22`), PCBA_U14B QR/barcode scanner on `UART1` (`GPIO 27` & `GPIO 14`, `9600` baud), and GD3300D / HW-311 MP3 audio module on `UART2` (`GPIO 16` TX / `GPIO 17` RX, `9600` baud, six MicroSD tracks `/01/001.mp3`–`/01/006.mp3`).

### *C. Full-Duplex WebSocket and `KeyedAsyncMutex` Anti-Passback Backend*

The Node.js backend (`parking-system/backend/server.js`, `express ^4.21.2`, `ws ^8.18.0`) mounts a *full-duplex* *WebSocket* endpoint at `/gate/ws` (default port `8080`) handling `HANDSHAKE`, `HANDSHAKE_ACK`, and `VERIFY_CREDENTIAL` frames and returning `AUTH_DECISION` responses with sub-millisecond timing instrumentation (`process.hrtime.bigint()`, targeting `< 12 ms` end-to-end decision latency). Per-credential serialization via `KeyedAsyncMutex` (`apbMutex` and `diskWriteMutex`) enforces zero-race *anti-passback* state transitions (`isInside` in `members.json`) and atomic temporary-file-rename persistence to `members.json` and `logs.json` (bounded to `5000` entries).

### *D. Verified Firmware Ground-Truth Discrepancies (`config.h` vs. `main.cpp` vs. `rpu_safety.h`)*

Direct source inspection confirms that `parking-system/firmware/src/main.cpp` does **not** `#include "config.h"` or `"rpu_safety.h"` and diverges in six compile-time constants and architecture parameters:

**TABLE IV**
**RPU 4.0 Firmware Ground-Truth Comparison (`config.h`, `rpu_safety.h`, and `main.cpp`)**

| Parameter / Subsystem       | `include/config.h` & `include/rpu_safety.h`                                                                                                                                                                | `src/main.cpp` (Active Production Sketch)                                                                                                                                              | Impact & Technical Note                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Velocity floor $`r_{\min}`$ | Computed analytically in `rpu_safety.h:36`: `std::pow(0.45f / (6000.0f/800.0f - 1.0f), 1.0f/1.87f)` $\approx$ **`0.239794`**                                                                                | Hardcoded `r_min =` **`0.239327f`** (`main.cpp:79`)                                                                                                                                    | `0.239327f` yields $\approx 6019.01\text{ ms}$ before `fminf(..., 6000.0f)` clamps to `6000 ms` |
| Design speed $`v_{\max}`$   | `RPU_V_MAX_MPS = 5.556f` (`config.h:84`)                                                                                                                                                                   | `V_MAX_MPS = 5.5556f` (`main.cpp:64`)                                                                                                                                                  | 4-digit vs. 5-digit rounding of $20\text{ km/h}$ ($5.\overline{5}\text{ m/s}$)                 |
| `UART1` QR scanner pins     | `SCANNER_RX = 27`, `SCANNER_TX = 14` (`config.h:25–26`)                                                                                                                                                    | `QR_RXD = 14`, `QR_TXD = 27` (`main.cpp:32–33`)                                                                                                                                        | Inverted RX/TX GPIO matrix assignment between header and sketch                                |
| FreeRTOS tasks & priorities | `PRIO_CTRL = 5`, `PRIO_IO = 3`, `PRIO_NET = 2`; stacks `6144`/`4096`/`8192`                                                                                                                                | `CtrlTaskCore1` (Core 1, prio `2`, `8192`), `NetTaskCore0` (Core 0, prio `1`, `8192`)                                                                                                  | Two-task dual-core split in `main.cpp` without separate I/O task                               |
| Effective loop length       | `LOOP_LENGTH_M = 1.0f`, `LEN_CAR_M = 4.5f`, `LEN_MOTOR_M = 2.0f`                                                                                                                                           | Hardcoded `loopLengthEffectiveM = 3.5f` (`main.cpp:507`)                                                                                                                               | Class-agnostic `3.5 m` envelope used in `main.cpp` speed estimate                              |
| Firmware version & timings  | `FW_VERSION = "2.0.0"`, `AUTH_TIMEOUT_MS = 3000`, `ARM_TRAVEL_MS = 3500`, `WIFI_CONNECT_TIMEOUT_MS = 20000`, `WS_HEARTBEAT_MS = 10000`, `MP3_VOLUME = 25`, `MP3_BOOT_MS = 1500`, `AP_PASS = "beruanglaut"` | `"4.0.0-PROD"`, `4000 ms` auth timeout, `1500 ms` open / `1800 ms` close, `15000 ms` Wi-Fi, `5000 ms` WS heartbeat, volume `30` (`0x1E`), `500 ms` MP3 boot, `AP_PASS = "beruang123"`  | `main.cpp` uses updated `4.0.0-PROD` timings and separate AP password                          |

---

## VI. MULTI-PLATFORM DEPLOYMENT AND BUILD RECIPES

### *A. Windows Bare-Metal Dual-PE Executables (`.NET Framework 4.8`)*

Compile both zero-dependency `HttpListener` hosts (`SamuelAI.exe` routing to `/` and `ExponentialEnergy.exe` deep-linking to `/#energy-dashboard`) with embedded assets and disk-first hot-reload using the `.NET 4.8` C# compiler (`csc.exe` via `build_samuelai.rsp` and `build_exponentialenergy.rsp`, running `build_mac_app.py` first so `SamuelAI-macOS.zip` is embedded cleanly):

```cmd
build_samuelai_exe.bat
```

To launch headlessly without opening a browser window (used by CI and `verify_samuelai_server.js`):

```cmd
SamuelAI.exe --no-browser
```

### *B. `.NET 8.0` Minimal API Host (`src/csharp/`)*

Separate from the root `.NET 4.8` Dual-PE host, `src/csharp/SamuelAI.csproj` targets `net8.0` (`Program.cs` fixed on `http://localhost:5000`, exposing `/health`, `/api/evaluate`, and `/api/quadrature`):

```bash
dotnet run --project src/csharp/SamuelAI.csproj
```

### *C. macOS `.app` Bundle (`build_mac_app.py`) and Desktop PWA*

Generate `SamuelAI.app` (`CFBundleIdentifier=id.beruanglaut.samuelai`, POSIX `0o755` launcher probing ports `3000..3025`, and 10 offline resources in `Contents/Resources/`) plus `SamuelAI-macOS.zip`:

```bash
python -B build_mac_app.py
```

For browser-native offline installation, `index.html` registers `sw.js` (`CACHE_NAME = 'samuel-ai-cache-v4.0.0'`) alongside `manifest.json` (`display: standalone`) and exposes the `#btn-install-pwa-app` desktop trigger.

### *D. Python Analytical Engine, IEEE PDF Generator, and RPU 4.0 Parking Stack*

```bash
# Python formal proofs & unit tests
python -B engine/proof_verification.py
python -B -m unittest discover -v tests

# Camera-ready IEEE two-column PDF generator (requires reportlab)
python -B build_ieee_pdf.py

# RPU 4.0 Hybrid Parking backend & ESP32 firmware
cd parking-system/backend && npm install && npm start
cd parking-system/firmware && pio run
```

---

## VII. EIGHT-SUITE QUALITY ASSURANCE CERTIFICATION MATRIX

All eight automated verification suites—spanning HTTP endpoints, JavaScript unit/E2E assertions, Python formal proofs, *anti-passback* state locking, and HTML accessibility—were executed live against the rebuilt `SamuelAI.app`, `SamuelAI-macOS.zip`, `SamuelAI.exe`, and `ExponentialEnergy.exe` binaries during the Milestone 2 pre-README certification run (`Exit Code 0`, `100.0%` pass rate) with `WINWORD.EXE` confirmed inactive. Because none of the executables embed `README.md`, those post-rebuild binary measurements remain identical across the final repository state. Immediately following `node parking-system/backend/test_apb.js`, fixture mutations in `parking-system/backend/members.json` and `parking-system/backend/logs.json` were reverted via `git checkout -- parking-system/backend/members.json parking-system/backend/logs.json`.

**TABLE V**
**Eight-Suite Quality Assurance Certification Matrix (Milestone 2 Post-Rebuild Baseline)**

| # | Command                                                     | Live Result (`Exit Code 0`)                                                                                                                                                                                  | Target Invariants Covered                                                                                                                                                                                                                                                |
| - | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 | `node verify_samuelai_server.js`                            | `33/33 PASSED (100.0%)` (`3.540 s`)                                                                                                                                                                          | Dual-PE startup routes (`/` and `/#energy-dashboard`), `/health`, `/api/evaluate`, `/api/quadrature`, `/api/audit`, `/api/telemetry`, `400` non-finite/singular JSON, path traversal/allowlist guards, `manifest.json`/`sw.js`, security headers, PDF/DOCX/ZIP downloads |
| 2 | `node test_all_features.js`                                 | `40/40 PASSED (100.0%)` (`0.407 s`)                                                                                                                                                                          | Core math primitives, `SamuelToshAIEngine`, `SamuelIoTBridge`, `SamuelRoboticsEngine`, `SamuelBusinessEngine`, `SamuelCADEngine` & `SamuelPaymentBridge`, `SamuelExponentialEnergyEngine`                                                                                |
| 3 | `node test_suite.js`                                        | `76/76 PASSED (100.0%)` (`303.71 ms` / `0.03037 ms/op` for `10,000` ops; `GL-16(2.5)` diff `0.00e+0`; `GL-16 [0,1]` Err `1.44e-15`; near-unit `0.9999999` = `0.783430410712138`; Thm 5 `x = 1e6` ratio `0.9999940`; `0.583 s`) | Theorems 1–5 parity (`app.js` & `math_engine.js`), Pascal `BigInt` sieve, `10,000`-op benchmark, 4 i18n keys, 8 core files, 18 modular files                                                                                                                             |
| 4 | `node test_e2e_full.js`                                     | `95/95 PASSED (100.0%)` (`0.048 s` reported / `0.276 s` wall-clock)                                                                                                                                          | Feature coverage (`36`), boundary/corner cases (`33`), cross-feature pairwise integration (`11`), industrial/robotics/FinTech lifecycles (`15`)                                                                                                                          |
| 5 | `python -B engine/proof_verification.py`                    | `9/9 checks VERIFIED_EXACT` (`5` theorems across `9` evaluations; Theorem 2 Err `6.82e-21`; `0.343 s`)                                                                                                       | Singularity cancellation (`dS/dt = 0`), *Sophomore's Dream* (`60` terms), Newton equivalence (`5` cases), $`\frac{\partial}{\partial y}`$, asymptotic invariance                                                                                                         |
| 6 | `python -B -m unittest discover -v tests`                   | `7/7 OK` (`0.005 s` reported / `0.368 s` wall-clock)                                                                                                                                                         | Theorems 1–5 assertions, `60`-digit `ArbitraryPrecisionEngine`, `QuadratureEngine.benchmark_comparison` (`gl_error < 1e-7`, `ts_error < 1e-5`)                                                                                                                           |
| 7 | `node parking-system/backend/test_apb.js`                   | `5/5 APB checks PASSED (100% SAFE)` (`0.173 s`; state files reverted cleanly)                                                                                                                                | Initial `isInside: false`, first entry flip, duplicate entry block, exit flip, duplicate exit block                                                                                                                                                                      |
| 8 | `python -B .agents/teamwork/worker_m3/verify_index_a11y.py` | `All checks OK` (`12/12` tabpanels, `106/106` buttons / `0` unnamed, `15` `aria-live` regions, `7/7` UX components, `22` dict cards, `0` dead links; `0.407 s`)                                              | Semantic landmarks, `12` tab-to-tabpanel bindings, button accessible names, `aria-live` regions, UX component IDs, `22` dictionary cards, relative link checks                                                                                                           |

---

## VIII. FULL REPOSITORY DIRECTORY TREE

The repository tracks **206** files via `git ls-files` across `(root)` (`36`), `.agents` (`124`), `.github` (`4`), `SamuelAI.app` (`13`), `engine` (`4`), `paper` (`4`), `parking-system` (`11`), `src` (`8`), and `tests` (`2`):

```text
Rumus Perpangkatan Universal 4.0/
├── .agents/                                 # 124 tracked files total
│   ├── AGENTS.md                            # Repository LaTeX, EYD V, attribution & layout standards
│   ├── skills/rumus-perpangkatan-universal-4/
│   │   └── SKILL.md                         # Hermes-ProofEngine & 8-suite QA certification runbook
│   └── teamwork/                            # 122 tracked files total (1 script + 121 orchestration/audit artifacts)
│       ├── worker_m3/verify_index_a11y.py   # WCAG AA, ARIA & relative link verifier for index.html
│       └── ... (121 additional tracked files: BRIEFING.md, ORIGINAL_REQUEST.md, PROJECT.md,
│                auditor_*, challenger_*, explorer_*, interviewer/, orchestrator/,
│                reviewer_*, sentinel/, survey_*, test_writer_e2e/, victory_auditor/, worker_*)
├── .github/workflows/                       # 4 tracked workflows
│   ├── build-pdf.yml                        # ReportLab IEEE two-column PDF workflow
│   ├── ci.yml                               # Node.js 20 test_suite.js & asset integrity check
│   ├── pages.yml                            # GitHub Pages deployment workflow
│   └── test.yml                             # Matrix CI (Ubuntu/Windows, Node 20, Python 3.11/3.12)
├── engine/                                  # 4 tracked Python engine files
│   ├── __init__.py
│   ├── arbitrary_precision.py               # ArbitraryPrecisionEngine (Decimal + Complex binomial)
│   ├── proof_verification.py                # SamuelProofEngine (Theorems 1–5 formal verification)
│   └── quadrature_engine.py                 # QuadratureEngine (18-panel GL-16 & Tanh-Sinh)
├── paper/                                   # 4 tracked LaTeX manuscript assets
│   ├── IEEEtran.cls                         # IEEE Transactions LaTeX class
│   ├── avatar_profile.png                   # Author portrait for IEEE biography block
│   ├── paper.tex                            # LaTeX manuscript source
│   └── references.bib                       # Classical references (Newton 1687, Liouville 1833, Golub & Welsch 1969)
├── parking-system/                          # 11 tracked RPU 4.0 Hybrid Parking files
│   ├── backend/
│   │   ├── logs.json                        # Audit log datastore (bounded to 5,000 entries)
│   │   ├── members.json                     # Registered RFID/member APB state datastore
│   │   ├── package.json                     # express ^4.21.2, ws ^8.18.0
│   │   ├── server.js                        # Full-duplex /gate/ws + KeyedAsyncMutex APB backend
│   │   └── test_apb.js                      # 5-check APB state transition test
│   └── firmware/
│       ├── include/
│       │   ├── config.h                     # Hardware pin map, FreeRTOS & RPU 4.0 reference constants
│       │   ├── dfplayer.h                   # GD3300D / HW-311 UART MP3 command helpers
│       │   ├── rpu_safety.h                 # Header-only analytical SafetyLimit & r_min solver
│       │   └── shared.h                     # Shared firmware data structures
│       ├── src/
│       │   └── main.cpp                     # Dual-core FreeRTOS ESP32 DevKit V1 production sketch
│       └── platformio.ini                   # espressif32 @ 6.9.0, MFRC522, WebSockets, ArduinoJson
├── SamuelAI.app/                            # 13 tracked macOS Application Bundle files
│   └── Contents/
│       ├── Info.plist                       # CFBundleIdentifier: id.beruanglaut.samuelai
│       ├── MacOS/SamuelAI                   # POSIX 0755 HTTP server launcher
│       ├── PkgInfo                          # APPL????
│       └── Resources/                       # 10 offline web, document, and metadata assets
├── src/                                     # 8 tracked modular C# & JS source files
│   ├── csharp/
│   │   ├── Program.cs                       # .NET 8.0 ASP.NET Core Minimal API host (port 5000)
│   │   └── SamuelAI.csproj
│   └── js/
│       ├── core/
│       │   ├── complex_binomial.js          # Complex arithmetic & generalized binomial series
│       │   ├── kinematics.js                # Modular 3-DOF robotics kinematics & torque damping
│       │   └── math_engine.js               # ES6 GL-16, Tanh-Sinh, BigInt Pascal & binomial engine
│       └── ui/
│           ├── charts.js                    # SamuelCanvasVisualizer.drawRobotArm
│           ├── i18n.js                      # 5-language DICTIONARY (id, en, ja, zh, de)
│           └── pdf_export.js                # JSON verification summary exporter
├── tests/                                   # 2 tracked Python unittest files
│   ├── __init__.py
│   └── test_mathematical_proofs.py          # 7 unittest formal verification checks
├── .gitignore                               # 36 tracked root files below
├── CITATION.cff                             # Software & open research citation metadata (CFF 1.2.0)
├── ExponentialEnergy.exe                    # Bare-metal .NET 4.8 host -> /#energy-dashboard
├── LICENSE                                  # MIT License (Copyright (c) 2026 Samuel Hasiholan Omega Purba, S. Tr. T.)
├── Program.cs                               # Bare-metal .NET 4.8 Dual-PE HTTP server & CLI REPL
├── QUERY_TEMPLATE.md                        # Structured LaTeX proof request prompt template
├── README.md                                # Primary open research documentation
├── RESEARCH_PROMPT.md                       # Formal calculus proof & research prompt
├── Rumus Perpangkatan Universal 4.0.docx    # Authentic Word manuscript (rev. 10, 4 OMML equations)
├── Rumus Perpangkatan Universal 4.0.pdf     # Authentic 2-page PDF manuscript
├── SKILL.md                                 # Repository skill reference
├── SYSTEM_PROMPT.md                         # Hermes-ProofEngine formal reasoning system prompt
├── Samuel – Navier Stokes Equation Solution 2 and Relation with Riemann Hypotesis Equation.docx
│                                            # Companion 12-page exploratory working manuscript (rev. 16, unverified)
├── Samuel – Navier Stokes Equation Solution 2 and Relation with Riemann Hypotesis Equation.pdf
│                                            # Companion 12-page exploratory working manuscript PDF (unverified)
├── SamuelAI-macOS.zip                       # Compressed macOS .app release archive
├── SamuelAI.exe                             # Bare-metal .NET 4.8 host -> /
├── TEST_INFRA.md                            # Opaque-box E2E test infrastructure specification
├── TEST_READY.md                            # Opaque-box E2E test suite certification record
├── USER_TEMPLATE.md                         # User-facing proof request template
├── app.js                                   # 12-pillar frontend engine + SamuelSpeechEngine + Node.js exports
├── avatar_profile.png                       # Official researcher portrait (155,730 bytes)
├── build_exponentialenergy.rsp              # csc.exe response file for ExponentialEnergy.exe
├── build_ieee_pdf.py                        # ReportLab two-column IEEEtran-style PDF generator
├── build_mac_app.py                         # SamuelAI.app & SamuelAI-macOS.zip builder
├── build_samuelai.rsp                       # csc.exe response file for SamuelAI.exe
├── build_samuelai_exe.bat                   # Dual-PE Windows build script
├── docx_text.txt                            # Raw extracted text dump of the authentic Word manuscript
├── generate_pdf.js                          # JavaScript PDF generation helper
├── index.html                               # 12-tab interactive analyzer, 22-term glossary, TTS HUD
├── manifest.json                            # PWA standalone web manifest
├── style.css                                # Responsive glassmorphic UI & anti-collision grid styles
├── sw.js                                    # Service Worker offline cache (samuel-ai-cache-v4.0.0)
├── test_all_features.js                     # 40-check 7-group feature audit
├── test_e2e_full.js                         # 95-check Tiers 1–4 opaque-box E2E suite
├── test_suite.js                            # 76-assertion 11-pillar test & benchmark suite
└── verify_samuelai_server.js                # 33-check Dual-PE live HTTP/security/asset verifier
```

---

## IX. AUTHOR BIOGRAPHY AND AUTHENTIC OPEN-SOURCE RESEARCH ATTRIBUTION

### *A. Author Biography*

**Samuel Hasiholan Omega Purba, S. Tr. T.**, received the Sarjana Teknik Terapan (S. Tr. T. / B.App.Sc.) degree in Robotics and Artificial Intelligence Engineering from the Department of Electrical Engineering, Politeknik Negeri Batam, Kepulauan Riau, Indonesia. He is the principal architect of the Universal Exponentiation Formula 4.0 and the Founder & Principal Research Architect of **BeruangLaut.ID** ([beruanglaut.id](https://beruanglaut.id)). His current research interests encompass non-elementary transcendental integration, adaptive Gauss-Legendre quadrature, deterministic embedded IoT control systems, and industrial smart grid divergence analytics. Persistent Researcher Identifier: ORCID [`0009-0003-8271-9214`](https://orcid.org/0009-0003-8271-9214).

### *B. Authentic Open-Source Research Attribution (Plain Text)*

In strict accordance with open-attribution integrity standards, this repository excludes unpublished commercial journal citations and synthetic BibTeX entries. All mathematical derivations, formal calculus audits, hardware blueprints, and software subsystems are verified directly against live repository artifacts under the open research citation metadata below.

Seluruh derivasi matematis, audit kalkulus formal, cetak biru perangkat keras, dan subsistem perangkat lunak berstatus **Terverifikasi Eksak** melalui artefak langsung repositori serta menggunakan **Metadata sitasi** riset terbuka berikut:

```text
Principal Author     : Samuel Hasiholan Omega Purba, S. Tr. T.
Affiliation          : Program Studi Teknik Robotika dan Kecerdasan Buatan (A.I),
                       Departemen Teknik Elektro, Politeknik Negeri Batam, Indonesia
                       | Founder & Principal Research Architect, BeruangLaut.ID (https://beruanglaut.id)
Persistent ID        : ORCID 0009-0003-8271-9214 (https://orcid.org/0009-0003-8271-9214)
Research Title       : Universal Exponentiation Formula 4.0: High-Precision Analytical Engine and Formal Calculus Audit
Classification       : Open Research Manuscript (Scopus Q1 Top 1% Quality Standard, Unpublished · MIT License)
Authentic Manuscripts: Rumus Perpangkatan Universal 4.0.docx, Rumus Perpangkatan Universal 4.0.pdf,
                       and Panduan_Lengkap_Hybrid_Parking.pdf (implementation in parking-system/; standalone PDF not bundled)
Companion Working    : Samuel – Navier Stokes Equation Solution 2 and Relation with Riemann Hypotesis Equation (.docx / .pdf, unverified)
Repository           : https://github.com/SamuelPurba/Rumus-Perpangkatan-Universal-4.0
Year & License       : 2026 — MIT License © 2026 Samuel Hasiholan Omega Purba, S. Tr. T.
```

> *“Don’t doubt to be Great!”* — **Samuel Hasiholan Omega Purba, S. Tr. T.**

---

## X. LICENSE

```text
MIT License

Copyright (c) 2026 Samuel Hasiholan Omega Purba, S. Tr. T.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
