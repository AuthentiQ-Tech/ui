# Illustrations

Read this when you draw or change an illustration. Read [icons.md](icons.md) first. Illustrations use the same tone language at a larger canvas.

## Rules

- viewBox is `0 0 320 240`.
- Stroke is 12. Caps and joins are round. Tone-2 is a fill, never a second stroke.
- The drawing must stay readable at 160 px width.
- Default roles are `primary`, `primary-container`, `surface-container`, `surface-container-high`, and `outline-variant`.
- Props may switch the accent pair to secondary or tertiary. Surface and outline roles stay.
- High contrast collapses tone-2 into tone-1. Surface and outline roles stay, because the theme already shifts them.
- Allowed paint is the two tone classes plus `var(--md-sys-color-*)` for the roles above. No hex. No gradients.
- Mark staged parts with `data-part`. Every illustration has an `enter` sequence. `hero`, `engine-disconnected`, `setup-record`, and `welcome` also have an opt-in `idle`.
- `prefers-reduced-motion: reduce` shows the final frame and does not loop.

## Commands

- `pnpm --filter @authentiq-tech/icons build`

## Files

- [icons.md](icons.md)
- [../plan.md](../plan.md) for the illustration name list.
