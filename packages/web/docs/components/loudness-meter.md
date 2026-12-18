---
name: LoudnessMeter
import: import { LoudnessMeter } from "@authentiq-tech/web/audio"
summary: Momentary, short-term, and integrated loudness.
when: Show loudness
category: audio
status: stable
m3: custom
replaces: bus-canvas.ts, bus-readout.tsx
related: LevelMeter, LevelerReadout
---

# LoudnessMeter

## When to use / when not to use

- Use LoudnessMeter for a bus or a program loudness.
- Use LevelMeter for a channel peak.
- Use LevelerReadout for one number.

## Import

`import { LoudnessMeter } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The rounded rail follows momentary loudness. Supply short-term and integrated readings independently, together or neither. Both keep real zeroes. Nonfinite samples show “No signal”. Compact density reduces spacing. Passive readings have no disabled, pointer, focus, selection or drag states.

## Accessibility

The bar is a meter named by `label`. The spoken value uses LUFS or “No signal” with a bounded numeric fallback of −60. No keyboard stop.

## Data and real-time

Each value accepts a number or a `Signal`. Bar and numbers sample the latest values on animation frames. Neither motion setting adds easing or holds. Crossing 0 LUFS fills the rail without triggering a peak warning. A subsequent missing sample clears the entire rail, including its right end. Leave history and announcement cadence to the host.

## Do / Don't

- Do pass LUFS, not dBFS, into this meter.
- Don't hide the integrated value on a broadcast bus.

## Spec values used

AuthentiQ extension with no AndroidX token file. The primary fill spans −60 to 0 LUFS over surface-container-highest. Text retains the measured value to one decimal.

## Design decisions

Loudness shares canvas sizing and signal subscriptions with LevelMeter. It draws one continuous primary fill. Only the geometry and numeric ARIA range clamp to −60…0. Text and spoken readings retain values beyond either end and round near zero to 0.0 LUFS.

## Replaces in herald-mix-lab

`bus-canvas.ts`, `bus-readout.tsx`, and the loudness part of `tablet-levels.tsx`. Only the three LUFS fields map directly.
