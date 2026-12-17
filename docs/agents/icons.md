# Icon style guide

Read this when you draw, review, or change an icon. Read this before opening a vector tool. The pipeline rejects files that break these rules.

## Rules

The grid is 24×24. Padding is 2. The live area is 20×20. There is one optical size. At 16 and 20 the same file scales. If a counter closes up, simplify the 24 grid. Do not add a second master.

Stroke is 1.75. Caps and joins are round. Rectangular corners are 2. Strokes sit on the coordinate grid as authored. The build does not rewrite 1.75 into 2.

Keylines, measured on the 24 grid:

- Circle: diameter 20.
- Square: 18.
- Portrait rectangle: 16×20.
- Landscape rectangle: 20×16.

Eight rules:

1. One weight only. No hairlines and no mixed weights.
2. Soft geometry. Corners are 2 or full circles. No sharp miters, serifs, stickers, or gradients.
3. Two tones. Primary shapes use `class="tone-1"`. Secondary shapes use `class="tone-2"` and are fills. Tone-2 is never a second outline.
4. Align to the keyline optically. Circles sit on the 20 circle. Triangles may pass the square keyline slightly.
5. Names are objects. Files are kebab-case. Components are PascalCase plus `Icon`.
6. A filled form is the same silhouette with the interior swapped to a tone-1 fill. `IconButton` `selectedIcon` uses the `.filled.svg` file.
7. No text, letters, or trademarks inside a glyph. A/B is two panes. The network icon is our own mark, tagged `dante`, and it is not the Dante logo.
8. Nothing touches the viewBox edge. The build rejects leftover transforms, stray groups, stray ids, `script`, `foreignObject`, and external references.

`tone1` and `tone2` props accept an M3 role name. They map to `var(--md-sys-color-<role>)`. They do not accept raw colors. Defaults: tone-1 is `currentColor`, tone-2 is `color-mix(in srgb, currentColor 40%, transparent)`.

Under `[data-contrast="high"]`, tone-2 resolves to tone-1. The `tone2` prop is ignored in that mode.

Do: a mic capsule as a round-rect, tone-1 stroke, tone-2 fill inside the capsule.
Don't: a second outline in a thinner stroke, a drop shadow, or the letters "MIC".

Filled forms are required for `check`, `home`, `dashboard`, `settings`, `filter`, `favorite`, `visibility`, `lock`, `notification`, `mic`, `speaker`, `mute`, `solo`, `bypass`, `record`, `loop`, `link`, and `play`.

Animation parts use `data-part`. Metadata lists the kind and the parts. Kinds are `draw`, `pop`, `loop`, and `morph`. Motion uses `--md-sys-motion-*`. `prefers-reduced-motion: reduce` disables every animation.

Source SVG must stay valid for a later `react-native-svg` generator. No web-only elements.

## Commands

- `pnpm --filter @authentiq-tech/icons build` validates, optimizes, and generates components.
- `pnpm exec authentiq-ui search <name>` finds an icon once search exists.

## Files

- [illustrations.md](illustrations.md)
- [../decisions/0007-icons-package.md](../decisions/0007-icons-package.md)
- [../decisions/0008-icon-animation.md](../decisions/0008-icon-animation.md)
- [../decisions/0009-high-contrast-tones.md](../decisions/0009-high-contrast-tones.md)
- [../decisions/0010-single-icon-grid.md](../decisions/0010-single-icon-grid.md)
- [../plan.md](../plan.md) for the name list.
