---
name: Switch
import: import { Switch } from "@authentiq-tech/web"
summary: Switch that applies a setting as soon as it moves.
when: A setting that applies immediately
category: inputs
status: stable
m3: SwitchTokens.kt
replaces: ui/switch.tsx
related: Checkbox
---

# Switch

## When to use / when not to use

- Use Switch when the change takes effect immediately.
- Use Checkbox when the choice is saved later, or when the parent can be mixed.

## Import

`import { Switch } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hover, focus-visible, pressed, selected, and disabled. The selected track is primary and the handle is on-primary at 24. Unselected track is surface-container-highest with an outline, and the handle is outline at 16. Pressed handle is 28. Disabled track is on-surface at 12%.

## Accessibility

The control is a checkbox with `role="switch"` and the name from the label. Keyboard users toggle it with Space.

## Do / Don't

- Do name the setting that turns on, not the word on or off.
- Don't use a switch inside a form that still needs a save button. Use Checkbox.

## Spec values used

`SwitchTokens`: track 52 by 32, outline 2, shape full. Unselected handle 16, selected handle 24, pressed handle 28. Selected track primary, selected handle on-primary. Unselected track surface-container-highest, outline outline, handle outline. Disabled track opacity 0.12. Disabled selected handle surface. Disabled unselected handle on-surface 0.38.

## Design decisions

The handle moves with margin rather than a transform so the selected and pressed sizes stay on the track. The selected icon token is marked outdated in the token file, so no icon is drawn in the handle.

## Replaces in herald-mix-lab

`ui/switch.tsx`.
