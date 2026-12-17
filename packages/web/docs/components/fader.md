---
name: Fader
import: import { Fader } from "@authentiq-tech/web/audio"
summary: A vertical channel fader with a fader taper and a ghost mark at unity.
when: Set a channel level in dB
category: audio
status: stable
m3: custom
replaces: strip trim slider
related: Knob, LevelMeter
---

# Fader

## When to use / when not to use

- Use Fader for a channel or send level in dB.
- Use Slider for a generic linear value.
- Use Knob when the control is rotary.

## Import

`import { Fader } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hover, focus-visible, dragged, and disabled. The cap follows the fader taper. The ghost mark stays at the value you pass, usually 0 dB. `size="touch"` makes the travel 56 wide and 256 tall.

## Accessibility

Role is `slider`. The visible label names it. `aria-valuetext` includes dB. Arrow keys step, PageUp and PageDown take a larger step, Home and End go to the ends. Double-click and Alt+click restore `defaultValue`. Shift-drag scales the move by 0.1.

## Do / Don't

- Do put the ghost at unity so the operator can see the return point.
- Don't use a linear taper for dB. The fader taper puts 0 dB at 75% of the travel.

## Spec values used

Custom. Track is surface-container-highest, 16 wide, fully round, 192 tall. Cap is primary, 32 by 24, small corners, level 1. Ghost is outline, 4 tall. Disabled cap is on-surface at 0.38.

## Design decisions

`useValueControl` with `taper="fader"` and a vertical drag. The ghost is a second mark from `valueToRatio`. It does not take the pointer.

## Replaces in herald-mix-lab

The trim slider on the channel strip.
