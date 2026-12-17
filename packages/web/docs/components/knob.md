---
name: Knob
import: import { Knob } from "@authentiq-tech/web/audio"
summary: A rotary value. Drag up to increase. The tick sweeps 270 degrees.
when: Set a parameter by turning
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

Enabled, hover, focus-visible, dragged, and disabled. `taper` is linear, log, or fader. The readout under the dial includes the unit.

## Accessibility

Role is `slider`. Drag is vertical. Arrow keys step. Double-click and Alt+click restore `defaultValue`. Shift-drag scales the move by 0.1.

## Do / Don't

- Do name the parameter, such as Makeup.
- Don't draw the dial as an icon. The tick is the value, not a glyph.

## Spec values used

Custom. Dial is 64, fully round, surface-container-highest, outline-variant stroke. Tick is primary, 16 by 4. The sweep is 270 degrees, from −135 to 135.

## Design decisions

`useValueControl` with a vertical drag, which matches turning a knob by pushing up. The angle is `−135 + ratio × 270`.

## Replaces in herald-mix-lab

Trim and gain knobs on the strip and the inspector.
