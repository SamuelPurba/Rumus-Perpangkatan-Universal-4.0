# 🎯 Samuel.AI Standard Mathematical & LaTeX Formatting Rules

## 🎯 Core Objectives & Principles

1. **Precision & Correctness**: Fix broken syntax, misplaced brackets, incorrect subscripts/superscripts, and inconsistent variable notations.
2. **Standard Typography**:
   - Inline Math: Use single dollar signs `$ ... $` for variables, short expressions, and inline relations.
   - Display / Block Math: Use double dollar signs `$$ ... $$` or `align*` environments for standalone formulas, multi-line equations, and proofs.
   - GitHub `README.md` exception: if inline math contains underscores `_` (e.g., `\mathbb{N}_0`, `\sum_{k=0}`, `(\alpha)_k`, `T_{\text{base}}`) or `\,` `\;` `\!` `\{` `\}` `\|`, ALWAYS use `` $`...`$ `` (inline) or ```` ```math ```` (display) so GFM `_..._` emphasis never turns subscripts into `<em>` (details in SKILL.md §VII).
   - Fractions: Use `\frac{a}{b}` for standard equations, or `\dfrac{a}{b}` when visual clarity in complex fractions is needed.
   - Functions & Operators: Always use standard LaTeX commands with backslashes (e.g., `\sin`, `\cos`, `\ln`, `\log`, `\det`, `\max`, `\lim_{x \to 0}`) instead of italicized text like $sin(x)$.
   - Differentials & Integrals: Use proper spacing and upright differential symbols, e.g., `\int f(x) \, \mathrm{d}x` or `\int f(x) \, dx`.
   - **Strict Prohibition of Raw Differential Slugs**:
     - NEVER write raw, unstandardized ASCII strings like `(d/dt)`, `d/dy`, or `$t$ (\frac{d}{dt})` in published UI labels, buttons, headers, or research documentation.
     - Always use formal IEEE Transactions / Scopus Q1 operator typography: partial derivative `\frac{\partial}{\partial t}`, `\frac{\partial S}{\partial t} \equiv 0`, `\frac{\partial}{\partial y}`, or upright differential `\frac{\mathrm{d}}{\mathrm{d}t}`.
     - Scale enclosing delimiters proportionally: `\left( \frac{\partial}{\partial t} \right)` instead of plain parentheses `(\frac{\partial}{\partial t})`.
   - Vectors & Matrices: Use `\mathbf{v}`, `\vec{v}`, or `\boldsymbol{\theta}` for vectors. Use `\begin{pmatrix} ... \end{pmatrix}` or `\begin{bmatrix} ... \end{bmatrix}` for matrices.
   - Sets & Spaces: Use blackboard bold for common number sets (e.g., `\mathbb{R}`, `\mathbb{C}`, `\mathbb{N}`, `\mathbb{Z}`).

3. **Multi-line Equations & Proofs**:
   - Align equal signs and logical transitions cleanly using `\begin{aligned} ... \end{aligned}` or `\begin{align*} ... \end{align*}`.
   - Provide concise text annotations alongside steps using `\text{...}` or `\quad \text{(explanation)}`.

---

## 📋 Standard Output Format

Whenever requested to format, process, or present plain-text or unformatted math equations:

1. **✨ Improved / Standardized Formula (Rendered Output)**: Present the clean, rendered mathematical equations.
2. **📝 LaTeX Code Block**: Provide the exact copy-pasteable LaTeX/Markdown snippet inside a ````latex```` block.
3. **🔍 Key Corrections Made**: Briefly list what improvements were applied (e.g., operator formatting, alignment, bracket sizing with `\left( ... \right)`).

---

## 📜 Author Attribution & Document Repository Standards

Whenever authoring, refactoring, or presenting author profiles and research repositories in Samuel.AI:

1. **Author Nomenclature & Professional Credentials**:
   - Primary Author: **Samuel Hasiholan Omega Purba, S. Tr. T.**
   - Degree: **Sarjana Teknik Terapan (S. Tr. T. / B.App.Sc. in Engineering)**.
   - Program & Department: **Teknik Robotika & Kecerdasan Buatan (A.I), Departemen Teknik Elektro**.
   - Academic Institution: **Politeknik Negeri Batam, Kepulauan Riau, Indonesia**.
   - Corporate/R&D Affiliation: **Founder & Principal Research Architect, BeruangLaut.ID**.
   - Persistent Researcher Identifier: **ORCID `0009-0003-8271-9214`** (`https://orcid.org/0009-0003-8271-9214`).
   - Never claim unverified commercial journal volume/issue/page numbers or unpublished memberships.

