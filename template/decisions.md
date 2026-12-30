# UI Technical Contract (`decisions.md`)

Read this file in full before writing any UI code. Replace every `[placeholder]` with concrete values confirmed in
Steps 1–2. Remove any row that does not apply to your work.

## 1. Scope & stack
- **Primary surfaces:** `[e.g. Marketing landing pages, Desktop tools]`
- **Explicit exclusions:** `[e.g. Print posters, Native iOS]`
- **CSS / UI stack:** `[e.g. Plain CSS + CSS custom properties / Tailwind v4 / CSS Modules]`
- **Framework & motion:** `[e.g. Astro + vanilla JS / React + Motion / CSS transitions only]`
- **Target viewports:** Desktop `[e.g. 1440×900]` · Mobile `[e.g. 390×844 or N/A for desktop-only tools]`

## 2. Color tokens *(roles, not just hex codes)*
- **Theme mode:** `[Light only / Dark only / Both]`

| Role | Token | Value | Usage constraint |
|---|---|---|---|
| Ground | `--bg` | `[#...]` | Main page/canvas background |
| Surface | `--surface` | `[#...]` | Cards, panels, inputs (must stay distinct from `--bg`) |
| Primary ink | `--ink` | `[#...]` | Headlines and body copy |
| Muted ink | `--ink-muted` | `[#...]` | Secondary labels (still meets contrast floor in `criteria.md`) |
| Accent | `--accent` | `[#...]` | Max `[1 / 2]` accents; reserved for `[primary CTA / active state]` |
| Hairline / border | `--border` | `[#... / rgba(...)]` | Structural separation |
| Semantic (danger / ok) | `--danger` / `--ok` | `[#...]` / `[#...]` | Destructive actions & status feedback only |

## 3. Typography & scale
- **Display / headings:** `[Font name, weights, tracking e.g. -0.02em]`
- **Body / UI:** `[Font name, base size e.g. 16px, line-height e.g. 1.5]`
- **Mono / data *(if used)*:** `[Font name + font-variant-numeric: tabular-nums]`
- **Max font families per page:** `[1 or 2]` · **Min text size:** `[e.g. 14px body / 12px meta]`

## 4. Radii, borders & elevation
- **Radii:** Containers `[e.g. 0px / 8px / 16px]` · Buttons/inputs `[e.g. 4px / 8px / 999px]` · Media `[e.g. 0px / 8px]`
- **Elevation rule:** `[e.g. Flat + 1px borders / Subtle offset shadow only on floating popovers — never zero-offset glow]`
- **Nested containers:** `[e.g. Max 1 level — no card-inside-card unless functionally distinct]`

## 5. Layout, grid & density
- **Container max-width:** `[e.g. 1280px]` · **Outer gutter:** Desktop `[e.g. 48px]` / Mobile `[e.g. 20px]`
- **Density mode:** `[Airy editorial / Balanced / Compact operational]` · **Max paragraph measure:** `[e.g. 60–72ch]`
- **Hero / first-screen rule:** `[e.g. No default hero template — evaluate 3 distinct compositions before building]`

## 6. Explicit prohibitions *(non-negotiable)*
- `[Ban 1 — scoped to surface, e.g. No filled pill buttons on editorial marketing pages]`
- `[Ban 2 — e.g. No hover-only critical actions in desktop tools]`
- `[Ban 3 — e.g. No duplicate phone numbers, stats, or primary CTAs on the same screen]`
- `[Ban 4 — e.g. Never pad missing patterns with generic theory; check interfaces.md gaps]`
