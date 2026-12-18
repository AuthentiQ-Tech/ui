# Illustrations

Read this when you draw or change an illustration. Read [icons.md](icons.md) first. Illustrations use the same tone language at a larger canvas.

Use the [six required checks](../../packages/web/docs/review/checklist.md) including layout tests and independent review for every change, even a one-off product request.

## Rules

- viewBox is `0 0 320 240`.
- Stroke is 10. Caps and joins are round. Tone-2 is a fill, never a second stroke.
- The drawing must stay readable at 160 px width and in the smallest real slot. Check the 96 px compact EmptyState beside its default counterpart.
- Carry the icon family’s rounded outlines into the scene. Set one foreground role. Shade one structural face at 40% of that role. Keep negative space around sockets, handles and other defining features when high contrast merges both tones.
- Show a specific action on a specific object. For setup-device the incoming arrow crosses the top edge of a two-input interface. The face carries sockets and a level meter. Keep the 48 kHz constraint in the description and product text.
- Record the use in `packages/icons/meanings.json`. Verify it against the actual screen. Attach hover to the standalone scene, its parent or its grandparent as described in [icons.md](icons.md).
- Mark staged parts with `data-part`. Every illustration has an `enter` sequence. `hero`, `engine-disconnected`, `setup-record`, and `welcome` also have an opt-in `idle`.
- `prefers-reduced-motion: reduce` shows the final frame and does not loop.

### Inventory

Use Hero for the design system as a whole, Foundations for design tokens, Icons Header for the glyph library and Illustrations Header for the scene library. Use an even-odd cutout when a detail must remain visible inside the tint after both tones merge.

### Choosing a state

- Follow the wizard sequence in the manifest’s `setupStep` property. Setup Done shows service preset selection. Use Success State for a completed operation.
- Distinguish an empty collection from a failed request. Keep the object visible and draw the vacant space where its contents would be.
- Permission Needed shows a pending decision. No Access shows a closed lock. License Expired shows time passing with audio still active. License Inactive shows a key awaiting activation.
- Verify the design at 160 px with both tones merged. Move the shaded plane if it hides checks, meter lines or other clues. In the illustration gallery, filter by group and select a drawing to replay its entrance.

## Interruption

In the smallest real host, seek the identifying mark halfway through its delayed entry. Enable reduced motion while it is moving. Verify the cue remains visible with merged tones and the focused action keeps its bounds. Replay only the scene. Use the [compact recording test](../../apps/docs/e2e/artwork.spec.ts) as a reference.

For a scene in a transient host, dismiss halfway through the last delayed detail and reopen with reduced motion. Check the distinguishing mark on the first settled frame, the position of the action and the absence of a second entrance on focus changes. Keep the scene mounted through the host fade. See [overlay review](visual-reference.md#review-both-layers-of-an-overlay).

Place the scene beside the longest supported copy in the smallest scrolling host. Record whether the scene moves with the article or remains in the header. Check the identifying mark at the clip edge, then Tab to the final action. It must scroll fully into view without losing its focus outline. See [scroll review](visual-reference.md#check-the-scroll-boundary).

Resize a mounted scene while its identifying detail is entering. Change the adjacent copy so it wraps, then expand the panel again. Check the visible silhouette, stable aspect ratio and next action at both sizes. Layout changes should leave the current scene and animation phase intact. Switch the actual state separately to test the intended entrance. See [live resize review](visual-reference.md#resize-a-live-selection).

Include a [wrap threshold](visual-reference.md#test-the-width-where-a-row-wraps) in the smallest host review. Try the longest failure message and retry during entry. Follow the identifying detail and the recovery action through the reply. A late reply must leave focus with the operator and show the correct scene without remnants of the previous state.

## Commands

- `pnpm --filter @authentiq-tech/icons build`

## Files

- [icons.md](icons.md)
- [../plan.md](../plan.md) for the illustration name list.

## Part motion

Follow [the motion authoring procedure](../../packages/web/skills/m3-create-icon/SKILL.md#author-one-action-per-drawing). Define the initiating detail, physical anchor, response and settling order for every part. Verify the closest competing action without labels. A whole-drawing lift alone is insufficient. Test in the real host, then commit each drawing separately.
