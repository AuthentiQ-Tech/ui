---
name: Fab
import: import { Fab } from "@authentiq-tech/web"
summary: Floating action button in three container colors and four sizes.
when: The main floating action
category: actions
status: stable
m3: FabPrimaryTokens.kt
replaces: none
related: Button, IconButton, Ripple
---

# Fab

## When to use / when not to use

- Use Fab for the one primary action that floats over a view, such as add.
- Use Button when the action sits in the page flow and has a visible label.
- Use IconButton for an icon action in a toolbar.
- One FAB per view.

## Import

`import { Fab } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->
<!-- example: container -->

## Props

<!-- props -->

## Variants and states

`primary`, `primary-container`, and `secondary-container`. Sizes are 40, 56, 80, and 96. The live docs compare all twelve combinations.

| Size | Footprint | Glyph | Corner |
| --- | --- | --- | --- |
| sm | 40 | 24 | 12 |
| md | 56 | 24 | 16 |
| lg | 80 | 28 | 20 |
| xl | 96 | 36 | 28 |

- Rest uses a diffuse shadow. Hover lifts the button by 2px and broadens its shadow. Keyboard focus shows an immediate ring.
- Pointer press settles the button onto a contact shadow. Space and Enter start a centered ripple. Release restores the current elevation.
- Disabled suppresses motion feedback, shadow and activation. Contrast themes suppress shadows. Reduced motion removes lift, ripple and transition time.
- FAB performs one action. It has no drag or selection mode.

## Accessibility

Role is `button`. `aria-label` is required because there is no visible text. Keyboard focus shows `focus-ring`. Activate with Enter or Space.

## Do / Don't

- Do give the icon an action name, not the icon's shape.
- Don't put a text label inside a Fab. Use Button for a labeled action.

## Spec values used

`FabSmallTokens` 40, corner medium, icon 24. `FabBaselineTokens` 56, corner large, icon 24. `FabMediumTokens` 80, corner large-increased, icon 28. `FabLargeTokens` 96, corner extra-large, icon 36. `FabPrimaryTokens`, `FabPrimaryContainerTokens`, and `FabSecondaryContainerTokens`: container colors primary, primary-container, and secondary-container. Elevation level 3, hover level 4, pressed level 3.

## Design decisions

The default size is the 56 baseline, named `md`, so it lines up with Button and IconButton size names. Default-spatial interpolates the footprint, corners and glyph. Default-effects handles paint. The paper shadow, floating shadow and pressed contact shadow replace the baseline elevation recipe for a softer edge. Render the FAB over content without filtering the pixels underneath it. An extended FAB with a label is a later component.

## Replaces in herald-mix-lab

None yet.
