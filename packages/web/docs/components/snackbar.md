---
name: Snackbar
import: import { Snackbar, toast } from "@authentiq-tech/web"
summary: A short confirmation that waits in a queue until the current one closes.
when: Confirm a finished action
category: communication
status: stable
m3: SnackbarTokens.kt
replaces: transient alerts
related: Banner
---

# Snackbar

## When to use / when not to use

- Use Snackbar after an action finishes, such as a save.
- Use Banner when the condition stays on the page.
- Use a dialog when the operator must answer before continuing.

## Import

`import { Snackbar, toast } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

One snack is visible. Further calls to `toast` wait. An action uses inverse-primary. The snack closes after four seconds, or when the action is pressed. A duration of 0 stays until the action.

## Accessibility

The region is a polite status. The action is a button. Mount one Snackbar on the page.

## Do / Don't

- Do say what happened in one sentence.
- Don't use a snackbar for an error the operator must fix before leaving. Use Banner.

## Spec values used

`SnackbarTokens` (41.1.19): container inverse-surface, text inverse-on-surface, action inverse-primary, type body-medium, action label-large, height 48, shape corner extra-small, elevation level 3. The two-line height of 68 has no spacing step, so the row grows from 48.

## Design decisions

`toast` pushes onto a queue. `Snackbar` shows the first item. The bar is not fixed. The page places it.

## Replaces in herald-mix-lab

Transient alerts.
