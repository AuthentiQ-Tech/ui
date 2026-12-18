---
name: ValueScrubField
import: import { ValueScrubField } from "@authentiq-tech/web/audio"
summary: A number the operator drags. The field shows the value and the unit.
when: Drag a number
category: audio
status: stable
m3: custom
replaces: param-row.tsx number inputs
related: Knob, ParameterRow, NumberField
---

# ValueScrubField

## When to use / when not to use

- Use ValueScrubField for a parameter the operator scrubs by dragging the number.
- Use NumberField when the operator types the number.
- Use Knob when the control should be rotary.

## Import

`import { ValueScrubField } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hover, focus-visible, dragged, and disabled. `taper` is linear, log, or fader.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). Direct input and reduced motion remain immediate.

Increases roll up and decreases roll down. The reading tracks a drag directly. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

Role is `slider`, named by `label`. The visible text is the value. Arrow keys step. Double-click and Alt+click restore `defaultValue`. Shift-drag scales the move by 0.1.

## Do / Don't

- Do put it in a ParameterRow so the name is visible as well as spoken.
- Don't use it for a value the operator must type exactly. Use NumberField.

## Spec values used

Custom. The field is surface-container, small corners, title-small, padding 12 by 8.

## Design decisions

`useValueControl` with a horizontal drag. The same element is the slider and the readout, so a frame does not re-render a second node.

## Replaces in herald-mix-lab

The number inputs in `param-row.tsx`.
