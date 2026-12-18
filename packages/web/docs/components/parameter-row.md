---
name: ParameterRow
import: import { ParameterRow } from "@authentiq-tech/web/audio"
summary: A label, a control, and an optional value on one row.
when: Label a parameter
category: audio
status: stable
m3: custom
replaces: param-row.tsx, stage-readout.tsx
related: ValueScrubField, Knob
---

# ParameterRow

## When to use / when not to use

- Use ParameterRow to line up a parameter name, its control, and its value.
- Put a Knob or a ValueScrubField in the child slot.
- Use a form field when the row is not an audio parameter.

## Import

`import { ParameterRow } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The row is presentational. The child control owns enabled, hover, focus, drag, and disabled.

Numeric values roll on a discrete change. A captured scrub inside the row keeps both readings immediate. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

The label is text. The child control keeps its own name. Pass a value string only as a visible readout, not as the accessible name.

## Do / Don't

- Do give the child control its own label so the slider has a name.
- Don't put two sliders in one row.

## Spec values used

Custom. The row is at least 48 tall, the label is 96 wide, label-large. The value is title-small in secondary. The row stops at 384.

## Design decisions

The row does not own the value. The child uses `useValueControl`. `value` is an optional string for a readout that is not the control.

## Replaces in herald-mix-lab

`param-row.tsx` and `stage-readout.tsx`.
