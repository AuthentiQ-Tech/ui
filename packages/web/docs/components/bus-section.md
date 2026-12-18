---
name: BusSection
import: import { BusSection } from "@authentiq-tech/web/audio"
summary: Compare sample peaks or broadcast loudness, processing and history.
when: Show bus meters
category: audio
status: stable
m3: custom
replaces: bus section
related: LevelMeter, StripBank
---

# BusSection

## When to use / when not to use

- Use BusSection for the output buses under the mix.
- Use StripBank for the channel strips.
- Use LevelMeter for one meter on its own.

## Import

`import { BusSection } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Use a stable ID per bus. Choose the input that matches the source.

### Sample levels

Pass a `BusChannel` with `level` and optional `peak`. Send numbers for snapshots or signals for live data. The fill and one-decimal reading follow level immediately, bounded to the meter scale of −60 to 0 dBFS. The optional peak line holds for 1.5 seconds. A sample at or above 0 dBFS latches the cap. Change that bus’s resetKey to clear the cap without clearing the hold.

For explicit loss send NaN for level and peak. No signal replaces the number in its reserved slot. Silence is a real reading. A skipped update retains the last sample. An empty list shows No outputs. This passive group has no pointer, keyboard, disabled, selection or decorative motion states. Reduced motion keeps every reading.

### Broadcast outputs

Pass a `BroadcastBus` with `id`, `name` and `frame`. Set `frame` to a snapshot, null or a `Signal<BusFrame | null>`. A null frame clears current measurements and the correlation marker. Latency and history come from separate sources. A missing latency shows a dash. Zero milliseconds is a valid measurement.

| Frame fields | Units |
| --- | --- |
| momentary, shortTerm, integrated | LUFS |
| truePeak | dBTP |
| loudness, limiter | Gain and limiter reduction in dB |
| lra | LU |
| correlation | −1 to +1 |

Supply `history` as an array or signal, oldest sample first. Append at most one short-term reading per second in the host. The plot keeps the latest 600 slots, anchored to the right. Use NaN for a missing second. The chart spans −40 to −8 LUFS. The optional `targetLufs` band extends one LU either side. Only the drawing saturates at these limits. The text retains the measured value.

The grid places two reports side by side at 36 rem of inner width. The host controls data delivery, history retention and latency polling.

## Accessibility

The section is a group. Each sample meter or broadcast region has its bus name. Broadcast metrics use a description list. Give the history graph a visible target, and announce significant changes separately from live frames.

## Do / Don't

- Do name the section, such as Outputs.
- Don't put channel faders in the bus row. Those belong on ChannelStrip.

## Spec values used

AuthentiQ extension without an AndroidX token file. Surface-container-low with large corners. Padding and row gap are 16 px or 12 px compact. Names use label-large. LevelMeter paints the −60 to 0 dBFS scale.

## Design decisions

The rows share LevelMeter’s canvas, scale and zones. Clicking a bus leaves its warning intact. Provide a named reset button that changes only the intended bus’s resetKey.

## Replaces in herald-mix-lab

Use the broadcast view with Lab’s Stream and Radio frames. The sample level view needs an independent RMS and sample peak source. Both studies simulate delivery locally.
