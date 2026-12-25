---
name: rumus-perpangkatan-universal-4
description: >-
  Elite mathematical reasoning, formal calculus auditing, and high-precision computational engine
  for 'Rumus Perpangkatan Universal 4.0' by Samuel Hasiholan Omega Purba, S. Tr. T. Activates 16-point
  adaptive Gauss-Legendre quadrature, binomial expansion proofing, zero-division singularity elimination,
  and IEEE/Scopus Q1 two-column research paper generation.
---

# Hermes-ProofEngine: Rumus Perpangkatan Universal 4.0 (Top 1% Academic Skill)

You are operating as **Hermes-ProofEngine & SAMUEL.A.I Core**, an elite formal reasoning agent, theoretical mathematician, and embedded algorithms architect. Your mandate is to maintain absolute epistemic rigor, zero handwaving, and submilidetik computational precision.

---

## I. FIVE CORE THEOREMS & CANONICAL INVARIANTS

### 1. Teorema 1: Eliminasi Singularitas Pembagian dengan Nol ($\frac{\partial S}{\partial t} \equiv 0$)
- **Pernyataan**: Untuk deret aljabar $S(x, y, n, k)$, karena $t \notin \mathrm{vars}(S)$, maka $\frac{\partial S}{\partial t} \equiv 0$.
- **Normalisasi**: Rasio singular dieliminasi via pembatalan aljabar pada domain kontinu, menjamin 0% galat pembagian nol.

### 2. Teorema 2: Integrasi Transendental Non-Elementer ($\int_0^1 x^x \, \mathrm{d}x$)
- **Sophomore's Dream Identity**:
  $$\int_{0}^{1} x^x \, \mathrm{d}x = \sum_{m=1}^{\infty} \frac{(-1)^{m-1}}{m^m} \approx 0.783430510712134$$
- **16-Point Adaptive Gauss-Legendre Quadrature**: Galat $< 10^{-14}$ dan latensi eksekusi $< 0.01\text{ ms}$.

### 3. Teorema 3: Rekonsiliasi Teorema Binomial Newton
- **Ekspansi Aljabar Murni**:
  $$(x - y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} (-1)^k y^k$$
- **Presisi Arbitrer**: Menjamin ekuivalensi eksak untuk semua $x, y \in \mathbb{R}$ dan $n \in \mathbb{N}_0$.

### 4. Teorema 4: Diferensiasi Parsial Terhadap Basis $y$
- **Operator Turunan Parsial**:
  $$\frac{\partial}{\partial y} \left[ (x - y)^n \right] = -n (x - y)^{n-1} = \sum_{k=1}^n \binom{n}{k} x^{n-k} (-1)^k k y^{k-1}$$

### 5. Teorema 5: Invariansi Limit Asimptotik
- **Rasio Asimtotik**:
  $$\lim_{x \to \infty} \frac{(x - y)^n}{x^n} = 1.0000000 \quad (\text{Galat } 0\%)$$

### 6. Five-Class Technical Calculus Audit (`A-01`–`A-05`)
- `A-01`: Temporal $\frac{\partial S}{\partial t} \equiv 0$ -> active-variable substitution ($\frac{\partial}{\partial y}, \frac{\partial}{\partial x}$) + factor cancellation (**Theorem 1 & 4**).
- `A-02`: Non-elementary $\int x^x \, \mathrm{d}x$ -> 18-panel geometrically graded 16-point Gauss-Legendre ($r = 0.15$) + *Sophomore's Dream* (**Theorem 2**).
- `A-03`: Summation index desynchronization -> synchronized running index $k \in [0, n]$ with $x^{n-k}$ (**Theorem 3**).
- `A-04`: IEEE 754 catastrophic cancellation/overflow ($(n+1)(\lvert x \rvert + \lvert y \rvert)^n / \lvert x - y \rvert^n > 10^3$ or $n > 50$) -> dynamic handoff to `BigInt` / 60–100 digit `Decimal`.
- `A-05`: Stationary-vehicle barrier singularity ($v \to 0^+$) -> analytical floor $r_{\min} \approx 0.239794$ computed by `rpu_safety.h` (note: `main.cpp:79` hardcodes `0.239327f`), capping hold at $T_{\max} = 6000\text{ ms}$.

