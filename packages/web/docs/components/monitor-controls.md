---
name: MonitorControls
import: import { MonitorControls } from "@authentiq-tech/web/audio"
summary: Monitor level, mute, and calibrate.
when: Set the monitor
category: audio
status: stable
m3: custom
replaces: monitor bar
related: DecisionReadout, ValueScrubField
---

# MonitorControls

## When to use / when not to use

- Use MonitorControls for the headphone level, mute, and calibrate.
- Use DecisionReadout for the speech, duck, and ride text.
- Use Fader for a channel level.

## Import

`import { MonitorControls } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The level scrubs from −60 to 0 dB. Mute is pressed while muted and morphs the speaker waves into a cross. Calibrate renders when its callback is set.

## Accessibility

The group is named by `label`. The level is a slider named Monitor level. Mute is Mute monitor or Unmute monitor and exposes `aria-pressed`. Calibrate is a button.

## Do / Don't

- Do keep calibrate as a button that calls back. The product owns the calibration.
- Don't put the channel fader here.

## Spec values used

Custom. Mute is 40, fully round. Pressed is error-container. Calibrate is 40 tall, secondary-container, label-large.

## Design decisions

The level reuses ValueScrubField. Mute reuses the speaker and mute morph pair. Calibrate does not run a routine inside the library.

## Replaces in herald-mix-lab

The monitor bar and its calibrate action.
