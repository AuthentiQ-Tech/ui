---
name: Stepper
import: import { Stepper } from "@authentiq-tech/web"
summary: A short sequence of steps, with the current step marked.
when: Step through setup
category: navigation
status: stable
m3: custom
replaces: step-frame.tsx, setup-wizard.tsx
related: Dialog, Button
---

# Stepper

## When to use / when not to use

- Use Stepper for a short setup the operator can revisit.
- Use Dialog when one confirmation is enough.
- Use Tabs when the panels are peers, not a sequence.

## Import

`import { Stepper } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Upcoming, current, and complete. Complete steps show a check. The host changes `value` on selection. Hovering the label tints the circular target. Press contracts the disc with fast-spatial motion and starts a centered quarter-speed ripple. Release restores the disc. A keyboard ring surrounds the target. The current disc softens to a rounded square as the connector fills in reading order. The check and number crossfade with fast-effects and scale with default-spatial motion. The connector and corner changes use default-spatial and reverse on Back. Current semantics change immediately. Reduced motion skips movement. Compact density closes the label gap. Labels wrap. Disabled steps suppress activation and feedback. Drag and error states belong to the step content.

## Accessibility

The sequence is a group named by `label`. The current step sets `aria-current="step"`. Tab moves between enabled buttons with a visible focus ring. Enter or Space requests a step. Set `disabled` on a destination to skip it.

## Do / Don't

- Do keep any illustration secondary to the active step.
- Don't hide later steps. The operator can jump.

## Spec values used

There is no stepper token file. The current mark is primary and corner full at 32. Complete uses primary-container. The 2 px connector uses outline-variant and fills with a blend of primary and primary-container. The 44 px target keeps the ripple centered. See stepGeometry in packages/tokens/src/selection.ts. Upcoming discs use surface-container-high. Keep blur on the surrounding paper.

## Design decisions

The stepper does not import an illustration. The host owns illustrations. The component reserves one grid cell for both number and check. The outer button remains clickable across its label.

## Replaces in herald-mix-lab

At Lab revision `5209d94`, `ui/src/components/setup/setup-wizard.tsx` owns an index from 0 to 7, resets on open and bounds Back and Next. `step-frame.tsx` hosts step content. Map indices to stable IDs and keep validation in the host. The short example allows direct navigation. The eight-step study limits moves to adjacent steps and runs without engine actions.
