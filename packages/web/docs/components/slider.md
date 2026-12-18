---
name: Slider
import: import { Slider } from "@authentiq-tech/web"
summary: Expressive slider for one value or a range, with an optional value label.
when: Set a value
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
- Use Fader when the value is level in dB.

## Import

`import { Slider } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Continuous, discrete (`step` and `marks`), centered, range, and vertical. The track stays 16 px and the target 44 px across default and compact density. Compact reduces the label gap. Vertical travel increases upwards. The active segment follows the drag immediately. The handle travels between the centers of the end caps. A transparent gap separates each handle from the track. Hover adds a state layer. Press or keyboard focus narrows the handle with fast-spatial motion. With `showValue`, the unit label scales and fades in below the track or beside a vertical track on drag or keyboard focus using fast-spatial and fast-effects. Release or blur reverses the cue. Reduced motion snaps to the result. Disabled controls skip focus and feedback. Keep error text with the surrounding field.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). Both thumbs, the active fill and the indicator move together. Direct input and reduced motion remain immediate.

The value bubble reserves room for both ends of the range. Changed digits roll on discrete updates. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

A scalar has role `slider`. A range groups two sliders named minimum and maximum. Tab between them. Each announces its own value and unit and stops at the other endpoint. Arrow keys step, PageUp and PageDown take a larger step, Home and End go to the ends.

## Do / Don't

- Do name the value, such as Trim. Do replace the lab draft slider with Slider.
- Don't use a range slider for dB. Range stays linear. Use `taper="fader"` on one value.

## Spec values used

AndroidX `SliderTokens.kt` uses `ActiveTrackHeight`, `InactiveTrackHeight`, `HandleWidth`, `HandleHeight`, `StopIndicatorSize` and 2 px `PressedHandleWidth` and `FocusHandleWidth`. The active track is primary, inactive track secondary-container, both 16 tall and fully round. Handle primary, 4 by 44, fully round. Stops 4. Value indicator inverse-surface, label-large, inverse-on-surface. Disabled active track and handle on-surface 0.38. Disabled inactive track on-surface 0.12.

## Design decisions

AuthentiQ keeps the track opaque inside the paper host. In packages/tokens/src/selection.ts, sliderGeometry adds a 4 px resting gap on each side of the handle and 3 px inner corners. The outer caps extend 8 px past the travel limits. Reserve space for the indicator so focus leaves the layout unchanged. Keep room on the right of a vertical slider for its longest formatted value. A single value uses `useValueControl`. `taper` is linear, log, or fader. Double-click and Alt+click restore `defaultValue`. A range stays linear and moves the thumb closest to the pointer.

## Replaces in herald-mix-lab

`draft-slider.tsx` and `ui/slider.tsx`.

At Lab revision `5209d94`, `ui/src/components/monitor/monitor-bar.tsx` reads `session.monitorDb` (fallback −20 dB, linear −60 to +12 in 0.5 dB steps). `components/draft-slider.tsx` holds a local draft. Mirror it in `onValueChange` and call `previewParam`. On commit preview the final tenth-rounded value then call `finishParam`. Under `ui/src/lib`, `engine.ts` delegates to `edit-param.ts` which applies and dispatches previews and records one undo entry at finish. For `components/channels/channel-table.tsx`, keep previews local and send only committed trim (−60 to +12 dB, 0.1) or pan (−1 to 1, 0.01).

AuthentiQ sends a final change then one commit on release, pointer cancellation or keyboard adjustment. Shift scales scalar drag distance by 0.1. Reset and fine adjustment are library extensions. The Lab wrapper supplies no explicit cancellation or reset callback. Values are event driven. The host owns edit permissions.
