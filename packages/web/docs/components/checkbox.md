---
name: Checkbox
import: import { Checkbox } from "@authentiq-tech/web"
summary: Checkbox with a label, an error color, and an indeterminate dash.
when: One option that can be on, off, or mixed
category: inputs
status: stable
m3: CheckboxTokens.kt
replaces: setup confirm and archive checks
related: RadioGroup, Switch
---

# Checkbox

## When to use / when not to use

- Use Checkbox for an independent option, or for a parent that can be mixed.
- Use Switch when the change happens immediately.
- Use RadioGroup when exactly one option in a set is selected.

## Import

`import { Checkbox } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hover, focus-visible, pressed, disabled, checked, indeterminate, and error. The box is primary when checked or mixed, error when `error` is set, and on-surface at 38% when disabled.

## Accessibility

The native checkbox keeps the role, the name from the label, and the mixed state from the indeterminate property. The visible box is `aria-hidden`. Focus uses the secondary outline on the 40 target.

## Do / Don't

- Do put the choice in the label, next to the box.
- Don't use a checkbox for an action that takes effect the moment it changes. Use Switch.

## Spec values used

`CheckboxTokens`: container 18, icon 18, state layer 40, unselected outline 2 in on-surface-variant, selected container primary, selected icon on-primary, selected disabled container on-surface 0.38 with icon surface, error container error, focus indicator secondary. The 2dp corner is `rounded-extra-small` (4), the nearest shape token.

## Design decisions

The corner is 4 instead of 2 because the shape scale has no 2 token and raw radii are not allowed. The check and dash come from `@authentiq-tech/icons` with animation off.

## Replaces in herald-mix-lab

Setup confirm and archive checks.
