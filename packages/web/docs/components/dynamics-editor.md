---
name: DynamicsEditor
import: import { DynamicsEditor } from "@authentiq-tech/web/audio"
summary: A compressor transfer curve with focusable threshold and ratio handles.
when: Set a compressor
category: audio
status: stable
m3: custom
replaces: dynamics panel
related: EqEditor, GainReductionMeter
---

# DynamicsEditor

## When to use / when not to use

- Use DynamicsEditor to set threshold and ratio with a transfer curve.
- Use GainReductionMeter to show how much the compressor is reducing.
- Use Fader for the channel level.

## Import

`import { DynamicsEditor } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Drag the dot horizontally for threshold or use the separate ratio rail. The threshold dot gains a halo on hover and press. The ratio handle uses Slider feedback. Keyboard focus outlines the active mark. Disabled controls stay visible and skip Tab. Selection, error and clipping belong to the host.

Preset changes share one expressive slow-effects spring for position and slope. Reversing samples the current frame. Direct edits, reduced motion and accessible values are immediate.

## Accessibility

The named group contains two horizontal sliders. Arrows step by one or by 0.1 with step={0.1}. Page keys move ten steps. Home and End reach the limits. Shift reduces drag sensitivity. Escape, pointer cancellation or focus loss restore the starting preview without a commit.

## Data and real-time

Feed live values back into the controlled props. Release after movement and keyboard changes send live then commit. Alt-click or double-click resets the threshold to 0 dBFS or the ratio to 1. These are numeric resets. The host owns clearing an override.

## Do / Don't

- Do use a hard knee with this plot.
- Don't use the point as an instantaneous level meter.

## Spec values used

Custom transfer plot, 192 px high with a 24 px inset around the travel area. A 20 px primary mark has a 44 px target. Ratio reuses SliderTokens.kt geometry through the shared slider track.

## Design decisions

Both axes span −60 to 0 dBFS. The dashed diagonal is unity. Above threshold the output rises by 1 / ratio. Ratio stays adjustable at 0 dBFS even when the compressed segment has zero length.

## Replaces in herald-mix-lab

The compressor threshold and ratio rows at knee 0. Direct plot editing is a proposed interaction. The expander, soft knee, operating point and history remain outside this example.
