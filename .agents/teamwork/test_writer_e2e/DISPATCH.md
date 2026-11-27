# Task Assignment: E2E Test Writer (Opaque-Box E2E Testing Track)

## Objective
Design and implement a comprehensive opaque-box automated test suite for Samuel.AI derived directly from `ORIGINAL_REQUEST.md` and user specifications, independent of internal implementation code.

## Methodology & Tiers
Follow the systematic 4-tier methodology:
1. **Tier 1 - Feature Coverage**:
   Test each of the core features in isolation (Standard Newton Binomial, Samuel Purba Formula, Singularity Normalization, 16-point Gauss-Legendre Quadrature, Robotics Kinematics FK/IK, Edge IoT Stream generation, CAD Mass Properties, QRIS Payload generation, Exponential Delta Energy).
2. **Tier 2 - Boundary & Corner Cases**:
   - Zero exponents ($n = 0$).
   - Identical bases ($x = y$).
   - Negative powers ($(x - y)^{-m}$).
   - Fractional powers ($n = 0.5$).
   - Negative bases ($x < 0, y > 0$).
   - Asymptotic limits ($x \to \infty$).
   - Singularity inputs ($\frac{d}{dt}$ original formulation vs $\frac{d}{dy}$ corrected).
   - $\alpha = 0$ in Delta Energy.
3. **Tier 3 - Cross-Feature Pairwise Interactions**:
   - High-exponent Binomial combined with BigInt representation.
   - Singularity elimination fed into Robotics Kinematics.
   - Delta Energy divergence fed into IoT payload.
   - Multi-language dictionary localization validation across ID, EN, JA, ZH, DE.
4. **Tier 4 - Real-World Application Scenarios**:
   - Full factory power divergence telemetry simulation.
   - Industrial 3-DOF robotic arm pick-and-place trajectory with universal power dampening.
   - ISO/IEC CAD isometric blueprint mass property verification and QRIS payment lifecycle.

## Deliverables
1. `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\test_e2e_full.js`: Executable Node.js test runner with clear assertions, exiting with 0 on 100% pass rate.
2. `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\TEST_INFRA.md`: Full documentation of test philosophy, feature inventory, tiers, runner command, and pass/fail semantics.
3. `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\TEST_READY.md`: Signal that the E2E test suite is ready with complete coverage summary table.
4. Report in `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\test_writer_e2e\handoff.md`.

## Mandatory Integrity Warning
DO NOT CHEAT. Tests must rigorously evaluate real functionality and mathematical accuracy. A forensic auditor will inspect the tests.


## 2026-10-31T10:17:18Z
[Message] timestamp=2026-10-31T10:17:18Z sender=7567381d-5e1c-47a4-a83a-2046c1bfb72f priority=MESSAGE_PRIORITY_HIGH
content=You are the E2E Test Writer for the Dual Track E2E Testing Track.
Your working directory: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\test_writer_e2e
Your task description is in: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\test_writer_e2e\DISPATCH.md
Read the following files before starting:
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md (MANDATORY)
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\PROJECT.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_1\handoff.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_2\handoff.md
