---
name: m3-create-icon
description: Choose, draw, or animate an AuthentiQ icon or illustration from a prompt. Use for product glyphs, setup scenes, and empty states in AuthentiQ-Tech/ui.
---

# Match the meaning first

Use the [mandatory checklist](../../docs/review/checklist.md) from [creation.md](../../docs/creation.md) for every request. Run the layout test and get an independent verdict. Mark missing review as pending. Open the approved images before editing. Compare a sibling and the closest confusing concept. Recheck the smallest drawing in its host after fixes. Show screenshots or report the visual review as incomplete. Use the installed docs root in AGENTS.md if opening this skill through a symlink.

1. Write one sentence naming the object, action, and state. Inspect the product control, accessible label, handler and surrounding text. For a toggle, draw the action available now. Record whether a use is observed or proposed.
2. Run `pnpm exec authentiq-ui search "<action>"` in the product or inspect `@authentiq-tech/icons/manifest.json`. Check the actual drawing in the docs. Reuse only when meaning and visible cues agree. Back returns to a previous view. Seek back moves through audio. A left chevron advances through adjacent items in reverse order.
3. For a gap, work in AuthentiQ-Tech/ui. Read AGENTS.md and docs/agents/icons.md. Also read docs/agents/illustrations.md for scenes. Keep source in packages/icons/svg/{icons,illustrations}. Never fork a product copy.

## Draw line icons and tinted illustrations

- Identify the nearest confusing alternative. Choose the smallest visible detail that separates them. For an input interface use incoming direction, sockets and level activity. A screen alone could be any device. Keep sample rate and other invisible constraints in the description.
- Draw default icons in a single tone-1 stroke with a transparent interior. Use a solid silhouette only for a dedicated filled variant. For illustrations, keep the same rounded contour and shade one meaningful surface in tone-2 at 40% of the foreground hue. Keep a cutout or open seam legible when both tones merge. Omit decorative marks, lettering, gradients and hard-coded color.
- Use the 24 grid, 2 inset and 1.5 round stroke for icons. Use 320 × 240, 16 inset and 10 round stroke for scenes. Use smooth tangent curves and round terminals. Draw a single action with a clear focal object. Keep the identifying detail visible at 16 px for icons or 160 px and the smallest host width for scenes (96 px in compact EmptyState).
- Give moving parts stable data-part names. Match path order, commands, point count, winding and paint across a morph. Register the two source names in pairs in packages/icons/scripts/build-icons.ts. Scrub both directions and check halfway for folds. Use entry and exit when silhouettes have no meaningful correspondence.
- Set hover to self for standalone artwork, parent for a direct button child or grandparent through one wrapper. Count real DOM nodes. Label the control, leaving decorative SVG hidden from assistive technology.

## Verify and present

Follow “Review motion in the host” in the shared creation guide. Verify the computed box with the product styles loaded. Check one moving detail and one fixed neighbor at the same frame.

Add an exact use sentence in packages/icons/meanings.json. Include a disambiguating detail. Filled variants inherit the meaning. Update docs/plan.md and the changeset. Run pnpm check and pnpm test:e2e. Verify the docs search, light, dark, high contrast, reduced motion, hover boundaries and keyboard focus. Inspect the smallest size without its label and compare against the nearest competing concept. If a viewer could reasonably choose the wrong action, revise the drawing.

During the collection refresh, group related concepts by product task. Present their meanings and product evidence together. Wait for approval before drawing the next group.
