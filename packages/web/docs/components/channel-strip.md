---
name: ChannelStrip
import: import { ChannelStrip } from "@authentiq-tech/web/audio"
summary: One channel with a meter, fader, pan, mute, and solo.
when: Show one channel's level and controls
category: audio
status: stable
m3: custom
replaces: strip-column.tsx
related: StripBank, Fader, LevelMeter
---

# ChannelStrip

## When to use / when not to use

- Use ChannelStrip for one channel on its own.
- Use StripBank when several channels share a meter canvas.
- Use Fader alone when there is no meter or pan.

## Import

`import { ChannelStrip } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

`size="touch"` makes the meter 44 wide and the fader 56 wide. Mute and solo use TransportToggles. The name is a button so a bank can move focus with the arrow keys.

## Accessibility

The meter is named "`name` level". The fader and pan are sliders. Mute and solo are toggles in a group named by the channel. Arrow keys on the name call `onNameKeyDown`.

## Do / Don't

- Do pass `meter={false}` only when a StripBank paints the slot.
- Don't give every strip its own animation frame inside a bank of 48.

## Spec values used

Custom. The column is 112 wide, surface-container-low, medium corners. The default meter is 32 by 192. Touch is 44 by 256.

## Design decisions

The strip composes LevelMeter, Fader, Pan, and TransportToggles. `size` is the touch size, not density. A bank passes `meter={false}` and paints every slot from one canvas.

## Replaces in herald-mix-lab

`strip-column.tsx`.
