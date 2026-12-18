---
name: IconButton
import: import { IconButton } from "@authentiq-tech/web"
summary: Icon-only button. aria-label is required. selected makes it a toggle.
when: An icon action
category: actions
status: stable
m3: IconButtonTokens.kt
replaces: ui/src/components/ui/toggle.tsx
related: Button
---

# IconButton

## When to use / when not to use

- Use IconButton when the action is an icon with an accessible name.
- Pass `selected` only for a toggle. Leave it undefined for a one-shot action.
- Use Button when the action needs a visible text label.
- Use TransportToggles for mute, solo, bypass, and link.

## Import

`import { IconButton } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->
<!-- example: toggle -->

## Props

<!-- props -->

## Variants and states

Standard leaves the background clear. Filled uses primary. Tonal uses a secondary container. Outlined keeps a visible control boundary. Supply an icon and optionally a selectedIcon. Keep the accessible name stable when the glyph changes.

| Size | Height | Round radius | Square radius | Pressed radius |
| --- | --- | --- | --- | --- |
| xs | 32 | 16 | 12 | 8 |
| sm | 40 | 20 | 12 | 8 |
| md | 56 | 28 | 16 | 12 |
| lg | 96 | 48 | 28 | 16 |
| xl | 136 | 68 | 28 | 16 |

Values are CSS pixels at the default root size. Use sm and round by default. Button sizes stay explicit under compact density.

- Enabled actions omit `selected`. Hover adds an 8% state layer. Keyboard focus shows the ring immediately with a 10% layer.
- Press tightens both shapes using fast-effects. Pointer input adds a ripple at the contact point. Release returns to the current shape with default-spatial.
- A boolean `selected` creates a controlled toggle. Selection swaps round and square. Use a stable label and handle clicks in the parent. Shape and size use default-spatial. Color, outline and elevation use default-effects. Rapid reversals start at the current visual value.
- Disabled controls suppress interaction and keep selected semantics. Reduced motion skips transitions and ripple. There is no drag state.

## Accessibility

Role is `button`. `aria-label` is required. When `selected` is set, `aria-pressed` is true or false. Keyboard focus shows `focus-ring`.

## Do / Don't

- Do pass `aria-label` even when the icon seems obvious.
- Don't use IconButton as a toggle without `selected`. A missing `selected` is a plain action and has no pressed state.

## Spec values used

`IconButtonTokens` sizes match the common button: 32, 40, 56, 96, 136. Filled selected uses `primary` and `on-primary`. Tonal selected uses `secondary` and `on-secondary`. Outlined selected uses `inverse-surface` and `inverse-on-surface`. Standard selected tints the icon `primary`. Disabled content is on-surface at 38 percent.

## Design decisions

`selected` is optional on purpose. Undefined means the button is not a toggle, so `aria-pressed` is omitted. The filled glyph belongs in `selectedIcon`. Only the glyph fades in with fast-effects, preserving button focus.

## Replaces in herald-mix-lab

`ui/src/components/ui/toggle.tsx` for icon toggles. Labeled toggles use Button or SegmentedButton.

Map the lab toggle’s pressed value to selected and update it in onClick. Use standard for ghost and outlined for outline. Preserve the product shortcut and accessible name. The library does not expose the lab’s 24 or 28 px heights.