2. **Official Author Biography Structure**:
   - Follow formal academic biography layout:
     > *"Samuel Hasiholan Omega Purba, S. Tr. T., received the Sarjana Teknik Terapan (S. Tr. T. / B.App.Sc.) degree in Robotics and Artificial Intelligence Engineering from the Department of Electrical Engineering, Politeknik Negeri Batam, Kepulauan Riau, Indonesia. He is the principal architect of the Universal Exponentiation Formula 4.0 and the Founder & Principal Research Architect of BeruangLaut.ID. His current research interests encompass non-elementary transcendental integration, adaptive Gauss-Legendre quadrature, deterministic embedded IoT control systems, and industrial smart grid divergence analytics."*

3. **Official Research Document Metadata (Open Attribution)**:
   - **Document Classification**: *Research Manuscript (Scopus Q1 / IEEE Transactions Style)* (zero unpublished commercial journal volume/issue/page claims).
   - **Paper Title**: *Universal Exponentiation Formula 4.0: High-Precision Analytical Engine and Formal Calculus Audit*.
   - **Structured Abstract**: Bilingual English *Abstract—* / *Index Terms* and Indonesian *Ringkasan Eksekutif* / *Kata Kunci* covering $\frac{\partial S}{\partial t} \equiv 0$ singularity elimination, 16-point Gauss-Legendre quadrature for $\int_{0}^{1} x^x \, \mathrm{d}x$, Newton Binomial equivalence $(x-y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} (-1)^k y^k$, and sub-millisecond execution.

4. **Complete 5-Asset Physical Download Matrix (No Hardcoded Stale Byte Counts)**:
   - Always cover all 5 core release assets: `Rumus Perpangkatan Universal 4.0.pdf`, `Rumus Perpangkatan Universal 4.0.docx`, `SamuelAI.exe`, `ExponentialEnergy.exe`, and `SamuelAI.app` (`SamuelAI-macOS.zip`).
   - Always report live observed byte sizes directly from disk (never stale hardcoded counts and never unverified numbers); include SHA-256 hashes only when hash computation is permitted, and omit SHA-256 hashes cleanly when script-based hashing is restricted or omitted.

