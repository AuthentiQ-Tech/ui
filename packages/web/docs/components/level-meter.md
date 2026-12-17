---
name: LevelMeter
import: import { LevelMeter } from "@authentiq-tech/web/audio"
summary: A peak and RMS meter that paints on one animation frame.
when: Show a channel level without React updates
category: audio
status: stable
m3: custom
replaces: level-meter.tsx, strip-canvas.ts
related: GainReductionMeter, LevelerReadout
---

# LevelMeter

## When to use / when not to use

- Use LevelMeter for a channel's peak and RMS level.
- Use GainReductionMeter when the number is reduction, not level.
- Use LoudnessMeter for LUFS on a bus.

## Import

`import { LevelMeter } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Vertical or horizontal. Mono or stereo. Peak, RMS, or both. Hold falls after the peak. The clip latch stays at 0 dBFS until the meter is clicked. `size="touch"` is 44 wide and 256 tall.

## Accessibility

The element is a meter named by `label`. The value text is in dB and says clipping while the latch is on. The canvas is hidden from assistive tech.

## Data and real-time

`level`, `levelRight`, `peak`, and `reduction` accept a number or a `Signal`. The frame reads the signal and paints. It does not call setState.

## Do / Don't

- Do share one signal across the strip and the meter.
- Don't drive the meter with React state on every audio frame.

## Spec values used

There is no meter token file. The scale is −60 dB to 0 dB. Success is below −12, warning to −3, and error above that. Gain reduction uses tertiary. Clip uses error.

## Design decisions

Colors come from the canvas theme, so dark mode and high contrast repaint without a new component. The hold falls 12 dB per second.

## Replaces in herald-mix-lab

`level-meter.tsx` and the level paint in `strip-canvas.ts`.
