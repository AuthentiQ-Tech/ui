---
name: ParameterRow
import: import { ParameterRow } from "@authentiq-tech/web/audio"
summary: A label, a control, and an optional value that wrap together.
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

Pass `valueLabel="Saved"` to distinguish the last commit from the live child. Omit both props when the control alone tells the story. The caption only appears with a value. The name reserves its natural width with a 96 px minimum. If it cannot share a line with the control and reading, it uses the full row above them. Long names balance across lines. Wider content can wrap again. For readings wider than the default slot, pass a constant formatted sample such as `valueMeasure="20000.0 Hz"`. Include the widest sign, fraction and unit. The sample only sizes the slot. Change 9999.9 Hz to 10000.0 Hz and check that the control and following row stay still.

On a discrete change the affected digits roll with slow-effects. Reduced motion shows the final number immediately. The row has no selection or error state. A captured scrub inside the row keeps both readings immediate. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

The label is text. The child control keeps its own name. Pass a value string only as a visible readout, not as the accessible name.

## Do / Don't

- Do give the child control its own label so the slider has a name.
- Don't put two sliders in one row.

## Spec values used

Custom. The row is at least 48 px tall and at most 384 px wide. The name uses label-large. Gaps are 12 px or 8 px in compact density. The secondary title-small reading reserves at least 72 px for signed dB values. Its caption uses label-medium. These are AuthentiQ layout choices with no AndroidX row token.

## Design decisions

The row does not own the value. The child uses `useValueControl`. `value` is an optional string for a readout that is not the control.

## Replaces in herald-mix-lab

`param-row.tsx` and `stage-readout.tsx`.
