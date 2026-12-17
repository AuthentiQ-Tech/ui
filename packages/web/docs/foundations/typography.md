# Typography

The default Tailwind text sizes (`text-sm`, `text-lg`, ...) are removed. Use M3 type roles; each sets size, line height, tracking, and weight together.

| Role | Size/line (px) | Use |
|---|---|---|
| `text-display-large/medium/small` | 57/64, 45/52, 36/44 | Hero numbers, marketing only |
| `text-headline-large/medium/small` | 32/40, 28/36, 24/32 | Page titles |
| `text-title-large/medium/small` | 22/28, 16/24, 14/20 | Section and card titles, app bar |
| `text-body-large/medium/small` | 16/24, 14/20, 12/16 | Paragraphs, table cells |
| `text-label-large/medium/small` | 14/20, 12/16, 11/16 | Buttons, chips, field labels, captions |

Add `-emphasized` (e.g. `text-title-medium-emphasized`) for M3 Expressive emphasis: heavier weight, same metrics. Use it for the one thing on a screen that should pop (a key figure, the active section title), not for whole paragraphs.

Typefaces: `font-brand` (display, headline, title-large) and `font-plain` (everything else, the default body font). Products load the fonts (e.g. `next/font`) and may override `--md-ref-typeface-brand` / `--md-ref-typeface-plain`.

Rules:
- Max three type roles inside one card.
- Numbers in tables and meters: add `tabular-nums`.
- Never set `font-bold` on body text to fake hierarchy; pick a role.
