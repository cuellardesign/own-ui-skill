---
name: own-ui-skill
description: >
  Meta-skill that guides a UI/UX designer through a 5-step process to turn real visual decisions into a personal,
  verifiable AI design skill — backed by a technical contract and proven in a blind A/B test. Activate ONLY when the
  user wants to create, restructure, audit, or blind-test their own reusable UI/UX skill. Do NOT activate for one-off
  CSS/component tweaks, general UI/UX theory questions, single-screen audits, writing a one-off DESIGN.md, or directly
  designing a website or app.
---

# Build Your Own UI/UX Skill (`own-ui-skill`)

Turn a designer's real judgment into a compact, machine-checkable UI skill instead of vague adjectives (*"clean,
modern, premium"*). Match the designer's language. Keep every message short, concrete, and free of engineering jargon.

## Progressive disclosure (load only what the current step needs)

| Step | Read | Purpose |
|---|---|---|
| 1 | `references/interview.md` | Extract real decisions, stack, YES/NO references, and forced trade-offs |
| 2, 3, 5 | `references/common-mistakes.md` | Catch structural flaws before shipping or patching the skill |
| 3 | `template/` | Copy neutral contract and binary reference templates into `<skill-name>/` |
| 4 | `references/blind-test.md` + `scripts/blind-test.mjs` | Run isolated blind A/B tests, validate output, and act on the score |

## Hard constraints

1. **No invented taste.** Quote the designer verbatim only if they wrote or said those exact words. Separate facts from
   your interpretations until confirmed.
2. **Scope every rejection.** Never turn a single-project dislike into a global ban; record *where* it failed and
   *where* it fits.
3. **Single-owner files.** Explain each rule in **one** file only; other files link to it. Keep the generated skill
   compact (~300–450 lines total) so models follow it reliably.
4. **Honest gaps and UX data.** Present usability rules without user testing as design judgment. Mark uncovered
   patterns (long forms, dense tables, auth, checkout) as `No real case yet` — never pad with textbook advice.
5. **Privacy and third-party work.** Strip client prices, emails, keys, and private client work unless explicitly
   approved. Never include screenshots of third-party reference sites — keep only the extracted principle.
6. **No silent shipping.** Never install, commit, or publish the generated skill without explicit approval.

## 5-step workflow (stop for approval after every step)

### Step 1 — Extract decisions & stack
Read `references/interview.md`. Ask for the target skill name (e.g. `studio-ui`), primary product types, and real CSS
stack.
- **If the designer has notes or past work:** extract 15–20 concrete approved, rejected, or changed decisions.
- **Cold-start fallback (no notes, screenshots, or references):** run the forced-choice polarity round in
  `references/interview.md` to establish concrete defaults (mark them `initial choice — no project case yet`).
- Write a reviewable checklist (`draft-decisions.md` or confirm inline) with `[ ]` checkboxes. **Stop** for `[x]`
  confirmation.

### Step 2 — Merge & resolve contradictions
Work only with confirmed `[x]` items. Read `references/common-mistakes.md`.
- Merge duplicates into single-owner themes.
- Surface every contradiction (e.g. a pattern rejected in one surface type but accepted in another) and resolve them
  **one at a time**.
- Present the final rule list and target technical tokens. **Stop for approval.**

### Step 3 — Generate `<skill-name>/` from `template/`
Copy `template/` into `<skill-name>/` and populate it strictly from confirmed rules:
- `SKILL.md` (< 60 lines): crisp activation boundaries, mandatory read of `decisions.md`, routing to `references/`, and
  mandatory pre-delivery pass through `references/review.md`.
- `decisions.md`: concrete technical contract (stack, tokens, type scale, radii, shadows, grid, explicit bans).
- `references/*.md`: binary, measurable rules only. Delete any reference file left nearly empty and note why.
- Include screenshots only from the designer's own shareable work (< 250 KB each); describe rejected work in words.
- Show a short summary (under half a page). **Stop for approval.**

### Step 4 — Blind A/B test
Read `references/blind-test.md`. Propose 3 fictional briefs matching the designer's product types and **wait for
approval**. Build each brief twice in isolated fresh conversations (same prompt, model, and shared assets; zero mid-way
stops; `without` run strictly isolated). Run `scripts/blind-test.mjs`, pass its technical validity gate, present
`compare.html` blind, and reveal `solution.txt` only after all picks are in. **Stop.**

### Step 5 — Diagnose & fix only what failed
- **If the skill wins (3–0 or 2–1):** patch only the concrete weak spots spotted in the winning/losing outputs (keep
  edits small — ideally under ~20 lines total, one file per rule).
- **If the blind test ties or loses (`1–2` or `0–3`):** follow the failure diagnosis protocol in
  `references/blind-test.md` (distinguish vague rules, context bloat, stack mismatch, or stated-vs-actual taste
  conflict), fix root causes, and re-run the failing brief(s) before declaring v1 ready.
- Ask where (if anywhere) the designer wants to install or publish the finished skill.
