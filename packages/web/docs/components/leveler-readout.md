---
name: LevelerReadout
import: import { LevelerReadout } from "@authentiq-tech/web/audio"
summary: A secondary text readout for a level or a signal.
when: A level number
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

The unit defaults to dB. Positive dB gains show a plus. Values round to tenths with a neutral zero. Nonfinite samples show “No signal”. Pass LUFS or dBTP for other readings. Only signed dB gain adds a plus sign. Compact density tightens the gap. This passive reading has no disabled, pointer, focus, drag or selection states.

Plain numeric presets roll. Live signal samples bypass decorative motion. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

The label and the value are text in one paragraph. The signed value and unit stay together in left-to-right order. No live region or keyboard stop.

## Data and real-time

Pass signed gain directly. A signal writes the latest text once per animation frame. Signal updates have no smoothing or transition in either motion setting.

## Do / Don't

- Do put the readout next to the meter, not inside the canvas.
- Don't format the unit yourself. Pass `unit`.

## Spec values used

AuthentiQ extension with no AndroidX token file. Use label-medium on-surface-variant and tabular title-small on-surface.

## Design decisions

Reserve space for the sign, digits, unit and missing label before wrapping the channel name. The value aligns to the end in both writing directions. Step through −3.2, 0.0, +4.8 and missing gain with a long name. Check the next channel stays on its baseline. The host owns announcements.

## Replaces in herald-mix-lab

`LevelerReadout` in `level-meter.tsx`.
