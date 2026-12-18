---
name: EqEditor
import: import { EqEditor } from "@authentiq-tech/web/audio"
summary: An EQ curve with one focusable handle per band. Arrow keys change gain.
when: Shape EQ bands
category: audio
status: stable
m3: custom
replaces: eq panel
related: SpectrumAnalyzer, DynamicsEditor
---

# EqEditor

## When to use / when not to use

- Use EqEditor to place bands on a frequency curve.
- Use Knob when one rotary parameter is enough.
- Use SpectrumAnalyzer when the curve is only being watched.

## Import

`import { EqEditor } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Hover changes the cap to secondary. Press and drag use tertiary. Keyboard focus adds a separate ring. Color changes use fast-effects. Set `activeId` to mark the band described by the host readout. The center dot persists when focus moves to an action. A locked handle mixes its muted tone against the plot surface so the trace cannot show through. Set disabled to lock all handles and remove them from Tab order. The host owns selection and error copy. Gain stays between −12 and 12 dB. Frequency is placed on a log scale from 20 Hz to 20 kHz.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). The curve and handles use the same frame for each band. Keep the band IDs stable. Direct input and reduced motion remain immediate.

## Accessibility

The editor is a group. Each band is a slider named by its id, with `aria-valuetext` in dB. Arrow Up and Arrow Down step the gain by 1 dB and commit. Shift with arrows steps by 0.1 dB. Home and End reach the limits. Drag vertically in tenths, with Shift for fine travel. Release sends live then commit. Escape, blur or lost capture restores the original live value without committing. After restoring the starting value through `onBandLive`, `onBandCancel` lets the host discard its draft and restore an inherited value. Alt-click or double-click resets to 0 dB.

## Data and real-time

The curve paints on input, resize, theme changes and each frame of a recall. Painting stops at rest. Keep saved gains by band ID, including when tabbing during a recall. Handles are DOM, so focus and keyboard stay outside the canvas.

## Do / Don't

- Do give every band a short id, such as Presence.
- Don't draw the handles on the canvas. They have to take focus.

## Spec values used

Custom. The plot is 192 tall, rounded medium, on surface-container. The curve is a 2 px primary stroke with an 8% primary fill toward the zero line. Each segment uses horizontal tangents at both ends, keeping it within the gains it joins. Handles are round 20 px primary marks inside 44 px targets. The curve stops 3 px outside the focus ring.

## Design decisions

Frequency uses a log map so the low band and the presence band both have room. Gain is linear from −12 to 12, with 0 dB across the middle.

## Replaces in herald-mix-lab

The gain edit within the EQ panel. This schematic joins handles, without modeling filters. Nearby handles spread in frequency order to reserve 44 px where possible. Allow 44 px per band or offer numeric fields alongside the plot.
