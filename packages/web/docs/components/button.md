---
name: Button
import: import { Button } from "@authentiq-tech/web"
summary: Common button with five emphasis levels, five sizes, and a press shape morph.
when: The main action in a view
category: actions
status: stable
m3: ButtonTokens.kt
replaces: ui/src/components/ui/button.tsx
related: IconButton, ButtonGroup, SegmentedButton, Fab
---

# Button

## When to use / when not to use

- Use Button for a labeled action. One `filled` button per view.
- Use `className="bg-error text-on-error"` for a destructive confirm. Do not use `filled` primary for that.
- Use IconButton when the control has no visible text.
- Use SegmentedButton for a set of exclusive choices.
- Pass `selected` only for a toggle. Leave it undefined for a one-shot action.

## Import

`import { Button } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->
<!-- example: disabled -->
<!-- example: destructive -->
<!-- example: toggle -->

## Props

<!-- props -->

## Variants and states

Filled gives the main action the primary color. Tonal uses a secondary container. Elevated adds a soft contact shadow. Outlined reserves a visible control boundary. Text keeps the background clear. Pass leadingIcon or trailingIcon for an optional glyph.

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

Role is `button`. Keyboard focus shows `focus-ring`. Activate with Enter or Space. `disabled` removes the control from interaction. With `asChild`, the link gets `aria-disabled` and `tabIndex={-1}`. A boolean `selected` sets `aria-pressed`.

## Do / Don't

- Do keep one filled button as the primary action.
- Don't use a filled primary button for a destructive confirm. Use `bg-error text-on-error`.

## Spec values used

`ButtonTokens` heights map to xs–xl: 32, 40, 56, 96, 136. Square radii: medium, medium, large, extra-large, extra-large. Pressed radii step one size tighter. Outlined border is `outline-variant`. Disabled container is on-surface at 12 percent. Disabled content is on-surface at 38 percent.

## Design decisions

The round radius is half the actual height so the entire shape transition is visible. The outlined variant shares its footprint with the others. Paper behind the control remains borderless. `asChild` exists so a router link can look like a button without a nested button.

## Replaces in herald-mix-lab

`ui/src/components/ui/button.tsx`, and the action buttons in the console, setup wizard, record bar, and evaluate panel.

Map the lab’s default, secondary, outline and ghost actions to filled, tonal, outlined and text. Map icon sizes to IconButton. Check compact layouts because the lab’s 24 and 28 px sizes have no exact equivalent.
