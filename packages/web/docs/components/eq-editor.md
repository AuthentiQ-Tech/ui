---
name: EqEditor
import: import { EqEditor } from "@authentiq-tech/web/audio"
summary: Edit frequency, gain and Q on a 48 kHz parametric EQ response plot.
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

Pass `onEditLive` to enable the parametric plot, numbered band selectors and three numeric fields. Use stable, unique IDs. Echo the complete band into `bands` on preview. Supply `activeId` with `onActiveChange` to share selection with a host. Without these props the editor manages selection. The center dot marks the active band. Numbered buttons select even exactly coincident bands.

| Parameter | Range | Pointer | Keyboard | Fine step with Shift |
| --- | --- | --- | --- | --- |
| Frequency | 20–20,000 Hz | Horizontal, logarithmic | Left / Right, about 5% | 1 Hz |
| Gain | −12 to +12 dB | Vertical | Down / Up, 1 dB | 0.1 dB |
| Q | 0.1–10, default 1 | Alt and vertical, or wheel | Page Down / Page Up, 0.1 | 0.01 |
| High-pass | 10–2,000 Hz, 0 off | Square, horizontal | Left / Right, 1 Hz | 1 Hz |

Shift slows pointer movement tenfold. Double-click a circle for unity gain. Home and End reach the gain limits. Alt-drag doubles Q in 80 px upward. Wheel steps multiply or divide by 1.1. Scrolling elsewhere remains native. Enter or blur applies a field once, Escape discards its draft.

Pass a positive `highPassHz` for a Butterworth high-pass. Add `onHighPassLive` for the square handle in parametric mode. Below 20 Hz it stays on the left edge. Double-click restores 80 Hz. Keep a separate cutoff field and bypass switch in the host.

Existing `onBandLive`, `onBandCommit` and `onBandCancel` clients retain a compact gain-only plot, including Alt-click reset. Nearby caps spread with a connector to their true positions. Use one callback family. The parametric family takes precedence.

## Accessibility

Each band is a named vertical gain slider with a frequency and Q description. Provide a visible group name. The fields and band selectors offer a single-pointer alternative to dragging. Focus adds a separate ring. Hover uses secondary, drag uses tertiary and disabled handles remain opaque above the trace. Lock with `disabled` to remove the editor controls from the Tab order.

## Data and real-time

Store changes on `onEditCommit`. A wheel burst finishes after 250 ms of inactivity or on blur. Escape, lost pointer capture and interrupted drags restore the starting band via preview before `onEditCancel`. Keep saved and preview values separate for inherited settings. High-pass callbacks follow the same preview and commit pattern.

The line shows the total filter response. Each dot sets one filter, so the line may miss a dot or exceed its gain. Use `createEqResponse(bands, highPassHz)(hz)` for exact dB readouts. It evaluates every supplied peak. Limit the host to three for Lab. This component does not process audio.

Optional `pre` and `post` overlays take uniformly spaced FFT bins from DC to 24 kHz in dBFS. Use a signal for live frames. Send an empty array on loss or channel mismatch. The overlays span −90 to 0 dBFS independently of the gain grid. Painting stops at rest.

## Do / Don't

- Do preserve band order when frequencies cross. Keep add, remove and role inheritance in the host.
- Don't offset filter frequencies to separate overlapping handles.

## Spec values used

Custom audio control. The parametric plot is 256 px tall and the gain-only view is 192 px tall. Plot limits are +18 and −24 dB. Use the surface-container role, medium corners, a 2 px primary stroke and an 8% fill to zero. Round 20 px caps have 44 px targets. The fields stack below 352 px of available width.

## Design decisions

Programmatic frequency, gain and Q changes share one [slow-effects spring](../foundations/value-controls.md#presets-and-resets) with the response. Frequency and Q interpolate logarithmically. Direct edits and reduced motion are immediate. Sample exact band centers between pixel columns to preserve narrow peaks.

## Replaces in herald-mix-lab

The peaking plot and band fields in the EQ inspector. Map `frequency`, `gain` and `q` to `freqHz`, `gainDb` and `q`. The host owns permissions, role fallback, channel history, high-pass bypass and telemetry selection. The live docs simulate those edits locally.
