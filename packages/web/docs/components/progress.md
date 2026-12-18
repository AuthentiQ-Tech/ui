---
name: Progress
import: import { Progress } from "@authentiq-tech/web"
summary: A linear or circular indicator for a known percent or an open wait.
when: Show task progress
category: communication
status: stable
m3: LinearProgressIndicatorTokens.kt
replaces: analysis percent
related: LoadingIndicator
---

# Progress

## When to use / when not to use

- Use Progress when a task has a percent, or when it is still running and the percent is unknown.
- Use LoadingIndicator for a short wait that is not a measured task.
- Use a meter for a live audio level.

## Import

`import { Progress } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Linear and circular. Determinate when `value` is set. Indeterminate when it is omitted. `wavy` draws the active indicator as a wave. Large uses a taller straight track or a larger ring. Both densities preserve geometry.

Values clamp to 0–100. Nonfinite samples show an unknown wait. The percentage and aria-valuenow update immediately. The first reading after an unknown wait paints immediately. The waiting arc occupies 35% of the ring and carries no measured value. Only subsequent readings ease the fill and track gap with slow-effects. Interrupting the transition starts the next one at the current painted value. In wavy mode the crests move inside the filled area, pausing at zero and completion. Unknown lines shuttle a third of the width and rings turn continuously over two slow-spatial durations. Reduced motion snaps to the reported value, freezes the crests and centers the waiting segment or holds the open arc. The host owns cancellation and errors. Hover, focus, press, drag, selection and disabled states belong to surrounding controls.

The linear percentage rolls changed digits and reserves space for 100%. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

Role is `progressbar`. The label names it. Determinate sets `aria-valuenow`. Indeterminate omits it. The motion stops when the operator prefers reduced motion.

## Do / Don't

- Do keep the label to the task name.
- Don't use progress for a volume or a fader. Use Slider.

## Spec values used

`LinearProgressIndicatorTokens.kt` uses Height, TrackThickness, ActiveThickness and StopSize 4, LargeHeight 10, ActiveWaveAmplitude 3, ActiveWaveWavelength 40 and IndeterminateActiveWaveWavelength 20. `CircularProgressIndicatorTokens.kt` uses Size 40, LargeSize 48, ActiveThickness 4, ActiveWaveAmplitude 1.6 and ActiveWaveWavelength 15. Both use TrackActiveSpace. Use primary over secondary-container.

## Design decisions

The straight large bar thickens to 10 px. Both wave sizes keep a 4 px stroke within 10 px. Pin each tip to the smooth track centerline. Taper the wave amplitude to zero over the outer 40% of a wavelength at each end. Round caps extend 2 px beyond the line path, so inset each endpoint by 2 px. On a ring, match the start and end angles of the smooth arc. Fit seven periods around the full circle. During an unknown wait the entire segment travels with its round caps. Only visible waves redraw, using the CSS phase and the current measured span. The large ring scales as a unit. The gap reveals the parent. Mirror the line once in RTL. The stop stays at the far end, on the left in RTL, while the number keeps its percent sign. Circular travel stays clockwise. Reserve blur for a floating parent. These are AuthentiQ rendering choices.

## Replaces in herald-mix-lab

Lab 5209d94 under `ui/src`. In `lib/engine-messages.ts`, progress messages pass kind and numeric progress to setProgress in `stores/timeline-store.ts`. The latest overview and analysis fractions commit independently. `components/timeline/timeline-panel.tsx` displays each times 100 rounded to an integer. Missing updates retain the previous reading. The study simulates these updates locally. The product currently shows text.