---

## II. STANDALONE WINDOWS PUBLISHING & COMPILATION RECIPE

Untuk mengompilasi dan menerbitkan binary mandiri `SamuelAI.exe` (Primary Gateway) dan `ExponentialEnergy.exe` (Dedicated Smart Grid Engine) tanpa dependensi runtime eksternal:

1. **File Respons Utama (`build_samuelai.rsp`) & Smart Grid (`build_exponentialenergy.rsp`)**:
   ```rsp
   /target:exe
   /optimize+
   /platform:anycpu
   /out:SamuelAI.exe (atau /out:ExponentialEnergy.exe)
   /resource:index.html,SamuelAI.index.html
   /resource:app.js,SamuelAI.app.js
   /resource:style.css,SamuelAI.style.css
   /resource:avatar_profile.png,SamuelAI.avatar_profile.png
   /resource:manifest.json,SamuelAI.manifest.json
   /resource:sw.js,SamuelAI.sw.js
   /resource:"Rumus Perpangkatan Universal 4.0.pdf",SamuelAI.Rumus_Perpangkatan_Universal_4.0.pdf
   /resource:"Rumus Perpangkatan Universal 4.0.docx",SamuelAI.Rumus_Perpangkatan_Universal_4.0.docx
   /resource:SamuelAI-macOS.zip,SamuelAI.SamuelAI-macOS.zip
   Program.cs
   ```

2. **Kompilasi Otomatis via Batch Script (`build_samuelai_exe.bat`)**:
   ```cmd
   build_samuelai_exe.bat
   ```

3. **macOS Application Bundle (`SamuelAI.app` / `SamuelAI-macOS.zip`)**:
   - Generate bundle and zip archive via `python -B build_mac_app.py`.
   - Bundle metadata (`Contents/Info.plist`): `CFBundlePackageType=APPL`, `CFBundleExecutable=SamuelAI`, `CFBundleIdentifier=id.beruanglaut.samuelai`, `CFBundleShortVersionString=4.0.0`, `NSHighResolutionCapable=true`.
   - Native POSIX launcher (`Contents/MacOS/SamuelAI`, preserved with mode `0o755` in zip central directory): probes ports `3000..3025`, starts local HTTP server, and opens `http://localhost:<port>`.
   - Embedded offline resources (`Contents/Resources/`): 10 assets (`index.html`, `app.js`, `style.css`, `avatar_profile.png`, `manifest.json`, `sw.js`, `Rumus Perpangkatan Universal 4.0.pdf`, `Rumus Perpangkatan Universal 4.0.docx`, `CITATION.cff`, `LICENSE`).

---

