---
name: Button
import: import { Button } from "@authentiq-tech/web"
summary: Common button with five emphasis levels, five sizes, and a press shape morph.
when: The main action in a view
category: actions
status: stable
m3: ButtonTokens.kt
replaces: ui/src/components/ui/button.tsx
related: IconButton, Fab
---

# Button

## When to use / when not to use

- Use Button for a labeled action. One `filled` button per view.
- Use `className="bg-error text-on-error"` for a destructive confirm. Do not use `filled` primary for that.
- Use IconButton when the control has no visible text.
- Use SegmentedButton for a set of exclusive choices.

## Import

`import { Button } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->
<!-- example: disabled -->
<!-- example: destructive -->

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| variant | "filled" \| "tonal" \| "elevated" \| "outlined" \| "text" | no | filled | Emphasis level. |
| size | "xs" \| "sm" \| "md" \| "lg" \| "xl" | no | sm | Heights 32, 40, 56, 96, and 136. |
| shape | "round" \| "square" | no | round | Square corners morph tighter while pressed. |
| leadingIcon | ReactNode | no | | Icon before the label. |
| trailingIcon | ReactNode | no | | Icon after the label. |
| disabled | boolean | no | false | Sets disabled, or aria-disabled when asChild. |
| asChild | true | no | | Renders the single child element with button styles. |

## Variants and states

Enabled, hover, focus-visible, pressed, and disabled. Pressed tightens the corner radius. There is no selected state yet.

## Accessibility

Role is `button`. Keyboard focus shows `focus-ring`. Activate with Enter or Space. `disabled` removes the control from interaction. With `asChild`, the link gets `aria-disabled` and `tabIndex={-1}`.

## Do / Don't

- Do keep one filled button as the primary action.
- Don't use a filled primary button for a destructive confirm. Use `bg-error text-on-error`.

## Spec values used

`ButtonTokens` heights map to xs–xl: 32, 40, 56, 96, 136. Square radii: medium, medium, large, extra-large, extra-large. Pressed radii step one size tighter. Outlined border is `outline-variant`. Disabled container is on-surface at 12 percent. Disabled content is on-surface at 38 percent.

## Design decisions

Pressed shape morph uses `motion-fast-spatial`. `asChild` exists so a router link can look like a button without a nested button.

## Replaces in herald-mix-lab

`ui/src/components/ui/button.tsx`, and the action buttons in the console, setup wizard, record bar, and evaluate panel.
