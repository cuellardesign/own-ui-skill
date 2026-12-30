# Motion Specification (`motion.md`)

Owner file for all animation timing, easing, interaction rules, and explicit bans. Every animation must answer one job:
**action feedback**, **state change**, **spatial continuity**, or **one authored focal moment**. If removing it loses
nothing, delete it.

## Timing & easing table

| Interaction | Duration (ms) | Easing curve | Allowed CSS properties |
|---|---|---|---|
| Immediate control feedback (press, toggle, hover) | `[100–150 ms]` | `[cubic-bezier(0.16, 1, 0.3, 1)]` | `transform`, `opacity`, `color`, `background-color` |
| Routine state change (tab, dropdown, drawer) | `[150–280 ms]` | `[cubic-bezier(0.16, 1, 0.3, 1)]` | `transform`, `opacity`, `clip-path` |
| Exit / close transition | `[~20–30% faster than enter]` | `[ease-out / cubic-bezier(0.4, 0, 1, 1)]` | `transform`, `opacity` |
| Large view / focal entrance *(marketing only)* | `[400–750 ms]` | `[custom ease-out]` | `transform`, `opacity`, `clip-path`, `filter` |

## Interaction guarantees
- **Interruptible:** `[Yes — never block clicks while transitioning; latest click wins immediately]`.
- **Symmetry:** `[Closing/exiting is as clean as opening — never an abrupt snap]`.
- **Reduced motion:** Always honor `@media (prefers-reduced-motion: reduce)` by removing spatial travel while keeping
  opacity/state confirmation.
- **Mobile motion:** `[Keep lightweight native CSS/WAAPI transitions; drop heavy 3D/scroll-hijack without turning the page static]`.

## Do NOT animate *(explicit bans)*
- Layout-thrashing properties (`width`, `height`, `top`, `left`, `margin`) when `transform` or FLIP works.
- `[e.g. Individual letters inside interactive headlines]`
- `[e.g. Spring/elastic bounce in high-frequency work apps]`
- `[e.g. Decorative looping pulses on static labels or fake sweeping loading bars]`
- `[e.g. Intermediate flash screens ("false starts") during route/view switches]`