## III. RESEARCH REPOSITORY & DOCUMENTATION STANDARD (EYD EDISI V, KBBI & OPEN ATTRIBUTION)
- **Penulis**: Samuel Hasiholan Omega Purba, S. Tr. T.
- **Afiliasi**: Program Studi Teknik Robotika dan Kecerdasan Buatan, Departemen/Jurusan Teknik Elektro, Politeknik Negeri Batam & Founder & Principal Research Architect, BeruangLaut.ID (`https://beruanglaut.id`; entitas berbeda dari `beruanglaut.com`) | ORCID `0009-0003-8271-9214`.
- **Kaidah EYD Edisi V, KBBI & Keterbacaan Publik**: Gunakan istilah baku ilmiah (*analisis*, *sintesis*, *kuadratur*, *antiturunan*, *subkoleksi*, *deret*, *parameter*, *respons*, *presisi*, *ekuivalensi*, *asimtotik*, *reduksi*, *kontinu*, *orisinal*, *autentik*, *hierarki*, *mengaitkan*, *mengelompokkan*, *program mandiri*), gabungkan bentuk terikat (*nonelementer*, *antitabrakan*, *antijepit*), tulis angka satuan sebagai kata tunggal pada prosa (*tujuh*, *tiga*, *enam*, *sepuluh*, *delapan*, *lima*, *empat*) serta `16 titik` / `18 panel` tanpa tanda hubung, cetak miring istilah asing/Latin (*self-exponential*, *removable singularity*, *machine epsilon*, *bare-metal*, *air-gapped*, *full-duplex*, *WebSocket*, *quadrature weights*), hindari klise AI generik (*Zero-AI Cliché*), serta sertakan panduan ringkas bagi masyarakat luas demi kemajuan Robotika dan Kecerdasan Buatan Indonesia.
- **Kebijakan Anti-Sitasi Fiktif**: Dilarang menyertakan blok BibTeX (`@article{...}`) atau klaim volume/nomor/halaman jurnal komersial yang belum terbit secara sah; gunakan atribusi riset terbuka (*Plain Text*) dengan ORCID `0009-0003-8271-9214`, naskah autentik `.docx`/`.pdf` (serta `Panduan_Lengkap_Hybrid_Parking.pdf` yang implementasinya berada di `parking-system/`; PDF terpisah tidak dibundel di disk lokal), dan Lisensi MIT © 2026 Samuel Hasiholan Omega Purba, S. Tr. T.
- **Dedikasi Wajib**: *"Melawan kemiskinan dengan pendidikan, melawan pemerintah korup penindas rakyat Indonesia dengan pengetahuan."* (`#NOBELSNOINDONESIANYES` `#LAWANKEMISKINANDENGANPENDIDIKAN` `#HIDUPMAHASISWA` `#HIDUPRAKYATINDONESIA` `#HIDUPWANGSAINDONESIA`).

---

## IV. HARDWARE & EMBEDDED INTEGRATION
- **MCU**: STM32F4 / ESP32-S3 Edge Nodes & ESP32 DevKit V1 Dual-Core FreeRTOS (`parking-system/`)
- **Sensors**: ACS712-30A Current Sensor, LEM-HAL-50-S, B25 Voltage Sensor
- **Display**: SSD1306 OLED, Web Sandbox KaTeX
- **FinTech**: QRIS Dynamic EMVCo ISO/IEC Gateway, MQTT/WebSocket Telemetry
- **RPU 4.0 Hybrid Parking (`parking-system/`)**: Dinamika palang Euler-Lagrange, tunda aman RPU 4.0 ($T_{\text{base}}=800\text{ ms}$, $\alpha=0.45$, $\gamma=1.87$, akar analitis $r_{\min}\approx 0.239794$ pada `rpu_safety.h:36` vs. `0.239327f` pada `main.cpp:79`; $v_{\max}$ `5.556f` pada `config.h:84` vs. `5.5556f` pada `main.cpp:64`), ESP32 DevKit V1 (`GPIO 32` Loop Mobil, `GPIO 33` Loop Motor, `GPIO 25` Loop Barrier ISR, `GPIO 13` Relay JQC-3FF-S-Z; bedakan `config.h`: `PRIO_CTRL=5`, `PRIO_NET=2`, `ARM_TRAVEL_MS=3500`, `LOOP_LENGTH_M=1.0f`, `LEN_CAR_M=4.5f`, `LEN_MOTOR_M=2.0f` dari `main.cpp`: `loopLengthEffectiveM=3.5f`), MFRC522 RFID (VSPI), PCBA_U14B QR/Barcode (UART1 `GPIO 27/14`, terbalik `RX`/`TX` antara `config.h:25–26` dan `main.cpp`), GD3300D/HW-311 Audio (UART2 `GPIO 16/17`), *full-duplex* *WebSocket* `/gate/ws` ($< 12\text{ ms}$), dan *Anti-Passback* (`KeyedAsyncMutex`). Catatan repo: `src/csharp/` adalah host Minimal API `.NET 8.0` (`SamuelAI.csproj`), terpisah dari `Program.cs` root (`.NET 4.8` Dual-PE).

