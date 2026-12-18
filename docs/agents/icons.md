# Icon style guide

Read this when you draw, review, or change an icon. Read this before opening a vector tool. The pipeline rejects files that break these rules.

Use the [six required checks](../../packages/web/docs/review/checklist.md) including layout tests and independent review for every change, even a one-off product request.

## Rules

The grid is 24×24. Padding is 2. The live area is 20×20. There is one optical size. At 16 and 20 the same file scales. If a counter closes up, simplify the 24 grid. Do not add a second master.

Stroke is 1.5. Use round caps and joins. Ease corners into the contour with tangent curves. Keep narrow forms open at 16 px.

Keylines, measured on the 24 grid:

- Circle: diameter 20.
- Square: 18.
- Portrait rectangle: 16×20.
- Landscape rectangle: 20×16.

Eight rules:

1. One weight only. No hairlines and no mixed weights.
2. Soft geometry. Use a 2 unit radius as a starting point, then ease into longer curves where the silhouette permits. No sharp miters, serifs, stickers, or gradients.
3. Use one unfilled tone-1 stroke for the default icon. Reserve tone-2 for the shaded face of an illustration. Name each moving part with data-part.
4. Align to the keyline optically. Circles sit on the 20 circle. Triangles may pass the square keyline slightly.
5. Names are objects. Files are kebab-case. Components are PascalCase plus `Icon`.
6. A filled form is the same silhouette with the interior swapped to a tone-1 fill. `IconButton` `selectedIcon` uses the `.filled.svg` file.
7. Avoid lettering and trademarks. The approved A/B control and language symbol use drawn letterforms because their actions depend on those conventions. Keep new glyphs free of lettering. The network icon is our own mark, tagged `dante`, and it is not the Dante logo.
8. Nothing touches the viewBox edge. The build rejects leftover transforms, stray groups, stray ids, `script`, `foreignObject`, and external references.

`tone1` and `tone2` props accept an M3 role name. They map to `var(--md-sys-color-<role>)`. They do not accept raw colors. Set only `tone1` for new work. It defaults to `currentColor`. The second plane uses 40% of the resolved first tone. The separate `tone2` override remains for existing callers.

Under `[data-contrast="high"]`, tone-2 resolves to tone-1. The `tone2` prop is ignored in that mode.

Draw a microphone capsule as a rounded rectangle with an open interior and a separate curved cradle.
Don't: a second outline in a thinner stroke, a drop shadow, or the letters "MIC".

Filled forms are required for `check`, `home`, `dashboard`, `settings`, `filter`, `favorite`, `visibility`, `lock`, `notification`, `mic`, `speaker`, `mute`, `solo`, `bypass`, `record`, `loop`, `link`, and `play`.

Animation parts use `data-part`. Metadata lists the kind and the parts. Kinds are `draw`, `pop`, `loop`, and `morph`. Motion uses `--md-sys-motion-*`. `prefers-reduced-motion: reduce` disables every animation.

Source SVG must stay valid for a later `react-native-svg` generator. No web-only elements.

### Line icons and tinted illustrations

Choose a recognizable contour. Let negative space define the doorway in Home and the gap in Pause. The two open paths meet along the perimeter of Play and close into separate bars in Pause. Keep all four shapes clear at 16 px. A cue must explain direction, depth or action. Skip ornamental marks.

Record one precise use in `packages/icons/meanings.json` before drawing. Verify the product label, handler and nearest competing action. The manifest, docs galleries and CLI consume this text. See the [drawing skill](../../packages/web/skills/m3-create-icon/SKILL.md).

For paired motion use matching path commands, paint, order and part names. Register endpoints in `pairs` in the generator. The build emits a component such as `HomeBackMorph`. Switch `active` on the same mounted component. CSS transitions interpolate the paths in supporting browsers. WebKit uses native SVG animation where CSS path transitions are unavailable. Reduced motion shows the endpoint immediately. For independent assets use `animate="enter"` or `animate="exit"`. Choose a hover owner with `hover="self"`, `"parent"` or `"grandparent"` according to DOM depth.

### Motion ownership

Check [stylesheet layering](../../packages/web/docs/foundations/theming.md) and inspect the computed glyph size in the consuming control. When the host owns a loop, suppress the asset loop. Pause a quarter of the way through, change variant, and check the same arc and phase remain. See [LoadingIndicator](../../packages/web/src/components/loading-indicator.tsx) and [its browser test](../../apps/docs/e2e/waits.spec.ts). For directional art, decide which parts mirror with reading order. Check the start and end separately to catch double mirroring.

In a dismissing host, let the host carry persistent glyphs such as Close. Compare the optical center against the button at entry, rest and halfway out. Check that a rapid reopen leaves one complete glyph with a visible focus ring. Test an independent exit only when the icon itself changes meaning. See [overlay review](visual-reference.md#review-both-layers-of-an-overlay).

For a glyph at a scroll boundary, focus the control and scroll the content to its end. Check both the stroke and the entire focus outline. In a sheet header, measure Close against the viewport as well as the glyph against its button. See [scroll review](visual-reference.md#check-the-scroll-boundary).

For an outline and filled pair, use the same viewBox and optical center. Compare the ink at both endpoints and halfway through a change inside the actual button. Watch for a doubled edge, a disappearing counter or a shifting baseline. Equal SVG rectangles alone cannot prove alignment. Try the single-glyph fallback as well. See [navigation review](visual-reference.md#resize-a-live-selection).

Review a paired command at the [width where its label wraps](visual-reference.md#test-the-width-where-a-row-wraps). In TopAppBar, one PlayPauseMorph stays mounted beside two labels sharing a grid cell. The wider label reserves space and only the active label is exposed. Check the button row and the center of the ink during reversal.

## Commands

- `pnpm --filter @authentiq-tech/icons build` validates, optimizes, and generates components.
- `pnpm exec authentiq-ui search <name>` finds an icon by name or intended use.

## Files

- [illustrations.md](illustrations.md)
- [../decisions/0007-icons-package.md](../decisions/0007-icons-package.md)
- [../decisions/0008-icon-animation.md](../decisions/0008-icon-animation.md)
- [../decisions/0009-high-contrast-tones.md](../decisions/0009-high-contrast-tones.md)
- [../decisions/0010-single-icon-grid.md](../decisions/0010-single-icon-grid.md)
- [../plan.md](../plan.md) for the name list.

## Part motion

Follow [the motion authoring procedure](../../packages/web/skills/m3-create-icon/SKILL.md#author-one-action-per-drawing). Define the initiating detail, physical anchor, response and settling order for every part. Verify the closest competing action without labels. A whole-drawing lift alone is insufficient. Test in the real host, then commit each drawing separately.
