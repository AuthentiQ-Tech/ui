---
name: BusSection
import: import { BusSection } from "@authentiq-tech/web/audio"
summary: Named horizontal output meters with independent peaks.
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

Use a stable ID per bus. Send numbers for snapshots or signals for live data. The fill and one-decimal reading follow level immediately. The optional peak line holds for 1.5 seconds. A sample at or above 0 dBFS latches the cap. Change that bus’s resetKey to clear the cap without clearing the hold.

For explicit loss send NaN for level and peak. No signal replaces the number in its reserved slot. Silence is a real reading. A skipped update retains the last sample. An empty list shows No outputs. This passive group has no pointer, keyboard, disabled, selection or decorative motion states. Reduced motion keeps every reading.

## Accessibility

The section is a group. Each meter keeps its own name, which is the bus name.

## Do / Don't

- Do name the section, such as Outputs.
- Don't put channel faders in the bus row. Those belong on ChannelStrip.

## Spec values used

AuthentiQ extension without an AndroidX token file. Surface-container-low with large corners. Padding and row gap are 16 px or 12 px compact. Names use label-large. LevelMeter paints the −60 to 0 dBFS scale.

## Design decisions

The meters are LevelMeter, so bus levels follow the same scale, zones, and canvas paint as the strips.

## Replaces in herald-mix-lab

Proposed output level view. Lab reports loudness and true peak separately. Use LoudnessMeter for LUFS. The study simulates RMS and sample peaks in dBFS.
