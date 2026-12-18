---
name: Knob
import: import { Knob } from "@authentiq-tech/web/audio"
summary: A rotary value. Drag up to increase. The tick sweeps 270 degrees.
when: Turn a parameter
category: audio
status: stable
m3: custom
replaces: trim and gain knobs
related: Fader, ValueScrubField
---

# Knob

## When to use / when not to use

- Use Knob for trim, gain, and other rotary parameters.
- Use Fader for the channel level.
- Use ValueScrubField when the number itself is the control.

## Import

`import { Knob } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Choose small (48 px), default (64 px) or touch (80 px). Press anywhere on the face to begin a relative drag. During capture the face scales to 93% with fast-spatial motion. The arc and tick follow a drag immediately. The tabular readout reserves room for the range and shows a plus sign for positive dB.

Try linear travel for mix, log for frequency (positive minimum), or fader for a send spanning −60 to +12 dB. Set a useful `defaultValue` for reset. The control clamps it to the range and snaps it to the step.

The state layer fades with fast-effects on hover, keyboard focus, press and drag. Reduced motion removes the fade and scaling transition. Compact spacing keeps the ring clear of the label. Disabled controls leave the tab order. Selection and errors belong to the host.

The parent echoes each `onLive` value immediately. Release sends the final preview then one `onCommit`. Escape, lost capture, blur and disabling during a drag restore the starting preview then call `onCancel` if supplied. Discard the open edit in that callback. A later release does nothing.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). The arc and tick turn together while the number shows the destination. Direct input and reduced motion remain immediate.

On a preset or keyboard step, changed digits roll while the needle and arc share the same position. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

Role is `slider`. Drag vertically from anywhere on the dial. One diameter covers the range. Home and End reach limits. Page Up and Page Down take ten steps. Arrow keys step. Double-click and Alt+click restore `defaultValue`. Shift-drag scales the move by 0.1.

## Do / Don't

- Do name the parameter, such as Makeup.
- Don't draw the dial as an icon. The tick is the value, not a glyph.

## Spec values used

Custom. At default size the round primary face is 44 px across with level 1 shadow. The on-primary tick is 4 px wide and 30% of face height. The 4 px arc has rounded ends and a secondary-container track. The sweep is 270 degrees, from −135 to 135.

## Design decisions

`useValueControl` with a vertical drag, which matches turning a knob by pushing up. The angle is `−135 + ratio × 270`.

## Replaces in herald-mix-lab

Proposed alternative to the inspector makeup slider. Use −12 to +24 dB in 0.1 dB steps. Read the override, then role preset, then zero.
