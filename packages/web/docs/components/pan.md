---
name: Pan
import: import { Pan } from "@authentiq-tech/web/audio"
summary: A centered pan slider. Zero speaks as center.
when: Pan a channel
category: audio
status: stable
m3: custom
replaces: strip pan slider
related: Fader, Slider
---

# Pan

## When to use / when not to use

- Use Pan to place a channel between left and right.
- Use Slider when the value is not a stereo position.
- Use Fader for level.

## Import

`import { Pan } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The Slider rail fills from zero toward the handle. Keep L and R in physical order in both writing directions. The signed reading keeps the step precision. Negative means left and positive means right. Focus leaves an 8 px gap from the handle center to each rail even when the active span disappears inside that gap.

Hover adds a halo. Press or keyboard focus narrows the handle with fast-spatial and focus adds a ring. Grab the handle for relative motion or press the rail to seek. Shift starts fine movement from the current position. Release commits once. [Preset motion](../foundations/value-controls.md#presets-and-resets) uses slow-effects for the handle and both gaps. The accessible value updates immediately. [Rolling digits](../foundations/value-controls.md#rolling-digits) follow discrete changes. Drag and cancellation bypass the roll.

Release Shift to resume normal speed from the last preview. Escape, lost capture, blur or disabling during a drag restores the initial value through `onLive`, then calls `onCancel` without committing. Disabled controls dim and skip focus. Reduced motion shows the final state immediately. Selection and errors belong to the host.

## Accessibility

Role is `slider`. `aria-valuetext` is `center`, `left N`, or `right N`. Arrows step, Page keys move ten steps and Home or End selects a limit. Double-click the handle or Alt-click anywhere to restore `defaultValue` (center by default). A click elsewhere on the rail seeks immediately. A double press that starts on the rail stays a seek, even if the handle moves under the second press.

## Do / Don't

- Do keep zero at the center of the track.
- Don't use the fader taper. Pan is linear.

## Spec values used

AuthentiQ extension of AndroidX `SliderTokens.kt` geometry (`ActiveTrackHeight`, `InactiveTrackHeight`, `HandleWidth`, `HandleHeight`, `PressedHandleWidth` and `FocusHandleWidth`). Shared `--aq-slider-track`, `--aq-slider-gap` and `--aq-slider-handle` give a 16 px track and a 4 by 44 px handle at rest. Primary marks the active span and secondary-container the remainder.

## Design decisions

`useValueControl` on a linear taper. The spoken text replaces the hook's number so the operator hears a side, not a signed percent.

## Replaces in herald-mix-lab

The pan slider on the channel strip.
