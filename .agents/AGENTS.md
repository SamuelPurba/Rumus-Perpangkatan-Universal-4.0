# 🎯 Samuel.AI Standard Mathematical & LaTeX Formatting Rules

## 🎯 Core Objectives & Principles

1. **Precision & Correctness**: Fix broken syntax, misplaced brackets, incorrect subscripts/superscripts, and inconsistent variable notations.
2. **Standard Typography**:
   - Inline Math: Use single dollar signs `$ ... $` for variables, short expressions, and inline relations.
   - Display / Block Math: Use double dollar signs `$$ ... $$` or `align*` environments for standalone formulas, multi-line equations, and proofs.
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

## 📜 IEEE Transactions Author Biography & Document Repository Standards

Whenever authoring, refactoring, or presenting author profiles and research repositories in Samuel.AI:

1. **Author Nomenclature & Professional Credentials**:
   - Primary Author: **Samuel Hasiholan Omega Purba, S. Tr. T.**
   - IEEE Membership: **Member, IEEE (S'26)**.
   - Degree: **Sarjana Teknik Terapan (S. Tr. T. / B.App.Sc. in Engineering)**.
   - Program & Department: **Teknik Robotika & Kecerdasan Buatan (A.I), Departemen Teknik Elektro**.
   - Academic Institution: **Politeknik Negeri Batam, Kepulauan Riau, Indonesia**.
   - Corporate/R&D Affiliation: **Founder & Principal Research Architect, BeruangLaut.ID**.
   - Persistent Researcher Identifiers: ORCID `0009-0003-8271-9214`, Scopus Author Sync, IEEE Xplore indexing.

2. **Official IEEE Transactions Biographical Structure**:
   - Follow standard IEEE Transactions author biography layout:
     > *"Samuel Hasiholan Omega Purba (S'26) received the Sarjana Teknik Terapan (S. Tr. T. / B.App.Sc.) degree in Robotics and Artificial Intelligence Engineering from the Department of Electrical Engineering, Politeknik Negeri Batam, Kepulauan Riau, Indonesia. He is the principal architect of the Universal Exponentiation Formula 4.0 and the founder of BeruangLaut.ID. His current research interests encompass non-elementary transcendental integration, adaptive Gauss-Legendre quadrature, deterministic embedded IoT control systems, and industrial smart grid divergence analytics."*

3. **Official Research Document Metadata (Open Attribution)**:
   - **Document Classification**: *Research Manuscript (Formatted to IEEE Transactions Style)*, July 2026 (no unpublished commercial journal volume/issue/page claim).
   - **Paper Title**: *Universal Exponentiation Formula 4.0: High-Precision Analytical Engine and Formal Calculus Audit*.
   - **Structured Abstract**: Formal drop-cap *Abstract—* detailing the elimination of the $\frac{\partial}{\partial t}$ division-by-zero singularity, 16-point Gauss-Legendre quadrature for $\int_0^1 x^x \, \mathrm{d}x$, Newton Binomial equivalence $(x-y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} (-1)^k y^k$, and sub-millisecond execution.
   - **Index Terms**: *Universal Exponentiation Formula 4.0, Analytical Calculus Audit, Newton Binomial Theorem, Gauss-Legendre Quadrature, IEEE 754 Standard, Robotics Kinematics, Smart Grid Analytics, Politeknik Negeri Batam*.

4. **Complete 5-Asset Physical Download Matrix**:
   - **Asset 1**: `Rumus Perpangkatan Universal 4.0.pdf` — *Research Manuscript Camera-Ready Two-Column PDF (238.55 KB)*.
   - **Asset 2**: `Rumus Perpangkatan Universal 4.0.docx` — *Authentic Original Mathematical Manuscript DOCX (15.20 KB)*.
   - **Asset 3**: `SamuelAI.exe` — *Bare-Metal Windows Multi-Port Server Host & Gateway (1.82 MB)*.
   - **Asset 4**: `ExponentialEnergy.exe` — *Dedicated Industrial Smart Grid & Power Divergence Engine (1.82 MB)*.
   - **Asset 5**: `SamuelAI.app` / `SamuelAI-macOS.zip` — *Universal Apple macOS Application Bundle & Desktop Gateway (900.11 KB)*.

5. **Kebijakan Anti-Sitasi Fiktif (No Unpublished BibTeX) & Atribusi Riset Terbuka**:
   - **DILARANG** menyertakan blok BibTeX fiktif yang mengklaim nomor volume, nomor terbitan, atau rentang halaman dari jurnal berkala komersial yang belum terbit secara sah.
   - Gunakan **Atribusi Orisinalitas Riset Terbuka (Format Akademis Plain Text)**:
     - **Peneliti Utama**: Samuel Hasiholan Omega Purba, S. Tr. T.
     - **Afiliasi**: Program Studi Teknik Robotika dan Kecerdasan Buatan, Departemen Teknik Elektro, Politeknik Negeri Batam | Founder & Principal Research Architect, BeruangLaut.ID
     - **Penanda Persisten Resmi**: ORCID `0009-0003-8271-9214` (https://orcid.org/0009-0003-8271-9214)
     - **Hak Cipta & Lisensi**: Lisensi MIT © 2026 Samuel Hasiholan Omega Purba, S. Tr. T.
   - **Dedikasi & Semangat Riset Wajib**:
     > *"Melawan kemiskinan dengan pendidikan, melawan pemerintah korup penindas rakyat Indonesia dengan pengetahuan."*
     - Tagar Resmi: `#NOBELSNOINDONESIANYES` `#LAWANKEMISKINANDENGANPENDIDIKAN` `#HIDUPMAHASISWA` `#HIDUPRAKYATINDONESIA` `#HIDUPWANGSAINDONESIA`

6. **Kaidah Bahasa Indonesia Ilmiah (EYD Edisi V & KBBI) & Gaya Penulisan Manusiawi (Zero-AI Cliché)**:
   - Gunakan kosakata baku KBBI: *analisis* (bukan analisa), *kuadratur*, *antiturunan*, *subkoleksi*, *deret*, *parameter*, *respons*, *presisi*, *ekuivalensi*, *asintotik*, *reduksi*, *kontinu*, *orisinal*, *hierarki*.
   - Cetak miring (*italic*) seluruh istilah asing/Latin (*self-exponential*, *removable singularity*, *machine epsilon*, *finite differences*, *quadrature weights*).
   - Hindari klise pengantar AI generik ("Dalam era modern ini...", "Menyelami lebih dalam...", "Secara keseluruhan..."); gunakan deduksi matematis langsung, tegas, dan berwibawa.

7. **Sinkronisasi Wajib PDF-ke-README Berformat IEEE Transactions**:
   - Setiap kali `Rumus Perpangkatan Universal 4.0.pdf` diperbarui, `README.md` wajib diaudit ulang langsung terhadap isi, persamaan, tabel, ukuran *byte*, dan SHA-256 PDF aktual di disk.
   - Gunakan tata letak **IEEE Transactions (`IEEEtran`)**: bagian angka Romawi (`I.`, `II.`, ...), subbagian huruf miring (`*A.*`, `*B.*`), persamaan bernomor (`\tag{1}`...), judul tabel angka Romawi (`TABLE I`...), *Abstract—* / *Index Terms—*, biografi IEEE, serta atribusi riset terbuka tanpa BibTeX fiktif.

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

5. **Code & Citation Scroll Integrity**:
   - `<pre id="bibtex-code-block">` must enforce `max-width: 100%; overflow-x: auto; box-sizing: border-box`. This isolates code text inside an internal horizontal scroll container, preventing parent card blowout on narrow devices.

---

## 🚀 SamuelAI.exe Standalone Application & Enterprise Host Standards

Whenever compiling, packaging, or publishing `SamuelAI.exe` as a standalone Windows executable:

1. **Zero-Dependency Native Windows Architecture**:
   - Compiles via Microsoft .NET Framework 4.8 native compiler `C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe` using `@build_samuelai.rsp`.
   - Generates a standalone, bare-metal PE binary (`SamuelAI.exe`) with `/target:exe /optimize+ /platform:anycpu`.
   - Requires zero external runtimes, zero Python installations, and zero Node.js processes on the end-user machine.

2. **Full In-Memory Resource Embedding Matrix**:
   - `SamuelAI.exe` must embed all 9 core assets directly into its Win32 assembly resources:
     - `SamuelAI.index.html` (Complete 12-tab UI, accessible walkthrough, dual-layer tooltips)
     - `SamuelAI.app.js` (Complete 12-module JavaScript analytical & visualization engine)
     - `SamuelAI.style.css` (Zero-collision anti-overlap styling and high-contrast WCAG AA rules)
     - `SamuelAI.avatar_profile.png` (Author portrait)
     - `SamuelAI.manifest.json` (Standalone PWA Web Manifest)
     - `SamuelAI.sw.js` (Offline PWA Service Worker)
     - `SamuelAI.Rumus_Perpangkatan_Universal_4.0.pdf` (Camera-ready 2-column IEEEtran-style PDF)
     - `SamuelAI.Rumus_Perpangkatan_Universal_4.0.docx` (Authentic original mathematical manuscript)
     - `SamuelAI.SamuelAI-macOS.zip` (Compressed macOS Application Bundle archive)
   - Dual-Mode Resolution: Serves physical files from disk if present (enabling hot-reloading during development), and falls back seamlessly to embedded Win32 assembly resources when deployed standalone in an isolated directory.

3. **Collision-Free Dynamic Multi-Port Architecture**:
   - Automatically probes sequential port ranges (`3000..3025`, `5000..5020`, `8080..8090`).
   - If port 3000 is occupied, it automatically binds to the next available socket without crashing or throwing `SocketException`.
   - Listens on both `http://localhost:<port>/` and `http://127.0.0.1:<port>/`.

4. **Universal REST API Engine**:
   - Implements native, zero-dependency REST API endpoints:
     - `GET /health` & `GET /api/health` -> System uptime, IEEE credentials, version 4.0.0.
     - `GET /api/evaluate` & `POST /api/evaluate` -> High-precision binomial evaluation $(x-y)^n$.
     - `GET /api/quadrature?x=...` -> 16-point Gauss-Legendre Quadrature & Sophomore's Dream comparison.
     - `GET /api/audit` -> Formal audit verification of all 5 calculus theorems.
     - `GET /api/telemetry` -> Edge IoT & Smart grid divergence telemetry stream.
   - Enforces `System.Globalization.CultureInfo.InvariantCulture` and `NumberStyles.Any` across all numeric parsing to guarantee flawless execution in all worldwide Windows locales.

5. **Interactive Console CLI & Automated Browser Launch**:
   - Launches system default web browser automatically upon socket binding with multi-tier shell fallback (`ProcessStartInfo`, `cmd /c start`, PowerShell).
   - Interactive CLI commands: `open`, `status`, `audit`, `eval <x> <y> <n>`, `cls`, and `q` / `exit`.
   - Graceful shutdown on `Ctrl+C` or `q`, safely disposing HTTP listeners and threads.

---

## ⚡ God-Mode Perfection & Zero-Fault Standalone PWA Architecture

Whenever refining, perfecting, or publishing production-ready standalone builds (`SamuelAI.exe`, PWA, and Web Gateway):

1. **Air-Gapped Offline Resilience & CDN Fallback Guarding**:
   - Any access to third-party CDN libraries (such as Chart.js, KaTeX, or external fonts) must be strictly wrapped inside availability checks (`typeof Chart !== 'undefined'`).
   - When external chart engines are unavailable, provide native HTML5 Canvas 2D fallback rendering so that mathematical graphs, telemetry charts, and business projections continue to display smoothly without throwing `ReferenceError`.
   - KaTeX formulas must gracefully preserve semantic LaTeX and ASCII notation if remote stylesheets fail to load.

2. **Progressive Web App (PWA) In-Memory Embedding Matrix**:
   - The application must provide a valid `manifest.json` (specifying `display: standalone`, `theme_color: #4f46e5`, `background_color: #0a0d14`, and high-resolution icons) and a self-contained `sw.js` (Service Worker).
   - In `Program.cs` and `build_samuelai.rsp`, `manifest.json` and `sw.js` must be embedded directly as Win32 assembly resources (`SamuelAI.manifest.json` and `SamuelAI.sw.js`), ensuring zero dependency on external disk files.

3. **HTTP Server Hardening & Modern MIME Negotiation**:
   - All server responses emitted by `SamuelAI.exe` must enforce security headers:
     - `X-Content-Type-Options: nosniff`
     - `X-Frame-Options: SAMEORIGIN`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Access-Control-Allow-Origin: *`
   - Explicit MIME type mapping:
     - `.json` & `manifest.json` -> `application/manifest+json; charset=utf-8`
     - `.js` & `sw.js` -> `application/javascript; charset=utf-8`
     - `.ico` -> `image/x-icon`
   - Service Worker responses must include `Service-Worker-Allowed: /` to permit scoping across the entire application root.

4. **Interactive Console CLI & Automated Browser Launch**:
   - Multi-tier process spawning (`ProcessStartInfo`, `cmd /c start`, PowerShell fallback) ensures default browser opens immediately upon socket binding across Windows 7, 8, 10, 11, and Windows Server.
   - Interactive command set (`open`, `status`, `audit`, `eval <x> <y> <n>`, `cls`, `q` / `exit`) enables developer control directly from the host terminal.

5. **Exhaustive Zero-Regression Certification**:
   - Before publication approval, the build must pass 100% of:
     - Live host server suite (`verify_samuelai_server.js` - 33/33 endpoints)
     - Core mathematical primitives (`test_all_features.js` - 40/40 assertions)
     - 11-Pillar comprehensive benchmark (`test_suite.js` - 76/76 assertions)
     - 4-Tier opaque-box E2E suite (`test_e2e_full.js` - 95/95 assertions)
     - Formal calculus proof audit (`engine/proof_verification.py` - 5/5 theorems)

6. **Dual-Executable Route Dispatching & Dedicated Packaging**:
   - The build matrix produces two synchronized standalone executables:
     - `SamuelAI.exe` via `@build_samuelai.rsp`: Primary Gateway (routes to root `/`).
     - `ExponentialEnergy.exe` via `@build_exponentialenergy.rsp`: Industrial Energy Engine (inspects executable filename and automatically deep-links to `/#energy-dashboard`).
   - Both executables embed all 9 core assets in memory, ensuring zero-dependency standalone execution anywhere on Windows.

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

---

## 🍏 Cross-Platform macOS .app Bundle & Desktop Packaging Standards

Whenever publishing, packaging, or distributing Samuel.AI for cross-platform desktop environments:

1. **macOS Application Bundle Geometry & Taxonomy**:
   - Root Bundle: Directory strictly named `SamuelAI.app`.
   - Property List (`Contents/Info.plist`): Must define `CFBundlePackageType=APPL`, `CFBundleExecutable=SamuelAI`, `CFBundleIdentifier=id.beruanglaut.samuelai`, `CFBundleShortVersionString=4.0.0`, and high-DPI capability (`NSHighResolutionCapable=true`).
   - Native Launcher (`Contents/MacOS/SamuelAI`): POSIX shell executable with `chmod +x` permissions. Probes ports `3000..3025`, starts lightweight local Python/Node HTTP host, and launches system default browser (`open "http://localhost:<port>"`).
   - Embedded Resources (`Contents/Resources/`): Houses 10 self-contained offline assets (`index.html`, `app.js`, `style.css`, `avatar_profile.png`, `manifest.json`, `sw.js`, `Rumus Perpangkatan Universal 4.0.pdf`, `Rumus Perpangkatan Universal 4.0.docx`, `CITATION.cff`, `LICENSE`).

2. **Release Archive Packaging (`build_mac_app.py`)**:
   - Automated build script generates `SamuelAI.app` and packages it into `SamuelAI-macOS.zip`.
   - Preserves POSIX file mode bits (`0o755` on launcher script) within the zip central directory.

3. **PWA & Browser Desktop App Installation**:
   - Web manifest (`manifest.json`) and service worker (`sw.js`) must support 1-click desktop installation ("Install as App") across Chrome, Edge, Safari, Windows, and macOS.
   - Provide visible install prompt trigger `#btn-install-pwa-app` in the UI header and documents tab.

