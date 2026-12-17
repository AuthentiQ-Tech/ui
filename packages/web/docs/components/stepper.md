---
name: Stepper
import: import { Stepper } from "@authentiq-tech/web"
summary: A short sequence of steps, with the current step marked.
when: Move through a setup one step at a time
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

Upcoming, current, and complete. Complete steps show a check. Choosing a step moves the current index.

## Accessibility

The sequence is a group named by `label`. The current step sets `aria-current="step"`. Each step is a button.

## Do / Don't

- Do show one illustration for the current step beside the stepper.
- Don't hide later steps. The operator can jump.

## Spec values used

There is no stepper token file. The current mark is primary and corner full at 32. Complete uses primary-container. The connector is outline-variant.

## Design decisions

The stepper does not import an illustration. The example passes the setup illustrations for the current step.

## Replaces in herald-mix-lab

`step-frame.tsx` and `setup-wizard.tsx`.