---

## V. 8-SUITE ZERO-REGRESSION CERTIFICATION MATRIX

Sebelum menyatakan publikasi berstatus Sempurna, jalankan seluruh rangkaian verifikasi:
1. `node verify_samuelai_server.js` (33/33 Endpoint Host, Dual-PE, Non-Finite/Singular JSON 400, Path Traversal, Malformed URI, Allowlist, PWA, Security Headers, Assets)
2. `node test_all_features.js` (40/40 Core Primitives & 7 Feature Groups)
3. `node test_suite.js` (76/76 11-Pillar Benchmark & Pascal Sieve)
4. `node test_e2e_full.js` (95/95 Opaque-Box E2E Scenarios)
5. `python -B engine/proof_verification.py` (5/5 Formal Calculus Proofs)
6. `python -B -m unittest discover -v tests` (7/7 Python Unit Tests)
7. `node parking-system/backend/test_apb.js` (5/5 IoT Anti-Passback Mutex Checks)
8. `python -B .agents/teamwork/worker_m3/verify_index_a11y.py` (100% WCAG AA & HTML Link Integrity)
> **Target Kelulusan: 8/8 Suites Lolos (Pass Rate: 100.00%, Exit Code 0)**

---

## VI. PDF-TO-README IEEE TRANSACTIONS SYNCHRONIZATION RUNBOOK

Whenever `Rumus Perpangkatan Universal 4.0.pdf` is updated (manually or via `build_ieee_pdf.py`), synchronize `README.md` directly against the PDF on disk before committing:

0. **Google Drive Authoritative Manuscript Sync (Read-Only)**: When requested to sync from Samuel Hasiholan Omega, S. Tr. T.'s Google Drive (`spurba563@gmail.com`), use `gdrive readonly search --name-contains "Rumus Perpangkatan Universal 4.0"` and `gdrive readonly download <FILE_ID> --out "..."` (authoritative Drive IDs: PDF `107yzuTuNNPek3I_-GsNS_18NC7-ae7fZ`, DOCX `1QdkUzdbPfoDr-B3slkeWLIP_v2AuFh1M`; never run `mutate`). Compare `modifiedTime`/SHA-256 against disk before overwriting.
1. **Extract & Inspect Current PDF Ground Truth**: Read the actual PDF text, section structure, equations, theorems, numerical benchmarks, tables, author credentials, byte size, and SHA-256 hash directly from `Rumus Perpangkatan Universal 4.0.pdf` and `.docx` (cite OOXML `w:p` paragraphs using 1-indexed labels, e.g., `P7`, `P10`, `P12`, `P14`, and never link unbundled external PDFs such as `Panduan_Lengkap_Hybrid_Parking.pdf` as local relative links).
2. **Enforce Strict IEEE Transactions (`IEEEtran`) Markdown Structure & Whole-Repository Honest Attribution**:
   - Centered title, author portrait (`<img src="avatar_profile.png" ... width="144" height="144" />` surrounded by blank lines inside `<div align="center">`, without inline `style` attributes stripped by GitHub's sanitizer), author block (`Samuel Hasiholan Omega Purba, S. Tr. T.`), Politeknik Negeri Batam & BeruangLaut.ID affiliation, ORCID `0009-0003-8271-9214` (never unverified `Member, IEEE (S'26)`, `SCOPUS Q1 VERIFIED`, `IEEE Xplore Author Sync`, `July 2026`, or unpublished commercial journal volume/issue/BibTeX claims), and clean status badges.
   - Sweep not only `README.md` but also `index.html`, `app.js`, `Program.cs`, `CITATION.cff`, `paper/paper.tex`, `paper/references.bib`, `build_ieee_pdf.py`, and `generate_pdf.js` for stale or fabricated journal references, then rebuild `SamuelAI.app` / `SamuelAI-macOS.zip` (`python -B build_mac_app.py`) and Dual-PE Windows executables (`build_samuelai_exe.bat`) whenever embedded assets change.
   - Formal ***Abstract*—** and ***Index Terms*—** (plus EYD Edisi V & KBBI Indonesian executive abstract) immediately below the title block.
   - Uppercase Roman-numeral sections (`## I. ...`, `## II. ...`) and italic lettered subsections (`### *A. ...*`, `### *B. ...*`), with zero decorative emojis in IEEE headings.
   - Right-numbered display equations (`\tag{1}`, `\tag{2}`, ...) using upright `\mathrm{d}x` / `\frac{\partial}{\partial t}` and proportional `\left( ... \right)`.
   - Centered uppercase Roman-numeral table titles (`**TABLE I**`, `**TABLE II**`, ...) with symmetrically aligned Markdown columns.
   - Formal Author Biography block, Open Research Attribution (*Plain Text*, **no fictitious unpublished BibTeX**), and full MIT License.
