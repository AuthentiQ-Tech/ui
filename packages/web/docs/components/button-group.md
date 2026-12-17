---
name: ButtonGroup
import: import { ButtonGroup } from "@authentiq-tech/web"
summary: Connected or spaced buttons. Connected corners follow the expressive button group.
when: Actions that belong together
category: actions
status: stable
m3: ConnectedButtonGroupSmallTokens.kt
replaces: grouped transport actions
related: Button, SegmentedButton
---

# ButtonGroup

## When to use / when not to use

- Use ButtonGroup when several actions belong in one cluster, such as transport or edit.
- Use `variant="connected"` when the actions share a shape. Use `variant="standard"` when they need space between them.
- Use SegmentedButton when the control chooses a value instead of running an action.
- Put a Button in each child. Do not wrap the buttons in another element.

## Import

`import { ButtonGroup } from "@authentiq-tech/web"`

## Examples

<!-- example: connected -->
<!-- example: standard -->

## Props

<!-- props -->

## Variants and states

Connected and standard. Each child keeps the Button states: enabled, hover, focus-visible, pressed, disabled, and selected. A selected child becomes a full pill inside a connected group.

## Accessibility

Role is `group`. Pass `aria-label` so the cluster has a name. Keyboard behavior stays on each Button.

## Do / Don't

- Do keep one selected action visually distinct with `selected` on that Button.
- Don't use a button group as a form choice. Use SegmentedButton.

## Spec values used

`ConnectedButtonGroupSmallTokens`: height 40 (Button `sm`), between-space 2 (`gap-0.5`), outer shape full, inner corner small, pressed inner corner extra-small, selected inner corner 50 percent. `StandardButtonGroupSmallTokens`: between-space 12 (`gap-3`). The standard pressed width of 115 percent is not applied, because growing one item reflows the others and there is no scale token for it.

## Design decisions

The group styles its direct children. A selected child uses `rounded-full` so it reads as the active action inside the shared shape.

## Replaces in herald-mix-lab

Grouped transport actions in the record bar and the console.
