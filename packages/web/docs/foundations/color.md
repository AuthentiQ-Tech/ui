# Color

Every color is an M3 color role generated from a seed with Material Color Utilities (2025 spec). Never use hex, rgb, or Tailwind palette names; the default palette is removed, so `bg-blue-500` produces nothing.

## Pairing rule
Each fill has a matching content color. Always use them as pairs:

| Fill | Content |
|---|---|
| `bg-primary` | `text-on-primary` |
| `bg-primary-container` | `text-on-primary-container` |
| `bg-secondary-container` | `text-on-secondary-container` |
| `bg-tertiary-container` | `text-on-tertiary-container` |
| `bg-error` / `bg-error-container` | `text-on-error` / `text-on-error-container` |
| `bg-success-container` | `text-on-success-container` |
| `bg-warning-container` | `text-on-warning-container` |
| `bg-surface*` | `text-on-surface` (primary text), `text-on-surface-variant` (secondary text) |
| `bg-inverse-surface` | `text-inverse-on-surface` |

## Surfaces (tonal elevation)
M3 separates layers by surface tone, not by shadows. From lowest to highest emphasis:
`bg-surface-container-lowest` → `-low` → `bg-surface-container` → `-high` → `-highest`.
- Page background: `bg-surface`.
- Cards on the page: `bg-surface-container-low` (or `-container` on dense dashboards).
- Navigation rail/drawer, dialogs: `bg-surface-container` / `-high`.
- Text fields (filled): `bg-surface-container-highest`.

## Lines
`border-outline-variant` for dividers and quiet borders. `border-outline` only for interactive boundaries that must meet 3:1 (outlined text fields).

## Status
`success` and `warning` are custom roles, harmonized toward the seed so they fit the theme. `error` is native M3. Never convey status by color alone; pair with an icon or text.

## Opacity
Only for M3 disabled treatments: `bg-on-surface/12` containers, `text-on-surface/38` content. Don't invent other opacities.
