---
name: your-ui-skill
description: >
  Personal UI/UX design system and judgment contract of [Your Name / Studio] for [target surfaces: e.g. marketing
  sites, SaaS dashboards, desktop tools]. Activate when designing, redesigning, polishing, or auditing UI in those
  surfaces. Do NOT activate for [explicit exclusions: e.g. print posters, backend logic, unrelated design domains].
---

# [Your Name / Studio] UI/UX Skill (`your-ui-skill`)

Each rule lives in **one** file only. Usability rules without user testing are treated as design judgment, not proven
facts.

## Mandatory execution contract

1. **Before writing any UI code:** read `decisions.md` in full (stack, tokens, typography, radii, shadows, grid, and
   explicit bans). Never override it with generic defaults.
2. **Load only the reference files needed for the current task:**
   - `references/criteria.md`: measurable thresholds (contrast, scale, density, accents, viewports).
   - `references/interfaces.md`: rules scoped by screen type (`landing`, `dashboard`, `tool`) and uncovered gaps.
   - `references/motion.md`: timing table, easing curves, interruptibility, and explicit no-animate list.
   - `references/ai-tells.md`: banned patterns and their mandatory replacements.
   - `references/cases.md`: short *Bad vs. Good* layout/CSS pairs (read for principles — never clone layouts).
3. **Before delivering any screen:** run every check in `references/review.md` on the actual rendered output at the
   target viewports defined in `decisions.md` and fix every failing item first.

## Workflow stops *(customize to your real process)*

- **New screen or redesign:** `[e.g. Diagnose → approve → first-screen visual direction → approve → build → review]`.
- **Small scoped edit:** skip straight to build + `references/review.md`.

## Communication & privacy

- Language & tone: `[e.g. English / Spanish, concise, plain design language, no engineering jargon]`.
- Never deploy, commit, or publish private client work without explicit approval.
