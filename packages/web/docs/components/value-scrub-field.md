---
name: ValueScrubField
import: import { ValueScrubField } from "@authentiq-tech/web/audio"
summary: A number the operator drags. The field shows the value and the unit.
when: Drag a number
category: audio
status: stable
m3: custom
replaces: param-row.tsx compressor slider
related: Knob, ParameterRow, NumberField
---

# ValueScrubField

## When to use / when not to use

- Use ValueScrubField for a parameter the operator scrubs by dragging the number.
- Use NumberField when the operator types the number.
- Use Knob when the control should be rotary.

## Import

`import { ValueScrubField } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Press anywhere on the field and drag horizontally from the current value. A stationary click leaves it alone. One field width spans the linear, log or fader taper. Release commits once. The step and limits determine the reserved precision. A range starting at 0.05 with a 0.1 step displays 0.05, 0.15 and 0.25. Drag beyond either limit and reverse. The first full step back changes the value immediately.

Hover, keyboard focus, press and drag change the state layer with fast-effects. Keyboard focus also adds an outline. Discrete increases roll up and decreases roll down with slow-effects. See [rolling digits](../foundations/value-controls.md#rolling-digits). Dragging updates directly.

Release Shift to resume normal speed from the last preview. Escape, lost capture, blur or disabling during a drag restores the initial value through `onLive`, then calls `onCancel` without committing. Disabled controls dim and skip focus. Reduced motion shows the final state immediately. Selection and errors belong to the host.

## Accessibility

Role is `slider`, named by `label`. The visible text is the value. Arrows step, Page keys move ten steps and Home or End selects a limit. Double-click and Alt+click restore `defaultValue`. Shift-drag scales the move by 0.1.

## Do / Don't

- Do put it in a ParameterRow so the name is visible as well as spoken.
- Don't use it for a value the operator must type exactly. Use NumberField.

## Spec values used

AuthentiQ extension without an AndroidX component token file. Surface-container-high, medium corners, title-small, a 44 px minimum height and 12 by 8 px padding.

## Design decisions

`useValueControl` with a horizontal drag. The same element is the slider and the readout, so a frame does not re-render a second node.

## Replaces in herald-mix-lab

Proposed alternative to the compressor DraftSlider in `inspector/param-row.tsx`. Keep a separate reset action for removing the channel override.
