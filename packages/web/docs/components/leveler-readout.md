---
name: LevelerReadout
import: import { LevelerReadout } from "@authentiq-tech/web/audio"
summary: A secondary text readout for a level or a signal.
when: Show the level as a number
category: audio
status: stable
m3: custom
replaces: LevelerReadout in level-meter.tsx
related: LevelMeter
---

# LevelerReadout

## When to use / when not to use

- Use LevelerReadout when the operator needs the number, not only the bar.
- Use LevelMeter for the moving bar.
- Use LoudnessMeter for LUFS.

## Import

`import { LevelerReadout } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The text is secondary. The unit defaults to dB.

## Accessibility

The label and the value are text in one paragraph.

## Data and real-time

A `Signal` subscribes and re-renders this text. The meter next to it still paints on a frame.

## Do / Don't

- Do put the readout next to the meter, not inside the canvas.
- Don't format the unit yourself. Pass `unit`.

## Spec values used

There is no token file. The text uses the secondary role, label-medium for the name and title-small for the value.

## Design decisions

The readout is the one place a level signal is allowed to re-render, because the value is text.

## Replaces in herald-mix-lab

`LevelerReadout` in `level-meter.tsx`.