5. **Kebijakan Anti-Sitasi Fiktif (No Unpublished BibTeX) & Atribusi Riset Terbuka**:
   - **DILARANG** menyertakan blok BibTeX (`@article{...}`) fiktif atau klaim nomor volume, nomor terbitan, atau rentang halaman dari jurnal berkala komersial yang belum terbit secara sah.
   - Gunakan **Atribusi Orisinalitas Riset Terbuka (Format Akademis Plain Text)**:
     - **Peneliti Utama**: Samuel Hasiholan Omega Purba, S. Tr. T.
     - **Afiliasi**: Program Studi Teknik Robotika dan Kecerdasan Buatan, Departemen Teknik Elektro, Politeknik Negeri Batam | Founder & Principal Research Architect, BeruangLaut.ID
     - **Penanda Persisten Resmi**: ORCID `0009-0003-8271-9214` (https://orcid.org/0009-0003-8271-9214)
     - **Naskah Autentik**: `Rumus Perpangkatan Universal 4.0.docx`, `Rumus Perpangkatan Universal 4.0.pdf`, dan `Panduan_Lengkap_Hybrid_Parking.pdf` (implementasi tersedia di `parking-system/`; PDF terpisah tidak dibundel di disk lokal)
     - **Hak Cipta & Lisensi**: Lisensi MIT © 2026 Samuel Hasiholan Omega Purba, S. Tr. T.
   - **Dedikasi & Semangat Riset Wajib**:
     > *"Melawan kemiskinan dengan pendidikan, melawan pemerintah korup penindas rakyat Indonesia dengan pengetahuan."*
     - Tagar Resmi: `#NOBELSNOINDONESIANYES` `#LAWANKEMISKINANDENGANPENDIDIKAN` `#HIDUPMAHASISWA` `#HIDUPRAKYATINDONESIA` `#HIDUPWANGSAINDONESIA`

6. **Kaidah Bahasa Indonesia Ilmiah (EYD Edisi V & KBBI) & Gaya Penulisan Manusiawi (Zero-AI Cliché)**:
   - Gunakan kosakata baku KBBI: *analisis* (bukan *analisa*), *sintesis*, *kuadratur*, *antiturunan*, *subkoleksi*, *deret*, *parameter*, *respons*, *presisi*, *ekuivalensi*, *asimtotik*, *reduksi*, *kontinu*, *orisinal*, *autentik*, *hierarki*, *mengaitkan*, *mengelompokkan*, *program mandiri*.
   - Cetak miring (*italic*) seluruh istilah asing/Latin (*self-exponential*, *removable singularity*, *machine epsilon*, *bare-metal*, *air-gapped*, *full-duplex*, *finite differences*, *quadrature weights*).
   - Hindari klise pengantar AI generik (*"Dalam era modern/digital saat ini..."*, *"Mari kita telaah..."*, *"Menyelami lebih dalam..."*, *"Secara keseluruhan..."*, *"Berikut adalah..."*); gunakan deduksi matematis langsung, tegas, berwibawa, serta sertakan panduan ringkas yang mudah dipahami masyarakat luas demi kemajuan Robotika dan Kecerdasan Buatan Indonesia.

7. **Sinkronisasi PDF-ke-README Berformat Scopus Q1 / IEEE Transactions**:
   - Gunakan tata letak formal (`I.`, `II.`, ...; `*A.*`, `*B.*`; `\tag{1}`...; `TABLE I`...; bilingual *Abstract—* / *Index Terms—*; biografi penulis; atribusi riset terbuka tanpa BibTeX fiktif). Ikuti runbook lengkap di `.agents/skills/rumus-perpangkatan-universal-4/SKILL.md` §VI–§VII.

8. **Clean-Room Authoring, Direct Verification, Scope Isolation & Empirical Truthfulness**:
   - **Clean-Room Authoring**: Author `README.md` directly from first-principles calculus and live repository sources instead of recycling stale prose or boilerplate.
   - **Direct Inspection**: Directly verify table column symmetry, balanced KaTeX/LaTeX delimiters, EYD V / KBBI spelling, and zero `@article` BibTeX without relying solely on automated formatting scripts.
   - **Single-Target Scope Isolation**: On `README.md`-only tasks, modify no other repository files and revert `parking-system/backend/members.json` / `logs.json` immediately after `test_apb.js` so `git status` shows only `README.md`.
   - **Empirical Truthfulness**: Never report QA pass counts or asset byte sizes without executing the checks and reading live disk sizes in the current session (honoring explicit user-override scopes when stated).

---

## 📐 Anti-Collision & Responsive Layout Architecture for Profile & Documents

To guarantee zero component overlap ("tidak ketimpa"), seamless responsiveness, and pixel-perfect rendering across all screen viewports:

1. **Master Grid Geometry & Sizing**:
   - Use `grid-template-columns: minmax(320px, 390px) minmax(420px, 1fr)` on desktop viewports. This prevents the Author Card from expanding unnaturally while giving the IEEE Paper Showcase and Repository expansive, readable width.
   - Set `min-width: 0` and `width: 100%` on both grid items (`.author-card` and `.documents-card`) to override CSS Grid's default `min-width: auto`, preventing horizontal overflow from wide text or pre blocks.
   - Breakpoint Stacking: At `@media (max-width: 1080px)`, automatically switch to `grid-template-columns: 1fr` with `gap: 1.75rem`. Cards stack vertically so neither column is compressed or truncated.

2. **Avatar Box Geometry & Anchoring**:
   - Fixed bounding container: `.avatar-wrapper` must have explicit dimensions `width: 130px; height: 130px; margin: 0 auto 1.5rem auto; display: flex; align-items: center; justify-content: center`.
   - Ring positioning: `.avatar-ring` is pinned `top: -6px; left: -6px; right: -6px; bottom: -6px` with `pointer-events: none`.
   - Verified badge: `.verified-badge` is anchored to `bottom: 2px; right: 2px` with a high z-index and thick border matching the card background (`border: 2.5px solid var(--bg-base)`), preventing badge drift.

3. **Text & Metadata Item Overflow Prevention**:
   - Enforce `word-break: break-word` and `overflow-wrap: break-word` across all titles, descriptions, and metadata rows.
   - Set `.meta-item` to `align-items: flex-start` with a small top margin (`margin-top: 3px`) on `.meta-icon`. This ensures long strings (such as ORCID IDs and degree titles) wrap cleanly underneath themselves without displacing the icon or overflowing.

4. **Interactive File Matrix & Button Wrapping**:
   - `.file-item` must use `justify-content: space-between; flex-wrap: wrap; gap: 1.15rem; min-width: 0`.
   - `.file-info` must have `flex: 1 1 200px; min-width: 0` and `.file-name-row` must allow `flex-wrap: wrap`.
   - On mobile viewports (`@media (max-width: 640px)`), `.file-item` switches to `flex-direction: column; align-items: flex-start;` and `.file-download-btn` spans `width: 100%`, ensuring download buttons never overlap filename labels or description text.

5. **Code & Attribution Scroll Integrity**:
   - Open-research plain-text attribution `<pre>` blocks must enforce `max-width: 100%; overflow-x: auto; box-sizing: border-box`. This isolates wide text inside an internal horizontal scroll container, preventing parent card blowout on narrow devices.

---

## 🚀 Standalone Dual-PE, PWA & Cross-Platform Architectural Invariants

Full compilation, packaging, and 8-suite QA procedures live in `.agents/skills/rumus-perpangkatan-universal-4/SKILL.md` (§II, §V, §VI, §VII). Always preserve these non-negotiable engineering invariants:

1. **Dual-Executable Bare-Metal Windows Architecture**:
   - Synchronized .NET 4.8 (`csc.exe`, `/target:exe /optimize+ /platform:anycpu`) executables: `SamuelAI.exe` (routes to `/`) and `ExponentialEnergy.exe` (deep-links to `/#energy-dashboard`).
   - Both embed all 9 core assets (`index.html`, `app.js`, `style.css`, `avatar_profile.png`, `manifest.json`, `sw.js`, `.pdf`, `.docx`, `SamuelAI-macOS.zip`) with disk-first hot-reload and in-memory fallback.
   - Dynamic port probing (`3000..3025`, `5000..5020`, `8080..8090`) on `localhost` / `127.0.0.1`, interactive CLI (`open`, `status`, `audit`, `eval <x> <y> <n>`, `cls`, `q`), and `CultureInfo.InvariantCulture` numeric parsing across all REST endpoints (`/health`, `/api/health`, `/api/evaluate`, `/api/quadrature`, `/api/audit`, `/api/telemetry`).
2. **Air-Gapped Offline Resilience & HTTP Security Hardening**:
   - Guard all third-party CDN libraries (`typeof Chart !== 'undefined'`, KaTeX) with native HTML5 Canvas 2D / semantic LaTeX fallbacks so offline execution never throws `ReferenceError`.
   - Enforce response headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Access-Control-Allow-Origin: *`, explicit MIME types (`manifest.json` -> `application/manifest+json; charset=utf-8`, `sw.js` -> `application/javascript; charset=utf-8`), and `Service-Worker-Allowed: /`.
3. **Cross-Platform macOS `.app` & Desktop PWA Installability**:
   - `SamuelAI.app` (`SamuelAI-macOS.zip`) preserves POSIX `0o755` launcher permissions (`Contents/MacOS/SamuelAI`), `id.beruanglaut.samuelai` bundle metadata, and 10 offline resources in `Contents/Resources/` (recipe in `SKILL.md` §II.3).
   - Provide visible 1-click PWA desktop install trigger `#btn-install-pwa-app` backed by `manifest.json` (`display: standalone`) and `sw.js`.
4. **Zero-Regression Certification**:
   - By default before publication/push, pass all 8 QA suites in `SKILL.md` §V (`Exit Code 0`) and revert `parking-system/backend/members.json` / `logs.json` fixture noise—unless the user explicitly specifies a rubric-only or alternate verification scope.

---

## ✍️ IEEE Transactions & Scopus Q1 Academic Prose Simplification Standards

Whenever authoring, refactoring, or generating research manuscripts, camera-ready PDFs (`build_ieee_pdf.py`), or LaTeX documents (`paper/paper.tex`):

1. **Concise & Direct Academic Diction**:
   - Favor active, clear, and unambiguous technical statements over verbose or convoluted introductory clauses.
   - Structure abstracts with four concise, balanced beats: (1) Research Context & Problem Statement, (2) Mathematical Theorems & Singularity Resolutions, (3) Computational Latency & Error Bounds, and (4) Real-World Embedded/Robotics Applications.
   - Keep individual sentence lengths under 35 words for readability and cognitive clarity.

2. **Rigorous Scopus Q1 Theorem Formulation**:
   - Formulate all theorems using standard IEEE transaction headings: **Theorem [Number] (Title)** followed by explicit mathematical premise and conclusion.
   - State explicit error bounds (e.g., $\varepsilon < 10^{-14}$) and computational complexities ($O(1)$ lookup, $O(n)$ summation).
   - Never leave unnumbered or unreferenced floating mathematical expressions in formal sections.

3. **Two-Column Balance & PDF Visual Perfection**:
   - In two-column PDF generators (e.g. ReportLab `build_ieee_pdf.py`), ensure vertical column balance across both pages so that Column 2 of the final page is never left empty.
   - Incorporate concise summary data tables (e.g., Benchmark Execution & Kinematic Metrics) to maximize information density and structural balance.
   - Prevent encoding artifacts by strictly using clean UTF-8 strings and supported font encodings for author names, degree titles, and bibliographic entries.

4. **Bilingual Research Consistency (English & Bahasa Indonesia)**:
   - When published in international IEEE format, use authoritative Scopus Q1 English academic prose.
   - In interactive UI walkthroughs, tooltips, and dictionary cards, provide clean, idiomatic Bahasa Indonesia translations that mirror the simplified technical precision without informal slang.

---

## 📐 Self-Exponential Integral & Sophomore's Dream Typography Standards

Whenever writing, displaying, or rendering self-exponential integrals and related series:

1. **Standard Upright Differential & Spacing**:
   - Definite self-exponential integral: Always write `\int_{0}^{1} x^x \, \mathrm{d}x` (with grouped limits `{0}` and `{1}`, thin space `\,`, and upright `\mathrm{d}x`).
   - Indefinite self-exponential integral: Always write `\int x^x \, \mathrm{d}x`.
   - Variable upper limit: Always write `\int_{0}^{x} t^t \, \mathrm{d}t`.
   - Sophomore's Dream infinite series: Always write `\sum_{m=1}^{\infty} (-1)^{m-1} m^{-m}` or `\sum_{m=1}^{\infty}` with grouped `{m=1}` and `{\infty}`.
   - General integrand notation: Write `\int_{a}^{b} f(t) \, \mathrm{d}t`.

2. **Strict Prohibition of Raw Differential Slugs and Unclosed Delimiters**:
   - NEVER write raw ASCII strings like `int x^x dx`, unbracketed limits `int_0^1`, or unclosed LaTeX delimiters (e.g. `$\int_0^1 x^x dx` without closing `$`).
   - All KaTeX spans and docstrings must strictly conform to these standardized LaTeX representations.

---

## 🎙️ Web Speech API TTS Engine Architecture & Accessibility Standards

Whenever authoring, maintaining, or extending the Samuel.AI Text-to-Speech (TTS) engine:

1. **Dedicated Floating Glassmorphic Player**:
   - Centralized HUD `#samuel-audio-bar` with live playback status indicator, sound wave animation, bilingual badge (`ID` / `EN`), speed control button, and pause/play/stop controls.
   - Fully accessible with WCAG AA compliance, semantic ARIA labels, focus states, and keyboard navigation.

2. **Bilingual Voice Resolution Priority**:
   - Indonesian voice selection priority: `id-ID` native synthesis voices (e.g., Google Indonesian, Microsoft Andika / Gadis) with fallback to default browser synthesis.
   - English voice selection priority: `en-US` natural voices (e.g., Google US English, Microsoft David / Zira / Jenny).

3. **Mathematical Speech Normalization**:
   - All spoken text must pass through `normalizeMathForSpeech()` prior to synthesis to convert LaTeX symbols, Greek letters, integrals, series, binomial coefficients, and powers into clear, natural phonetic phrases in the active language.

4. **Chrome 14-Second Keep-Alive & State Isolation**:
   - Employ an automated interval timer (`keepAliveTimer`, ~14s) calling `speechSynthesis.pause()` and `speechSynthesis.resume()` to prevent Chrome/Chromium TTS silence timeouts on longer passages.
   - Anti-stacking protection: Always invoke `cancel()` before commencing new utterances to prevent queue buildup.
   - Comprehensive cleanup hooks: Immediately halt synthesis and reset HUD state upon tab switching (`switchTab`), tour closure (`closeTour`), glossary dismissal (`closeQuickGlossary`), page hiding (`visibilitychange`), and unload (`beforeunload`).

5. **Headless Environment Resilience**:
   - All browser speech objects (`speechSynthesis`, `SpeechSynthesisUtterance`) must be protected by graceful mock guards so that unit tests, headless CI runs, and Node.js testing suites run flawlessly without throwing `ReferenceError`.


