# Task Assignment — Explorer 3 (Assets, QA Test Matrix, Academic Metadata & Publication Status)

You are teamwork_explorer (Survey - Assets, QA Test Matrix & Academic Metadata).
Working Directory: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\survey_assets_qa\

## Mandatory Input
- Authoritative Request: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md`
- Repository Root: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main`
- Current README: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\README.md`
- References & Licenses: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\paper\references.bib`, `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\LICENSE`

## Mission & Objectives
1. QA Test Matrix Verification:
   Run or verify each of the 6 test suites and document exact assertion counts:
   - `node verify_samuelai_server.js` (expected 15)
   - `node test_all_features.js` (expected 40)
   - `node test_suite.js` (expected 71)
   - `node test_e2e_full.js` (expected 95)
   - `python engine/proof_verification.py` (expected 5)
   - `python -m unittest discover tests` (expected 7)
   Report exact total count (confirm 233 assertions across 6 suites). Ensure no claim of "8 suites / 356+" remains.

2. Measured Asset Matrix:
   Inspect all physical distribution files in the repository root:
   - `Rumus Perpangkatan Universal 4.0.pdf`
   - `Rumus Perpangkatan Universal 4.0.docx`
   - `SamuelAI.exe`
   - `ExponentialEnergy.exe`
   Measure exact byte sizes and compute exact SHA-256 hashes for each file.
   Check if `SamuelAI-macOS.zip` exists on disk (confirm it does NOT exist and must be excluded from the asset table).

3. Academic Metadata & Honest Publication Status:
   - Maintain author credentials: Samuel Hasiholan Omega Purba, S. Tr. T. (Member, IEEE S'26), Department of Electrical Engineering, Politeknik Negeri Batam, Kepulauan Riau, Indonesia; Founder & Principal Research Architect, BeruangLaut.ID; ORCID 0009-0003-8271-9214.
   - Include research spirit quote: "Melawan kemiskinan dengan pendidikan, melawan pemerintah korup penindas rakyat Indonesia dengan pengetahuan."
   - Include hashtags: #NOBELSNOINDONESIANYES, #LAWANKEMISKINANDENGANPENDIDIKAN, #HIDUPMAHASISWA, #HIDUPRAKYATINDONESIA, #HIDUPWANGSAINDONESIA.
   - Ensure dual-language structure (English Abstract & Ringkasan Eksekutif Bahasa Indonesia) with index terms.
   - Audit publication status: Must NOT claim published in "IEEE Transactions on Applied Mathematics and Computing" (Vol. 40, No. 4) or Scopus Q1 Top 1% indexing. Explicitly label as manuscript / preprint formatted to IEEE Transactions style.
   - BibTeX: format `purba2026universal` as `@misc` or `@unpublished` preprint entry.
   - Unverifiable claims: Phrase benchmark figures (e.g., latency, error rate) as measured benchmark results attributed to specific test suites. Hard-coded string checks (e.g., in `/api/audit`) must not be called mathematical proofs.
   - Full MIT License text & clean repository directory tree.

## Deliverables
Write your comprehensive findings to:
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\survey_assets_qa\assets_qa_report.md`
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\survey_assets_qa\handoff.md`
Notify the orchestrator via `send_message` when done.
