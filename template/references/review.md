# Pre-Delivery Self-Correction Checklist (`review.md`)

Mandatory gate before presenting any designed screen or auditing an existing one. Every item must pass **yes/no** on
the actual rendered/built output (not just source code).

## When auditing an existing page
Critique only fixable flaws inside the page (layout, hierarchy, contrast, imagery, copy, speed, mobile, usability) —
never external business factors. Format every finding as: **What fails → Where → Concrete fix**.

## Pre-delivery binary gate
- [ ] **Contract compliance (`decisions.md`):** Correct CSS stack, exact color/type/radius/elevation tokens, and `0`
  violations of explicit prohibitions.
- [ ] **Distinct direction:** Main visual idea is specific to this brief (not interchangeable with another sector and
  not cloned from `cases.md`).
- [ ] **Zero banned patterns (`references/ai-tells.md`):** Every banned pattern checked and replaced.
- [ ] **Measurable thresholds (`references/criteria.md`):** Contrast passes (including text over photos), H1 fits above
  the fold, no duplicate facts/CTAs on the same screen, images unstretched and within weight budget.
- [ ] **Surface rules & states (`references/interfaces.md`):** Loading, empty, error, hover/focus, keyboard navigation,
  and confirmation/undo for destructive or bulk actions verified.
- [ ] **Motion (`references/motion.md`):** Every animation has clear intent, is interruptible, avoids banned
  properties, and respects `prefers-reduced-motion`.
- [ ] **Rendered check at target viewports:** `0 px` horizontal overflow, `0` broken images, `0` console/page errors,
  mobile crop preserves the main subject, and untouched screens remain intact.
- [ ] **Permissions:** Explicit approval before displaying private client work or publishing.
