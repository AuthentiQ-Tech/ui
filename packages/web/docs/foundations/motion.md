# Motion

M3 Expressive motion is spring-based. Springs are converted to CSS `linear()` easings with matching durations.

| Utility | Use |
|---|---|
| `motion-fast-spatial` | Small things moving or resizing: buttons, switches, chips (expressive scheme overshoots slightly) |
| `motion-default-spatial` | Medium: cards expanding, sheets, menus opening |
| `motion-slow-spatial` | Large: full-screen transitions |
| `motion-fast-effects` | Color/opacity on small things (state layers) |
| `motion-default-effects` | Fades, color changes on medium surfaces |
| `motion-slow-effects` | Large fades, ripples |

Spatial = position, size, shape (can overshoot). Effects = color, opacity (never overshoot). Pair a utility with `transition-*` properties, e.g. `transition-[transform] motion-default-spatial`.

`data-motion="standard"` on `<html>` switches to calmer springs. `prefers-reduced-motion` sets all durations to 0 automatically.

Rules: animate `transform` and `opacity`; avoid animating layout properties on lists. No CSS `ease-in-out`, no custom durations.

Ripple plays expansion and release at ¼ speed. This rate is independent of the spatial and effects durations on its parent. Reduced motion skips waves.

For discrete numeric changes use [rolling digits](value-controls.md#rolling-digits). Apply the slow-effects spring to the changed places only. Keep readouts driven by a live signal immediate.
