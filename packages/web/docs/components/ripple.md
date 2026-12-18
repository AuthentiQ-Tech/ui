---
name: Ripple
import: import { Ripple } from "@authentiq-tech/web"
summary: Bounded press feedback for a state-layer control. Pointer input starts at contact and keyboard input starts in the center.
when: A custom pressable surface
category: actions
status: stable
m3: StateTokens.kt
replaces: none
related: Button, IconButton, Fab, SegmentedButton
---

# Ripple

## When to use / when not to use

- Add one Ripple inside a new pressable library control with state-layer and focus-ring.
- Button, IconButton, Fab and SegmentedButton already contain Ripple.
- Keep continuous controls and live meter surfaces free of press waves.

## Import

`import { Ripple } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

One bounded wave inherits the host size, corner, and foreground color. Rest, hover, focus, selected and disabled appearance belong to the parent. There is no standalone size, shape or selection prop.

- A primary pointer starts at the contact point. Space or Enter starts at the center. Holding a key does not repeat the wave. Space on a link keeps native scrolling.
- Expansion reaches the farthest corner. Hold maintains coverage. Release, cancellation, pointer exit or focus loss starts the fade. Rapid presses can overlap while the earlier wave fades.
- Disabled hosts and reduced motion suppress the wave. Setting disabled on Ripple alone leaves the parent actionable.

## Accessibility

The wave is hidden from assistive technology. Keep role, accessible name, activation, keyboard focus and disabled semantics on the parent. Preserve focus-ring even with reduced motion.

## Do / Don't

- Do put Ripple directly inside the painted control.
- Don't use it as a standalone action or add a second wave to a built-in button.

## Spec values used

AndroidX StateTokens.kt PressedStateLayerOpacity maps to the pressed state layer at 10%. The library uses the host's currentColor. The timing recipe is an AuthentiQ adaptation of the M3 effects springs.

## Design decisions

Expansion and fade play at quarter speed by default on every host. The playback rate comes from rippleRate in packages/tokens/src/state.ts. The docs comparison sets `--aq-ripple-rate: 1` on the stage. Slow-effects expands the wave. Fast-effects sets its minimum visibility for taps. Default-effects fades it out after release. Only transform and opacity animate. The icon and label stay in place. Changing to reduced motion cancels in-flight waves.

## Replaces in herald-mix-lab

No standalone lab equivalent. Product code uses the containing control.
