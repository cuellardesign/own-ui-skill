# Structural Mistakes in UI Skills (`own-ui-skill`)

Operational audit checklist for Steps 2, 3, and 5. Focuses on **skill architecture failures**, not any single
designer's aesthetic preferences.

| # | Failure mode | Binary detector | Required fix |
|---|---|---|---|
| 1 | **Textbook fluff** | A rule cannot be checked yes/no on a screenshot (*"use good hierarchy"*, *"clean spacing"*). | Rewrite as a measurable threshold or binary ban, or delete it. |
| 2 | **Over-generalized ban** | A rejection from one surface type (e.g. landing page) is written as a global ban across all surfaces. | Scope the rule explicitly (`on marketing pages: X; on tools/dashboards: Y`). |
| 3 | **Multi-file duplication** | The same rule is explained in `SKILL.md` and repeated in two `references/*.md` files, inflating total length past ~450 lines. | Keep the explanation in **one** owner file; replace duplicates with a one-line link. |
| 4 | **Hardcoded aesthetic inside a template or case** | Examples in `cases.md` get cloned verbatim (exact button layout, bar widgets, or hero layout) on unrelated briefs. | Put at the top of `cases.md`: *cases teach the principle, never the layout to clone*; require exploring distinct compositions before coding. |
| 5 | **Missing technical contract** | `decisions.md` is prose about past projects instead of explicit tokens, stack, radii, shadows, and bans — or `SKILL.md` does not mandate reading it. | Convert `decisions.md` into a concrete contract and require reading it before writing UI code. |
| 6 | **Wrong scope on inspection/media rules** | Rules meant for showcased portfolio work (zoom/pause/read) leak onto ambient background photos, or desktop crops break mobile subjects. | State explicitly which image role a rule targets (`showcased work` vs. `ambient photo`) and verify mobile crops visually at target width. |
| 7 | **Unverified or contaminated blind test** | The `without` run saw the skill/notes, used a different model/images, or had broken assets/JS errors not caught before review. | Re-run with strict isolation and require the validity gate in `references/blind-test.md` to pass first. |
| 8 | **Unscoped silent drift in Step 5** | After the blind test, someone rewrites half the skill or adds 80 lines of theory instead of fixing observed defects. | Patch only observed failures (under ~20 lines total, one owner file per fix) and re-test only the affected brief. |
