---
name: ChannelStrip
import: import { ChannelStrip } from "@authentiq-tech/web/audio"
summary: One channel with a meter, fader, pan, mute, and solo.
when: One channel strip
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

`size="touch"` makes the meter 44 wide and the fader 56 wide. Mute and solo use TransportToggles. The name stays on one line. A blank name falls back to Channel. The full name labels both sliders. Set `selected` to mark the current channel with a tonal name and `aria-current`. This is independent of focus, Mute and Solo. Activate the name with Enter, Space or a click to clear the clip and call `onSelect`.

Default gain uses the Fader taper from −60 to +12 dB. Set `trim` for linear −24 to +24 dB in 0.5 dB steps with a unity mark. Pan spans −100 to +100 and steps by one in trim mode. Zero is center. The host owns both values. Preview on drag, commit on release or a keyboard step. Escape restores the starting value through the live callback. Shift slows a drag and Alt-click resets to zero.

The name uses a state layer on hover and press and a keyboard focus ring. The fader cap and pan handle follow dragging immediately. The cap and handle respond immediately to keys and ease into preset values. The dB reading reserves a sign and two integer places. Only the changing digits roll, keeping the decimal and unit aligned. Dragging and cancellation show the current value immediately. Compact mode keeps 8 px above and below the meter and fader so a 5 px focus ring leaves 3 px clear. Mute and Solo keep their targets through selection and reversal. Reduced motion settles the controls immediately. Meter fills always follow the source. Nonfinite samples announce No signal and leave any latched clip in place. There is no strip-wide disabled or error state.

## Accessibility

The meter is named "`name` level". The fader and pan are sliders. Mute and solo are toggles in a group named by the channel. Arrow keys on the name call `onNameKeyDown`.

## Do / Don't

- Do pass `meter={false}` only when a StripBank paints the slot.
- Don't give every strip its own animation frame inside a bank of 48.

## Spec values used

Custom. The column is 112 wide (128 for touch), surface-container-low, medium corners. The default meter is 32 by 192. Touch is 44 by 256.

## Design decisions

The strip composes LevelMeter, Fader, Pan, and TransportToggles. `size` is the touch size, not density. A bank passes `meter={false}` and paints every slot from one canvas.

## Replaces in herald-mix-lab

`strip-column.tsx`.
