---
name: SpectrumAnalyzer
import: import { SpectrumAnalyzer } from "@authentiq-tech/web/audio"
summary: A bar spectrum of one signal. Bins update on a canvas without a React render.
when: See a spectrum
category: audio
status: stable
m3: custom
replaces: spectrum overlay
related: EqEditor, LevelMeter
---

# SpectrumAnalyzer

## When to use / when not to use

- Use SpectrumAnalyzer to show energy across frequency.
- Use LevelMeter for a single level.
- Use EqEditor when the person is shaping the curve.

## Import

`import { SpectrumAnalyzer } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The bars fill from −60 dBFS to 0. The next frame clears old bars when the host supplies an empty list. Label lost input separately from silence. A stopped stream retains its last snapshot until the host clears it. No hold, interpolation or interaction states apply, including in reduced motion.

## Accessibility

The host is an image with `label` as its name. The canvas is hidden from assistive tech. This view is not a control.

## Data and real-time

`bins` may be an array or a `Signal` of an array. The paint loop reads the snapshot once per frame and does not call setState.

## Do / Don't

- Do pass one magnitude per bin, in dBFS.
- Don't put a React state update inside the frame that feeds the bins.

## Spec values used

Custom. The plot is 192 tall, rounded medium, on surface-container. Bars use the primary role, with a 2 px gap and 12 px inset. Group adjacent bins when bars would be narrower than 3 px. Paint the highest finite magnitude in each group, including the final bin.

## Design decisions

One canvas and one animation frame, the same budget as the strip bank. Theme colors come from `createCanvasTheme`.

## Replaces in herald-mix-lab

One ordered series from the EQ inspector. Lab overlays two logarithmic traces with a lower floor.
