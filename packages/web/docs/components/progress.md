---
name: Progress
import: import { Progress } from "@authentiq-tech/web"
summary: A linear or circular indicator for a known percent or an open wait.
when: Show how far a task has gone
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

Linear and circular. Determinate when `value` is set. Indeterminate when it is omitted. `wavy` draws the active indicator as a wave. Large uses the taller track.

## Accessibility

Role is `progressbar`. The label names it. Determinate sets `aria-valuenow`. Indeterminate omits it. The motion stops when the operator prefers reduced motion.

## Do / Don't

- Do keep the label to the task name.
- Don't use progress for a volume or a fader. Use Slider.

## Spec values used

`LinearProgressIndicatorTokens` and `CircularProgressIndicatorTokens` (41.1.19): track 4, large linear height 10, circular 40, large circular 48, stop 4. Wave amplitude 3 and wavelength 40 on the line. Circular wave amplitude 1.6 and wavelength 15. Active color is primary. Track color is secondary-container.

## Design decisions

The wave is drawn as indicator geometry. It is not an icon. A missing `value` is indeterminate.

## Replaces in herald-mix-lab

The analysis percent.
