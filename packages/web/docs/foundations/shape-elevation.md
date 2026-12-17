# Shape and elevation

## Shape (corner radius)
Default Tailwind radii are removed. M3 Expressive scale:

| Utility | px | Typical use |
|---|---|---|
| `rounded-none` | 0 | Full-bleed media |
| `rounded-extra-small` | 4 | Text fields (top corners), menus items |
| `rounded-small` | 8 | Chips, snackbars, pressed small buttons |
| `rounded-medium` | 12 | Cards, square small buttons |
| `rounded-large` | 16 | Navigation drawer, FAB, large cards |
| `rounded-large-increased` | 20 | Expressive emphasis |
| `rounded-extra-large` | 28 | Dialogs, bottom sheets, large buttons |
| `rounded-extra-large-increased` | 32 | Expressive containers |
| `rounded-extra-extra-large` | 48 | Hero containers |
| `rounded-full` | pill | Buttons, icon buttons, badges |

Expressive pattern: shapes change with state (pressed buttons tighten, selected toggles morph). Library components already do this; don't add your own.

## Elevation
M3 prefers tonal surfaces (see Color) over shadows. Shadows only for things that float: `shadow-level1` (elevated button, resting FAB-like items), `shadow-level2` (hovered elevated), `shadow-level3` (menus, FAB, navigation bar when scrolled), `shadow-level4`/`level5` (rare). `shadow-level0` removes it.

Never put a shadow on every card. A card is `bg-surface-container-low rounded-medium` with no shadow.
