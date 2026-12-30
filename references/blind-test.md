# Blind A/B Test Protocol (`own-ui-skill`)

Operational protocol for Step 4 and failure diagnosis for Step 5.

## 1. Select 3 fictional briefs (stop for approval)
Pick 3 invented briefs matching the skill's declared surface types — never the designer's own past projects. Default
trio for general UI/UX skills:
1. **Business landing page** — a real-feeling local or craft business with 2–3 shared local images.
2. **Working tool / app screen** — interactive controls, secondary options, and a bulk or destructive action.
3. **Declutter an overcrowded page** — one shared messy `original.html` full of template/AI clichés plus 2 shared
   images, redesigned from scratch.

*(If the designer's skill excludes one of these — e.g. dashboard-only — swap that brief to match their real work.)*

## 2. Isolation contract
Run each brief twice in **separate fresh conversations**:
- **Identical:** model, word-for-word prompt, shared images (and `original.html` for Brief 3).
- **No mid-way stops:** deliver finished, self-contained `index.html` files in one pass so the designer cannot steer
  either version.
- **`without` run:** strictly forbidden from reading `<skill-name>/`, `own-ui-skill/`, draft decisions, designer notes,
  or other UI skills.
- **`with` run:** reads only `<skill-name>/SKILL.md`, `decisions.md`, and its `references/`.

Save outputs in:
```text
tests/raw/
  e1-with/index.html      e1-without/index.html
  e2-with/index.html      e2-without/index.html
  e3-with/index.html      e3-without/index.html
```
Copy the shared `img/` folder into each pair so `./img/...` paths match identically.

## 3. Run capture & technical validity gate
```bash
node scripts/blind-test.mjs ./tests
```
**Before showing `tests/compare.html` to the designer, verify script stdout:**
- `brokenImages=0` and `httpErrors=0` on every version (if broken or 404, fix the relative asset copy and re-run — do not judge a broken build).
- `pageErrors=0`, `consoleErrors=0`, and no `WARN` navigation failures (if a build crashed at runtime, fix or note it transparently).
- Do **not** open or print `tests/solution.txt` before all picks are recorded.

## 4. Reveal & post-test decision matrix
Collect all picks (`A` or `B`) plus 1–2 lines on *why* for each brief. Open `tests/solution.txt` and act on the result:

| Score (with skill) | Diagnosis | Next action (Step 5) |
|---|---|---|
| **3–0** | Skill beats baseline reliably. | Patch only subtle weak spots noted in the winning versions (≤ 20 lines total). Optional 1-brief spot check. |
| **2–1** | Skill works overall, one surface type or rule misfired. | Inspect the losing brief: tighten only the missing/conflicting rule for that surface and re-test that 1 brief blind. |
| **1–2 or 0–3** | Skill is **hurting or being ignored**. Diagnose before editing: (a) rules too vague to override defaults, (b) skill too long (> 450 lines) diluting attention, (c) rules conflict with the designer's *actual* visual preference vs. what they said in Step 1, or (d) cases caused awkward layout cloning. | Cut bloat, replace vague rules with binary tokens/bans in `decisions.md`, resolve the stated-vs-actual taste gap with the designer, and re-run the failing briefs blind. Do not ship until the skill wins. |
