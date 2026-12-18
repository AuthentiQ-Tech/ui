---
name: DynamicsEditor
import: import { DynamicsEditor } from "@authentiq-tech/web/audio"
summary: A compressor transfer curve with focusable threshold and ratio handles.
when: Set a compressor
category: audio
status: stable
m3: custom
replaces: dynamics panel
related: EqEditor, GainReductionMeter
---

# DynamicsEditor

## When to use / when not to use

- Use DynamicsEditor to set threshold and ratio on the transfer curve.
- Use GainReductionMeter to show how much the compressor is reducing.
- Use Fader for the channel level.

## Import

`import { DynamicsEditor } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Both handles are enabled and focused from the keyboard. Threshold runs from −60 to 0 dBFS. Ratio runs from 1 to 20.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). The curve and both handles share one frame. Direct input and reduced motion remain immediate.

## Accessibility

The editor is a group. Threshold is a slider in dB. Arrow Left and Arrow Right step it. Ratio is a slider read as `4:1`. Arrow Up and Arrow Down step it.

## Data and real-time

The transfer curve is painted each frame from the latest threshold and ratio. The handles stay in the DOM.

## Do / Don't

- Do keep the threshold and the ratio as the two handles.
- Don't hide the ratio in a canvas pixel. It has to be a slider.

## Spec values used

Custom. The plot is 192 tall, rounded medium, on surface-container. The curve is a 2px tertiary stroke. The threshold handle is tertiary. The ratio handle is primary. Both are 24 and fully round.

## Design decisions

Output follows the input until the threshold, then rises by `1 / ratio`. The scale is −60 to 0 on both axes so the knee sits on the same map as the meters.

## Replaces in herald-mix-lab

The dynamics panel and its drawn curve.
