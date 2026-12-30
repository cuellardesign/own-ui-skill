# Interface Patterns by Surface (`interfaces.md`)

Owner file for component behavior scoped by screen type. Present usability rules without user tests as design judgment.

## 1. Landing / marketing pages
- **Navigation:** Max `[4–5]` top-level links in one row; `[hide on scroll down / sticky compact]`; dedicated mobile menu.
- **Proof & hierarchy:** `[e.g. Real work and trust proof before pricing; separate real clients from concept work]`.
- **Buttons & CTAs:** `[Style matching decisions.md; one clear primary action per viewport]`.

## 2. Dashboards & data views
- **Density & alignment:** `[e.g. Tabular numerals (`tabular-nums`) on every metric/table column; left-align text, right-align numbers]`.
- **Container discipline:** `[e.g. Avoid nested cards; separate groups via spacing or 1px hairlines]`.
- **Controls:** `[e.g. Keep filters inline only for top 2–3 dimensions; tuck secondary controls into a popover/menu]`.

## 3. Working tools & desktop/web apps
- **Primary workspace:** `[e.g. Main artifact fills the canvas; keep only essential actions visible, move secondary options to a menu]`.
- **Action visibility:** `[e.g. Never hide critical actions behind hover-only triggers]`.
- **Safety:** `[e.g. Require explicit confirmation for bulk or destructive actions; support undo on reversible decisions]`.

## 4. Shared states & browser details
- **Loading:** Show real step/progress state; never fake sweeping overlays.
- **Errors & empty states:** State what failed and the exact recovery step in one plain sentence (no apologies); empty
  states point directly to the first action.
- **Keyboard & browser surfaces:** Visible focus ring, full keyboard operability, themed `::selection` / scrollbar
  matching `decisions.md`, and exact action verbs on buttons (*"Save changes"*, not *"Submit"*).

## Gaps *(keep honest — do not fill with theory until you have real cases)*
- **Long multi-step forms:** `No real case yet.`
- **Dense editable tables (sorting, bulk edit, pagination):** `No real case yet.`
- **Sign-up, login & account recovery:** `No real case yet.`
- **Checkout & payments:** `No real case yet.`
