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

Each handle is enabled, hovered, focused, and dragged. Gain stays between −12 and 12 dB. Frequency is placed on a log scale from 20 Hz to 20 kHz.

Programmatic changes use [slow-effects motion](../foundations/value-controls.md#presets-and-resets). The curve and handles use the same frame for each band. Keep the band IDs stable. Direct input and reduced motion remain immediate.

## Accessibility

The editor is a group. Each band is a slider named by its id, with `aria-valuetext` in dB. Arrow Up and Arrow Down step the gain by 1 dB and commit.

## Data and real-time

The curve is painted on one canvas each frame from the latest `bands`. Handles are DOM, so focus and keyboard stay outside the canvas.

## Do / Don't

- Do give every band a short id, such as Presence.
- Don't draw the handles on the canvas. They have to take focus.

## Spec values used

Custom. The plot is 192 tall, rounded medium, on surface-container. The curve is a 2px primary stroke. Handles are 24, fully round, primary, elevation level 1.

## Design decisions

Frequency uses a log map so the low band and the presence band both have room. Gain is linear from −12 to 12, with 0 dB across the middle.

## Replaces in herald-mix-lab

The EQ panel and its drawn curve.
