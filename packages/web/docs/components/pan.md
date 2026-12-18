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

Enabled, hover, focus-visible, dragged, and disabled. The track is centered. L and R share a separate row below the focus ring. Keep their physical order in both writing directions.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). The handle crosses the fixed center mark. Direct input and reduced motion remain immediate.

## Accessibility

Role is `slider`. `aria-valuetext` is `center`, `left N`, or `right N`. Arrow keys step. Double-click and Alt+click restore center.

## Do / Don't

- Do keep zero at the center of the track.
- Don't use the fader taper. Pan is linear.

## Spec values used

Custom. Track matches the slider: secondary-container, 16 tall, fully round. Thumb is primary, 4 by 44. The center mark is outline.

## Design decisions

`useValueControl` on a linear taper. The spoken text replaces the hook's number so the operator hears a side, not a signed percent.

## Replaces in herald-mix-lab

The pan slider on the channel strip.
