---
name: GainReductionMeter
import: import { GainReductionMeter } from "@authentiq-tech/web/audio"
summary: Gain reduction drawn in tertiary over a quiet meter.
when: Show gain reduction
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

Vertical fills down from the top. Horizontal fills left from the right edge. Zero leaves an empty track. The meter follows every step and release without hold, latch, spring or easing, including reduced motion. Density changes only the surrounding layout.

This passive readout has no focus, hover, press, selection, drag, disabled or error state. Put keyboard actions on the host.

## Accessibility

The meter reports positive dB of reduction to a tenth, named by `label`. A signed gain label beside it can show −6.0 dB for 6 dB of reduction.

## Data and real-time

`reduction` accepts a number or a `Signal`. The next frame paints the latest sample. Missing updates preserve the reading. Send zero to release. Negative and nonfinite values clear the bar.

## Do / Don't

- Do pass reduction as a positive dB value.
- Don't pass the output level here.

## Spec values used

AuthentiQ extension. Opaque tertiary over surface-container-highest. Positive magnitudes saturate at 24 dB. No AndroidX meter token applies.

## Design decisions

Both meters share a painter. Standalone reduction uses the whole width of the lane. On LevelMeter it occupies a 3 px edge.

## Replaces in herald-mix-lab

At Lab 5209d94, `ui/src/components/strips/strip-canvas.ts` takes positive reduction from the channel frame. `ui/src/components/channels/level-meter.tsx` displays the corresponding signed gain, with 0.0 for reduction at or below 0.05 dB.
