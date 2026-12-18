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

The bar is the momentary value on the level scale. Optional short-term and integrated readings keep real zeroes. Nonfinite samples show “No signal”. Compact density reduces spacing. Passive readings have no disabled, pointer, focus, selection or drag states.

## Accessibility

The bar is a meter named by `label`. The spoken value uses LUFS or “No signal” with a bounded numeric fallback of −60. No keyboard stop.

## Data and real-time

Each value accepts a number or a `Signal`. Bar and numbers sample the latest values on animation frames. Neither motion setting adds easing or holds. Leave history and announcement cadence to the host.

## Do / Don't

- Do pass LUFS, not dBFS, into this meter.
- Don't hide the integrated value on a broadcast bus.

## Spec values used

AuthentiQ extension with no AndroidX token file. The primary fill spans −60 to 0 LUFS over surface-container-highest. Text retains the measured value to one decimal.

## Design decisions

Loudness reuses the level meter and the readout instead of a third painter.

## Replaces in herald-mix-lab

`bus-canvas.ts`, `bus-readout.tsx`, and the loudness part of `tablet-levels.tsx`. Only the three LUFS fields map directly.
