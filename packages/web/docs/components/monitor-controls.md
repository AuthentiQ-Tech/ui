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

The level scrubs from −60 to 0 dB in whole steps and resets to 0. Set maxLevel, levelStep and defaultLevel together for another range. Keep level controlled. For the monitor bar, echo onLevelLive into level and save through onLevelCommit. For the card, supply only onLevelCommit. The field then holds a local draft while the host retains its last saved value. With neither callback the level is disabled and the supplied actions remain available. Escape, lost capture, blur or disabling restores the original preview, then calls onLevelCancel without a commit.

Hover, focus, press and drag use the shared state layers. Drag moves directly. Discrete readings roll with slow-effects. Press tightens the buttons with fast-effects. Release and selection change shape with default-spatial and color with default-effects. Reduced motion skips decorative transitions. Disabled locks the field and both actions. The host owns errors.

Mute is pressed while muted and morphs the speaker waves into a cross. Calibrate renders when its callback is set.

## Accessibility

The group is named by `label`. The level is a slider named Monitor level. The toggle keeps the name Mute monitor. Its `aria-pressed` value is true while muted. Calibrate is a button. Arrows step, Page keys move ten steps, Home and End reach limits. Shift slows dragging. Alt+click or double-click resets.

## Do / Don't

- Do keep calibrate as a button that calls back. The product owns the calibration.
- Don't put the channel fader here.

## Spec values used

AuthentiQ extension without an AndroidX token file. Gaps are 12 px or 8 px compact. Mute is 40, fully round. Muted uses error-container. Calibrate is 40 tall, secondary-container, label-large.

## Design decisions

The level reuses ValueScrubField. Mute reuses the speaker and mute morph pair. Calibrate does not run a routine inside the library.

## Replaces in herald-mix-lab

The monitor bar’s level and calibration entry and the card’s commit-only level. Use +12 dB maximum, 0.5 dB steps and a −20 dB fallback. Mute and reset are local extensions. The parent selects the monitor source.
