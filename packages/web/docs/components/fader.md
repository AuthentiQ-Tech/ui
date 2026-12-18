---
name: Fader
import: import { Fader } from "@authentiq-tech/web/audio"
summary: A vertical channel fader with a fader taper and a ghost mark at unity.
when: Set a level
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

Choose default (44 × 192 px) or touch (56 × 256 px). Press the rail to set an absolute level. Drag the cap from either edge without jumping to its center. During capture the grip shortens to 75% with fast-spatial motion. The cap follows the pointer immediately. Pass `ghost={0}` for two fixed dots at unity or omit it for an unmarked rail.

Try linear travel for mix, log for frequency (positive minimum), or fader for a send spanning −60 to +12 dB. Set a useful `defaultValue` for reset. The control clamps it to the range and snaps it to the step.

The state layer fades with fast-effects on hover, keyboard focus, press and drag. Reduced motion removes the fade and scaling transition. Compact spacing keeps the ring clear of the label. Disabled controls leave the tab order. Selection and errors belong to the host.

The parent echoes each `onLive` value immediately. Release sends the final preview then one `onCommit`. Escape, lost capture, blur and disabling during a drag restore the starting preview then call `onCancel` if supplied. Discard the open edit in that callback. A later release does nothing.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). The cap and the rail gaps travel together while the unity marks stay fixed. Direct input and reduced motion remain immediate.

## Accessibility

Role is `slider`. The visible label names it. `aria-valuetext` includes dB. Arrow keys step, PageUp and PageDown take a larger step, Home and End go to the ends. Double-click and Alt+click restore `defaultValue`. Shift-drag scales the move by 0.1.

## Do / Don't

- Do put the ghost at unity so the operator can see the return point.
- Use linear travel for symmetric trim. The fader taper puts 0 dB at 75% of the travel.

## Spec values used

Custom. The default target is 44 × 192. Travel is inset 12 at each end. The 16 wide rail uses secondary-container above and primary below with a 4 gap at the cap. Cap is primary, 32 by 24, small corners, level 1. Ghost marks are 4 px on-surface-variant dots. Disabled cap is on-surface at 0.38.

## Design decisions

`useValueControl` with `taper="fader"` and a vertical drag. The ghost is a second mark from `valueToRatio`. It does not take the pointer.

## Replaces in herald-mix-lab

Channel trim uses linear travel from −24 to +24 dB in 0.5 dB steps and falls back to zero.
