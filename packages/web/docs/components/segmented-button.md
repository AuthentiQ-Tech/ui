---
name: SegmentedButton
import: import { SegmentedButton } from "@authentiq-tech/web"
summary: Single or multiple choice in one outlined row. Arrow keys move a single selection.
when: Choose one or more in a row
category: actions
status: stable
m3: OutlinedSegmentedButtonTokens.kt
replaces: ui/src/components/ui/toggle-group.tsx
related: ButtonGroup, Button
---

# SegmentedButton

## When to use / when not to use

- Use `selection="single"` for one choice, such as monitor scope.
- Use `selection="multiple"` when each segment toggles, such as meter options.
- Use ButtonGroup when the items run actions instead of holding a value.
- Use RadioGroup when the choices are a vertical list, once that component exists.

## Import

`import { SegmentedButton } from "@authentiq-tech/web"`

## Examples

<!-- example: single -->
<!-- example: multiple -->

## Props

<!-- props -->

## Variants and states

Single and multiple. Each segment has enabled, hover, focus-visible, pressed, disabled, and selected. Selected segments use secondary-container and show a check.

## Accessibility

Single selection is a `radiogroup` of `radio` buttons. Arrow keys move the selection and skip disabled segments. Multiple selection is a `group` of toggle buttons with `aria-pressed`. Arrow keys move focus without changing the pressed state. Space and Enter toggle the focused segment.

## Do / Don't

- Do keep the labels short enough to sit on one line.
- Don't clear the last single selection. Clicking the selected segment leaves it selected.

## Spec values used

`OutlinedSegmentedButtonTokens`: container height 40, shape full, outline 1 in `outline`, selected container `secondary-container`, selected and unselected labels `label-large` in `on-secondary-container` and `on-surface`. Disabled label opacity is 38 percent. Disabled outline opacity is 12 percent. The spec icon size is 18; segments use the 20px icon size already used by Button.

## Design decisions

`selection` is a discriminated union so a single value and a list cannot be mixed. The check comes from `@authentiq-tech/icons` and does not draw on each render.

## Replaces in herald-mix-lab

`ui/src/components/ui/toggle-group.tsx`, inspector scope, and monitor taps.
