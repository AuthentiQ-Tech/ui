---
name: LoudnessMeter
import: import { LoudnessMeter } from "@authentiq-tech/web/audio"
summary: Momentary, short-term, and integrated loudness.
when: Show bus loudness in LUFS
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

The bar is the momentary value on the level scale. Short-term and integrated are optional numbers.

## Accessibility

The bar is a meter named by `label`. Each number has its own label.

## Data and real-time

Each value accepts a number or a `Signal`. The bar paints on a frame. The numbers subscribe.

## Do / Don't

- Do pass LUFS, not dBFS, into this meter.
- Don't hide the integrated value on a broadcast bus.

## Spec values used

The bar uses the level meter scale. The numbers use the secondary readout.

## Design decisions

Loudness reuses the level meter and the readout instead of a third painter.

## Replaces in herald-mix-lab

`bus-canvas.ts`, `bus-readout.tsx`, and the loudness part of `tablet-levels.tsx`.
