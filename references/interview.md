# Step 1 Interview Protocol (`own-ui-skill`)

Extract concrete, machine-usable UI decisions in 2–4 short rounds (max 3 questions per turn). **Never accept vague
adjectives** (*"clean, modern, minimal, sleek, premium"*). Whenever the designer answers with an adjective, reply with
a concrete binary trade-off (*"Do you mean A or B?"*) or ask them to point to one element on a screenshot.

## Block 1 — Context & real stack (mandatory)
Collect before discussing aesthetics:
1. **Primary surfaces:** which 1–2 surface types does this skill cover? (`marketing/landing`, `SaaS dashboard`,
   `desktop/web tool`, `portfolio/editorial`, `mobile app`) — and what should it explicitly **exclude**?
2. **Real stack:** CSS/UI stack the agent will actually write (`plain CSS + custom properties`, `Tailwind CSS`,
   `CSS Modules`, `Astro / React / Vue / SwiftUI`, motion library if any: `CSS only`, `GSAP`, `Motion/Framer`).
3. **Material available:** does the designer have (a) written project notes, (b) 3–5 approved + 3–5 rejected screens,
   or (c) neither (use **Cold-start mode** below)?

## Block 2 — References (YES / NO)
Ask for **2–3 URLs or screenshots they admire** and **2–3 they dislike** (including AI outputs they rejected).
For every reference, force one concrete answer:
- *"Name one exact trait to keep (spacing, type scale, contrast, pacing) and one trait NOT to copy (brand marks,
  layout gimmicks, color scheme)."*

## Block 3 — Forced polarity choices (blocks vague answers)
Use for any uncovered axis — and as the main interview in **Cold-start mode** (when the designer brings no notes or
screens; mark extracted rules `initial choice — no project case yet`):

| Axis | Pole A | Pole B | Capture |
|---|---|---|---|
| **Density** | Airy editorial (large whitespace, 1 focus per screen) | Compact operational (high info density, tighter padding) | Target padding/gap scale & max line length |
| **Corners** | Sharp / technical (`0–4 px`) | Soft / tactile (`8–16 px` or pill controls) | Exact radius tokens by element |
| **Depth** | Flat surfaces + `1 px` hairlines | Layered shadows / subtle elevation | Border vs. shadow rule |
| **Color** | Strict monochrome + 1 disciplined accent | Expressive brand palette / tinted surfaces | Exact ground, surface, ink, accent roles |
| **Type voice** | Single sans family (weight & scale do the work) | High-contrast display/serif + neutral body sans | Max families + H1/body ratio |
| **Buttons** | Text/border links on content, restrained fills | Bold solid fills for primary actions | Rule scoped per surface type |
| **Motion** | Functional only (fast state feedback, 100–250 ms) | Expressive focal moment + choreographed reveals | Durations, easing, and explicit no-animate list |

## Block 4 — Real-screen critique (when screenshots or notes exist)
For each approved or rejected screen, ask only:
1. *"What exact element made you approve or reject this?"*
2. *"Does this rule apply to every screen you design, or only to `[surface type]`?"*
3. *"What is the single most common thing AI gets wrong when you ask it to build this?"*

## Output of Step 1
Compile 15–20 concrete items (each with `[ ]`, project/context, exact quote or `no exact quote recorded`, outcome,
extracted rule marked as interpretation, and scope) plus a draft token block ready for `template/decisions.md`.
If key gaps remain (browser focus/selection, empty/error states, reduced motion), add at most 3–4 optional proposals at
the bottom clearly tagged `External proposal — no real case yet`. **Stop** and let the designer mark `[x]`.
