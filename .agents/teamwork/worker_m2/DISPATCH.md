# Task Assignment: Worker M2 (Responsive Layout, Mobile 320px & A11y CSS Specialist)

## Objective
Implement all styling, layout, mobile responsiveness, and CSS accessibility enhancements in `style.css` according to `PROJECT.md` and survey findings:

## Exclusive File Ownership
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\style.css`

## Requirements to Implement in `style.css`:
1. **Mobile Responsiveness (320px to 768px)**:
   - Add media queries for `@media (max-width: 768px)` and `@media (max-width: 480px)`:
     - Collapse the fixed `.sidebar` into an offscreen/slide-out drawer with `.sidebar.open` toggle.
     - Set `.main-content` to `margin-left: 0; width: 100%; padding: 1rem;`.
     - Add hamburger toggle button styling (`.mobile-menu-btn`) visible on mobile screens.
     - Guarantee ZERO horizontal scroll or negative width on 320px viewports.
2. **Strict `.agents/AGENTS.md` Anti-Collision Compliance**:
   - Master grid geometry: `grid-template-columns: minmax(320px, 390px) minmax(420px, 1fr)` stacking at 1080px to `1fr`.
   - `min-width: 0; width: 100%` on grid items.
   - Fixed avatar wrapper geometry `130px x 130px` with pinned ring and verified badge.
   - Text wrapping `word-break: break-word` across all titles, descriptions, metadata.
   - File matrix download buttons stacking vertically on mobile (`flex-direction: column; width: 100%`).
   - Isolated horizontal scroll on `<pre id="bibtex-code-block">` (`max-width: 100%; overflow-x: auto;`).
3. **Accessibility (a11y) CSS**:
   - Prominent focus rings: `:focus-visible { outline: 2px solid var(--accent-cyan); outline-offset: 2px; }`.
   - Minimum $48 \times 48\text{ px}$ touch target dimensions for interactive controls (`min-height: 48px; min-width: 48px; display: inline-flex; align-items: center; justify-content: center;`).
   - Fix contrast ratio: update `--text-muted` to `#94a3b8` or lighter to satisfy WCAG AA (>= 4.5:1).
4. **Humanization UI Styles**:
   - Tour overlay, spotlight, and popover styles (`#samuel-tour-overlay`, `.tour-spotlight`, `.tour-popover`, `.tour-step-badge`).
   - Contextual tooltip styles (`#global-tooltip-container`, `.help-tooltip-card`, `.help-tooltip-trigger`).
   - Slide-out quick dictionary drawer styles (`#quick-glossary-drawer`, `.drawer-backdrop`, `.drawer-body`).
   - Conversational recovery card styles (`.conversational-error-card`, `.btn-recovery-primary`, `.btn-recovery-secondary`).
   - Glassmorphic toast notification styles (`#toast-container`, `.glass-toast`, `.toast-success`, `.toast-error`).

## Mandatory Integrity Warning
DO NOT CHEAT. All implementations must be genuine. A teamwork_auditor will independently verify your work.

## Working Directory
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m2`

## Output
Write report to:
`c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m2\handoff.md`


## 2026-10-31T10:19:00Z
[Message] timestamp=2026-10-31T10:19:00Z sender=7567381d-5e1c-47a4-a83a-2046c1bfb72f priority=MESSAGE_PRIORITY_HIGH content=You are Worker M2 (Responsive Layout, Mobile 320px & A11y CSS Specialist).
Your working directory: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m2
Your detailed task assignment is in: c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m2\DISPATCH.md
Read the following files before starting:
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\ORIGINAL_REQUEST.md (MANDATORY)
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\AGENTS.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\PROJECT.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_2\handoff.md
- c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\explorer_survey_3\handoff.md

Exclusive Write Ownership:
- `c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\style.css`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. A teamwork_auditor will independently verify your work.

Your Tasks:
1. Implement full mobile responsive layout in `style.css` for screens <= 768px down to 320px. Ensure the fixed sidebar collapses into a slide-out drawer, `.main-content` expands to 100% with `margin-left: 0`, and a hamburger button style is provided. Zero horizontal blowout on 320px screens!
2. Strict compliance with `.agents/AGENTS.md` anti-collision layout rules (avatar box geometry, min-width: 0, word-wrap, mobile file matrix wrapping).
3. Implement prominent `:focus-visible` focus rings for keyboard navigation.
4. Enforce minimum 48x48px touch targets for interactive controls.
5. Fix contrast ratio on `--text-muted` to meet WCAG AA (>= 4.5:1).
6. Add CSS styles for tour overlay/popover, contextual tooltips, quick glossary drawer, conversational error cards, and toast notifications.
7. Write your report to:
   c:\Rumus\Rumus-Perpangkatan-Universal-4.0-main\.agents\teamwork\worker_m2\handoff.md
8. Send a message to the Project Orchestrator with summary when done. Keep progress.md updated.
