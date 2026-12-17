---
name: NumberField
import: import { NumberField } from "@authentiq-tech/web"
summary: A text field for a number, with a unit and arrow-key steps.
when: A number with a unit
category: inputs
status: stable
m3: custom
replaces: numeric inspector fields
related: TextField
---

# NumberField

## When to use / when not to use

- Use NumberField for a numeric inspector value such as gain.
- Use TextField for names and other text.
- Use a fader or knob when the value is performed live.

## Import

`import { NumberField } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The field uses the TextField states. Arrow up and arrow down add or subtract `step`, clamped to `min` and `max`. An empty field reports null.

## Accessibility

The label is the accessible name. The unit is visible text beside the value. The control is a text box with `inputMode="decimal"`.

## Do / Don't

- Do show the unit, such as dB, next to the value.
- Don't use a number field for a value the operator rides during playback. Use a fader.

## Spec values used

There is no M3 number-field token. The field uses the text-field tokens. The unit is the suffix, in body-large and on-surface-variant.

## Design decisions

The input is text rather than `type="number"` so the unit and the clear button stay under our styles. Arrow keys step by `step` (default 1).

## Replaces in herald-mix-lab

Numeric inspector fields.
