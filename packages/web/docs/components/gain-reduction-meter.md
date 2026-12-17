---
name: GainReductionMeter
import: import { GainReductionMeter } from "@authentiq-tech/web/audio"
summary: Gain reduction drawn in tertiary over a quiet meter.
when: Show how much a compressor is reducing
category: audio
status: stable
m3: custom
replaces: GR overlay in strip-canvas.ts
related: LevelMeter
---

# GainReductionMeter

## When to use / when not to use

- Use GainReductionMeter for compressor, expander, or limiter reduction.
- Use LevelMeter for the signal level beside it.
- Use a readout when a number is enough.

## Import

`import { GainReductionMeter } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Vertical or horizontal. The reduction is a positive number of dB. A larger number fills more of the tertiary overlay.

## Accessibility

The element is a meter named by `label`.

## Data and real-time

`reduction` accepts a number or a `Signal`. The level meter paints it on the animation frame.

## Do / Don't

- Do pass reduction as a positive dB value.
- Don't pass the output level here.

## Spec values used

The overlay uses the tertiary role. The scale matches the level meter, −60 dB to 0 dB.

## Design decisions

This is a level meter with a silent bar and a tertiary reduction overlay, so both meters share one painter.

## Replaces in herald-mix-lab

The gain-reduction overlay in `strip-canvas.ts`.
