---
name: Slider
import: import { Slider } from "@authentiq-tech/web"
summary: Expressive slider for one value or a range, with an optional value label.
when: Set a value along a track
category: inputs
status: stable
m3: SliderTokens.kt
replaces: draft-slider.tsx, ui/slider.tsx
related: NumberField
---

# Slider

## When to use / when not to use

- Use Slider for a value the operator sets by dragging a track.
- Use NumberField when the value is typed.
- Use a fader when the value is level in dB. That control arrives with the audio batch.

## Import

`import { Slider } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Continuous, discrete (`step` and `marks`), centered, range, and vertical. Enabled, hover, focus-visible, dragged, and disabled. `showValue` draws the value indicator while dragging.

## Accessibility

Role is `slider`. The label is the name. `aria-valuetext` includes both ends of a range. Arrow keys step, PageUp and PageDown take a larger step, Home and End go to the ends.

## Do / Don't

- Do name the value, such as Trim.
- Don't use a range slider for dB. Range stays linear. Use `taper="fader"` on one value.

## Spec values used

`SliderTokens`: active track primary, inactive track secondary-container, both 16 tall and fully round. Handle primary, 4 by 44, fully round. Stops 4. Value indicator inverse-surface, label-large, inverse-on-surface. Disabled active track and handle on-surface 0.38. Disabled inactive track on-surface 0.12.

## Design decisions

A single value uses `useValueControl`. `taper` is linear, log, or fader. Double-click and Alt+click restore `defaultValue`. A range stays linear and moves the thumb closest to the pointer.

## Replaces in herald-mix-lab

`draft-slider.tsx` and `ui/slider.tsx`.