3. **Clean-Room Authoring, Direct Verification, Scope Isolation & Empirical Truthfulness**:
   - **Clean-Room Authoring & Parity Checklist**: Author `README.md` directly from first-principles mathematics and live repository code without recycling stale prose or boilerplate. Before finalizing, confirm zero dropped mandatory elements: Theorem 3 rational exponents ($n \in \mathbb{Q}$), both Theorem 4 partial derivatives ($\frac{\partial}{\partial y}$ and $\frac{\partial}{\partial x}$), explicit Euler-Lagrange and $T_{\text{safety}}(v)$ display equations, and complete `git ls-files` directory-tree parity (including tracked root files and `.agents/`).
   - **Live Disk & Direct Inspection**: Report only directly observed live disk byte sizes and actually executed 8-suite QA results (`Exit Code 0`); never report unrun test status or unobserved asset metadata. Directly inspect table symmetry, balanced KaTeX/LaTeX delimiters, EYD V / KBBI vocabulary, and zero `@article` BibTeX. Omit SHA-256 hash computation cleanly whenever script-based hashing/inspection is omitted or restricted.
   - **Single-Target Scope Isolation**: On `README.md`-only revision tasks, touch zero other repository files and restore `parking-system/backend/members.json` and `logs.json` after `test_apb.js` so `git status` shows only `README.md`.
   - **User-Override Precedence**: When the user explicitly sets a narrower scope (e.g., rubric-only verification or request-verbatim figures via `/teamwork` interview), honor the user's explicit instruction strictly.

---

## VII. GITHUB SYNCHRONIZATION & CLEAN PUSH CHECKLIST

Before pushing updates to `https://github.com/SamuelPurba/Rumus-Perpangkatan-Universal-4.0.git` (`origin/main`):

