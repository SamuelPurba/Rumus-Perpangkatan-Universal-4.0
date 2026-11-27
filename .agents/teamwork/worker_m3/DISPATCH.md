# Task Assignment: Worker M3 (Accessibility & UX Humanization HTML Specialist)

## Objective
Implement semantic HTML landmarks, complete ARIA accessibility standards, and the full UX Humanization DOM structures in `index.html` according to `PROJECT.md` and Explorer 2 & 3 handoffs:

## Exclusive File Ownership
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\index.html`

## Requirements to Implement in `index.html`:
1. **Semantic HTML Landmarks**:
   - Wrap navigation in `<nav class="sidebar" aria-label="Main Navigation">`.
   - Wrap header in `<header class="top-bar">`.
   - Wrap content in `<main class="main-content" id="main-content">`.
   - Use `<section>` with proper headings and `id` for each tab panel.
2. **Complete ARIA Attributes**:
   - Navigation menu: `role="tablist"` on container.
   - Nav items: `role="tab"`, `aria-selected="true/false"`, `aria-controls="tabId"`, `id="tab-btn-tabId"`.
   - Tab content panels: `role="tabpanel"`, `aria-labelledby="tab-btn-tabId"`.
   - Dynamic outputs: `aria-live="polite"` on results (`#res-std-val`, `#res-sam-val`, `#res-error-val`, `#iot-json-log`, `#energy-log-output`).
   - Accessible names / `aria-label`s on all icon-only buttons.
3. **UX Humanization Components in DOM**:
   - **Interactive Guided Tour Markup**:
     Add `#samuel-tour-overlay` container with `role="dialog"`, `aria-modal="true"`, `aria-labelledby="tour-step-title"`, close button, step badge, content, next/prev/skip buttons.
     Add top bar trigger button: `<button id="btn-start-tour" class="btn btn-outline" aria-label="Mulai Panduan Interaktif">🚀 Panduan Cepat (Tour)</button>`.
     Add mobile hamburger button in top-bar: `<button id="btn-mobile-menu" class="mobile-menu-btn" aria-label="Buka Navigasi" aria-expanded="false">☰</button>`.
   - **Contextual Tooltip Triggers**:
     On all calculator input labels ($x, y, n, k, \frac{d}{d\text{var}}$, quadrature nodes, error rates), add accessible `<button type="button" class="help-tooltip-trigger" aria-label="..." aria-describedby="...">?</button>`.
   - **Expanded 22-Term Math Dictionary**:
     Expand the `#dictionary` tab to include all 6 missing canonical entries (Singularity Elimination, IEEE 754 precision, Asymptotic Limit Invariance, Non-Elementary Integration, Robotics FK/IK, and IoT Power Divergence) in Indonesian, English, Japanese, Chinese, and German cards.
     Add the `#quick-glossary-drawer` slide-out drawer markup with search bar and instant term cards.
   - **Toast & Error Recovery Containers**:
     Add `<div id="toast-container" class="toast-container" aria-live="polite"></div>`.
     In `#calculator`, add conversational error recovery banner placeholder container.
4. **Dead Link & Dynamic Metric Fixes**:
   - In `#energy-dashboard` line 1655, fix broken PDF link to point to existing `Rumus Perpangkatan Universal 4.0.pdf`.
   - Ensure the 8 metric elements have appropriate IDs and default values.

## Mandatory Integrity Warning
DO NOT CHEAT. All implementations must be genuine. A teamwork_auditor will independently verify your work.

## Working Directory
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m3`

## Output
Write report to:
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m3\handoff.md`

## 2026-10-31T10:19:09Z
[Message] timestamp=2026-10-31T10:19:09Z sender=7567381d-5e1c-47a4-a83a-2046c1bfb72f priority=MESSAGE_PRIORITY_HIGH content=You are Worker M3 (Accessibility & UX Humanization HTML Specialist).
Your working directory: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m3
Your detailed task assignment is in: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m3\DISPATCH.md
Read the following files before starting:
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md (MANDATORY)
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\PROJECT.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_2\handoff.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_3\handoff.md

Exclusive Write Ownership:
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\index.html`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. A teamwork_auditor will independently verify your work.

Your Tasks:
1. Add semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<section>`).
2. Add full ARIA attributes: `role="tablist"` on nav menu, `role="tab"`, `aria-selected`, `aria-controls` on nav items, `role="tabpanel"`, `aria-labelledby` on tab sections, and `aria-live="polite"` on dynamic calculation & stream outputs.
3. Add accessible names / `aria-label`s on all icon buttons.
4. Add the 6-step guided walkthrough modal structure (`#samuel-tour-overlay`) and top-bar launch button (`#btn-start-tour`) and mobile hamburger button (`#btn-mobile-menu`).
5. Add dual-layer tooltip trigger buttons on all calculation inputs ($x, y, n, k, \frac{d}{d\text{var}}$, quadrature nodes, error rates).
6. Expand `#dictionary` tab with the 6 missing canonical entries (Singularity Elimination, IEEE 754 precision, Asymptotic Limit Invariance, Non-Elementary Integration, Robotics FK/IK, and Power Divergence) in 5 languages, and add the `#quick-glossary-drawer` slide-out markup.
7. Add `#toast-container` and conversational error recovery placeholder in `#calculator`.
8. Fix broken PDF link in `#energy-dashboard` (line 1655) to point to `Rumus Perpangkatan Universal 4.0.pdf`.
9. Write your report to:
   c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m3\handoff.md
10. Send a message to the Project Orchestrator with summary when done. Keep progress.md updated.
