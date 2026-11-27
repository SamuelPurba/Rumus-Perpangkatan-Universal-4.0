# Task Assignment — Forensic Auditor (Academic Integrity Verification)

You are teamwork_auditor.
Working Directory: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\auditor_readme\`
Target Files to Audit: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\README.md` and `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\paper\references.bib`

## Mandatory Input
- Authoritative Request: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md`
- Project Blueprint: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\PROJECT.md`
- Formatting & Publication Standards: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\AGENTS.md`
- Domain Skill: `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\skills\rumus-perpangkatan-universal-4\SKILL.md`

## Forensic Audit Scope
Perform a strict, non-negotiable forensic integrity audit:
1. Honest Publication Status:
   - Verify that `README.md` does NOT claim published status in "IEEE Transactions on Applied Mathematics and Computing" or Scopus Q1 Top 1% indexing.
   - Verify that no badges claim published/indexed status.
   - Verify the document is explicitly labeled as a research manuscript / preprint formatted to IEEE Transactions style.
   - Verify that `purba2026universal` in `README.md` and `paper/references.bib` is an unpublished / preprint `@misc` or `@unpublished` entry, NOT a published `@article`.
2. Empirical Attribution vs Absolute Guarantees:
   - Verify that performance claims (error rate, latency) are attributed to specific benchmark test runners and NOT presented as absolute guarantees.
   - Verify that procedural API checks (such as `/api/audit`) returning hard-coded strings are NOT described as mathematical proofs.
3. Genuine Physical Asset Verification:
   - Check that asset file sizes and SHA-256 hashes in `README.md` match real measured files on disk, not fabricated numbers.
   - Confirm that non-canonical or non-existent assets (`SamuelAI-macOS.zip`) are not falsely presented in the primary 4-asset matrix.
4. Genuine Test Suite Execution:
   - Execute all 6 test suites (`verify_samuelai_server.js`, `test_all_features.js`, `test_suite.js`, `test_e2e_full.js`, `engine/proof_verification.py`, `python -m unittest discover tests`).
   - Verify that tests execute genuine logic without mocking, bypasses, or fabricated outputs, passing 100% (233 assertions).
   - Verify that the old false claim of "8 suites / 356+" is completely absent.
5. Directory & License Integrity:
   - Confirm phantom files are removed from the directory tree representation.
   - Confirm verbatim MIT License text is present.

## Audit Verdict
If any cheating, fabrication, falsification of publication status, or unverified claims are detected, report `INTEGRITY VIOLATION`.
If all checks pass cleanly with total academic honesty, report `CLEAN`.

## Deliverables
Write your forensic audit report and `handoff.md` with explicit verdict `CLEAN` or `INTEGRITY VIOLATION`. Notify caller via `send_message`.

## 2026-11-08T03:54:06Z
You are teamwork_auditor.
Your working directory is: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\auditor_readme\

Read your full task assignment at:
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\auditor_readme\DISPATCH.md`

Also read:
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md`
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\PROJECT.md`
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\AGENTS.md`
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\skills\rumus-perpangkatan-universal-4\SKILL.md`
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\README.md`
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\paper\references.bib`

Perform forensic integrity checks:
1. Publication status: honest preprint / manuscript, no false claims of published status in IEEE Transactions on Applied Mathematics and Computing or Scopus Q1, BibTeX is @misc or @unpublished.
2. Performance claims attributed to empirical benchmark runners, no hard-coded test assertions described as mathematical proofs.
3. Assets: real measured byte sizes and SHA-256 hashes matching disk files, no fake numbers.
4. Test suites: execute all 6 test suites and verify 100% pass rate (233 canonical assertions).
5. No cheating, fabrication, or facades.

Produce:
1. `audit_report.md` in your working directory.
2. `handoff.md` with explicit verdict `CLEAN` or `INTEGRITY VIOLATION`.
Send a message to caller when complete.