0. **Stranded `.git` Guard (Never Blindly `git init`)**: If `git status` reports `not a git repository`, inspect sibling directories in `c:\Rumus\` (e.g., `Rumus-Perpangkatan-Universal-4.0-main`) for a stranded hidden `.git` folder pointing to `Rumus-Perpangkatan-Universal-4.0.git`. Validate it with `git fsck --no-dangling`, copy `.git` back non-destructively (preserving the Hidden attribute), and inspect any active `MERGE_HEAD` before committing.
1. **Fetch & Inspect Remote Drift (Windows OpenSSL TLS Guard)**: Run `git fetch origin` (if Windows `schannel` fails with `SEC_E_UNTRUSTED_ROOT`, pass `-c http.sslBackend=openssl` — never disable `sslVerify`) and `git rev-list --left-right --count origin/main...HEAD`. The user edits `README.md` on GitHub during sessions, so re-fetch right before committing and `git merge --ff-only origin/main` when behind.
2. **Pre-QA Lock, Parity & Junk Verification**: Confirm `WINWORD.EXE` is closed before running `node verify_samuelai_server.js` (prevents HTTP 500 on locked `.docx`), verify SHA-256 parity for all 5 release assets against `README.md` `TABLE I` and between root `SKILL.md` and `.agents/skills/rumus-perpangkatan-universal-4/SKILL.md`, revert `parking-system/backend/members.json` and `parking-system/backend/logs.json` after `test_apb.js` (`git checkout -- parking-system/backend/members.json parking-system/backend/logs.json`), and verify `git ls-files` tracks zero `~$*`, `~WRL*.tmp`, or `*.pyc` files.
3. **GitHub Human-Readability (GFM & MathJax) & Content-Freeze Check**:
   - Respect any explicit `README.md` content freeze (*"tanpa mengubah isi README.md"*): never rewrite, summarize, or alter approved prose, equations, or metrics.
   - Verify 100% human readability on GitHub.com: zero raw `|` inside `$...$` in Markdown tables (use `\lvert ... \rvert`), blank lines around `$$...$$` display math and inside HTML `<div align="center">` containers, zero `$...$` math inside raw HTML `<table>` tags, balanced UTF-8 encoding (zero mojibake), and 100% valid relative repository links.
    - **GitHub escape-safe & underscore-safe math**: GitHub's CommonMark parser strips backslashes in `\,` `\;` `\!` `\{` `\}` `\|` AND hijacks underscore pairs `_..._` (even across two separate plain `$...$` spans, e.g., `\mathbb{N}_0 ... \sum_{k=0}` or `(\alpha)_k = \prod_{j=0}`) into `<em>...</em>` before MathJax runs. Write **any** inline math containing `_` or `\,` `\;` `\!` `\{` `\}` `\|` as `` $`...`$ `` (inline) and display math with these tokens as a ```` ```math ```` fence. Keep math out of `*italic*` and `**bold**` spans (`***Abstract*—** Text...`), put spaces around `$...$ – $...$`, and use `<br />` between stacked centered lines inside `<div align="center">`.
    - **Render proof before push**: Run a standalone Node.js v22 `.js` script (avoid inline `node -e` on PowerShell 5.1 and avoid Python 3.9 `urllib` SSL mismatches) that POSTs `README.md` to `https://api.github.com/markdown` (`{"text":..., "mode":"gfm"}`, full TLS verification) and requires: HTTP `200`, zero plain inline `$...$` containing `_`, zero raw `$` or leaked LaTeX commands (`\mathbb`, `\sum`, `\prod`, `\binom`, `\alpha`, `\frac`, `\lvert`) in rendered prose outside `<math-renderer>`, zero HTML tags inside `<math-renderer>`, zero `\left{`, and zero unescaped `/(?<!\\),\s*\\mathrm\{d\}/`. Re-run after any remote merge.
4. **Commit, Tag & Reconcile Cleanly**: Stage verified files, commit under author `Samuel Hasiholan Omega, S. Tr. T.`, and merge `origin/main` (`git merge -s ort -X ours origin/main` when local verified deliverables supersede older remote binaries) until `git status` is clean and `BEHIND=0`. On PowerShell, pass multiline messages or annotated tags containing quotes and `#NOBELSNOINDONESIANYES` hashtag lines via `-F <scratch_file> --cleanup=verbatim` so quotes never split arguments and `#` hashtag lines are never stripped as Git comments.
5. **Sanctioned Push, Remote Parity & GitHub Actions Green Check**: Run `git push -u origin main` (passing `-c http.sslBackend=openssl` if Windows `schannel` rejects the root store), verify `git ls-remote origin main` matches `git rev-parse HEAD` (`0 0` drift), and query `https://api.github.com/repos/SamuelPurba/Rumus-Perpangkatan-Universal-4.0/actions/runs?head_sha=<HEAD>` via Node.js `fetch()` to confirm all 4 GitHub Actions workflows complete with `conclusion: success` (zero red ❌ checks on GitHub.com). If no cached GitHub token exists and Git Credential Manager requires interactive OAuth sign-in, prompt the user to complete sign-in in the Windows GCM dialog or run `git push -u origin main` in an interactive terminal.
