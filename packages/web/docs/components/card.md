---
name: Card
import: import { Card } from "@authentiq-tech/web"
summary: Group content on an opaque surface or floating paper.
when: Group related content
category: containment
status: stable
m3: FilledCardTokens.kt
replaces: ui/card.tsx
related: Divider
---

# Card

## When to use / when not to use

- Use Card to group a title and a short body on their own surface.
- Use a plain section when the content does not need a container.
- Use Dialog when the content must block the page.

## Import

`import { Card } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

- `filled` is the default opaque group. Use `elevated` for a soft contact shadow or `outlined` for a quiet inner keyline.
- `paper` is borderless and raised. Use it over a still background. Set `data-solid` for busy content. Reduced transparency and increased contrast use an opaque surface.
- `default` has 16 px padding. `sm` has 12 px. The parent sets width and content determines height.
- A static card stays still when its children receive input. Supply `action={{ label, onPress }}` for a single action. Add a controlled `selected` boolean for a toggle. Use a visible check in the content to complement the selected tint.
- Action hover lifts 2 px on hover-capable devices. Keyboard focus draws a ring. Press tightens the corner and starts a quarter-speed ripple. Release restores the corner. Disabled makes the subtree inert, removes elevation and preserves selection. There is no drag or error mode.

## Accessibility

Use headings and independent controls in a static card. Single-action cards use a native button over the content. Tab reaches the action. Enter and Space activate it. A toggle exposes `aria-pressed`. Include the visible title in the action label. Inert cards are unavailable to assistive technology. Disable the individual controls instead if the content must remain readable.

## Do / Don't

- Keep signal displays and transport readouts opaque.
- Don't put links, controls or selectable text under the action button. Don't attach a click handler to the wrapper as a keyboard substitute.

## Spec values used

AndroidX `FilledCardTokens.kt`, `ElevatedCardTokens.kt` and `OutlinedCardTokens.kt` use medium corners (12 px). The surface roles are surface-container-highest, surface-container-low and surface respectively. Outlined uses a 1 px outline-variant keyline. The paper extension in `packages/tokens/src/paper.ts` uses a 78% tint and 18 px blur.

## Design decisions

Use an inset outline so the content stays aligned across variants. Use soft contact and raised shadows for elevation. Padding, lift and corners follow default spatial motion. Color, selection tint and shadows follow default effects. Reduced motion removes lift and applies final values immediately.

## Replaces in herald-mix-lab

The container corresponds to `ui/src/components/ui/card.tsx` at `5209d94`. Its two padding sizes carry over. Compose headers and content as children. The local header, footer and title helpers have separate APIs. See the static transport excerpt in the playground.
