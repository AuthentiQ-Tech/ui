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

Drag the dot horizontally for threshold or use the separate ratio rail. The threshold dot switches to secondary on hover and tertiary on press. The diamond marks a measurement and never takes pointer input. The ratio handle uses Slider feedback. Keyboard focus outlines the active mark. Disabled controls stay visible and skip Tab. Selection, error and clipping belong to the host.

Preset changes share one expressive slow-effects spring for position, slope and knee width. Discrete threshold and ratio readings roll independently. Reversing samples the current frame. Direct edits, reduced motion and accessible values are immediate.

## Accessibility

The named group contains two horizontal sliders. Arrows step by one or by 0.1 with step={0.1}. Page keys move ten steps. Home and End reach the limits. Shift reduces drag sensitivity. Escape, pointer cancellation or focus loss restore the starting preview without a commit.

## Data and real-time

Feed live values back into the controlled props. Release after movement and keyboard changes send live then commit. Alt-click or double-click resets the threshold to 0 dBFS or the ratio to 1. These are numeric resets. The host owns clearing an override. After restoring the starting preview, the editor calls `onThresholdCancel` or `onRatioCancel` so an adapter can close the gesture without saving an edit.

For a hard knee leave `kneeDb` at zero. For a soft knee pass the width from 0 to 24 dB. The plot follows the same quadratic transition as the compressor. Use `compressorOutput(inputDb, threshold, ratio, kneeDb)` from the audio entry point for the static output before makeup. Input −18 dBFS at threshold −18, ratio 4 and knee width 24 gives −20.25 dBFS.

Pass a measurement or a signal of `{ inputDb, gainDb }` to `point`. The diamond uses measured input plus applied gain. A real compressor can depart from the static line during attack or release. Publish null on loss or a channel mismatch. A missing publication keeps the last reading. The demo simulates steady state at 20 Hz.

## Do / Don't

- Do feed the actual knee width for the selected channel.
- Don't substitute the draggable threshold for measured gain.

## Spec values used

Custom transfer plot, 192 px high with 24 px insets and a 44 px left gutter for output labels. A 20 px primary mark has a 44 px target. Ratio reuses SliderTokens.kt geometry through the shared slider track.

## Design decisions

Both axes span −60 to 0 dBFS. The dashed diagonal is unity. Above the knee the output rises by 1 / ratio. Ratio stays adjustable at 0 dBFS even when the compressed segment has zero length.

## Replaces in herald-mix-lab

The compressor plot and threshold and ratio edits. Direct plot editing is a proposed interaction. The host supplies knee width, selected-channel measurements, timing, makeup, history and any separate expander.
