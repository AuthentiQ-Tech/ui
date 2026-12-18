---
name: Snackbar
import: import { Snackbar, toast } from "@authentiq-tech/web"
summary: A short confirmation that waits in a queue until the current one closes.
when: Confirm a finished action
category: communication
status: stable
m3: SnackbarTokens.kt
replaces: none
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

One snack is visible. Further calls to `toast` wait. An action uses inverse-primary. The timer starts on display and defaults to four seconds. Hover, keyboard focus or a hidden document suspends dismissal. Once all three clear, the full interval restarts. Hover persists across queue changes while focus belongs to the current action. Supply label and onAction together. Activation calls onAction and removes the current message. A duration of 0 waits for an action or clearToasts(), which also clears waiting messages.

Each new message rises one spacing step with default-spatial. Replacement and dismissal update the live region immediately. Reduced motion skips entry. The XS text Button owns hover, focus-visible, press and Ripple. There is no selection, dragging, disabled action or error variant. Compact density tightens inline padding and gap with fast spatial motion without shrinking the minimum height.

## Accessibility

The region is a polite status. The action is a button. Mount one Snackbar on the page.

## Do / Don't

- Do say what happened in one sentence.
- Don't use a snackbar for an error the operator must fix before leaving. Use Banner.

## Spec values used

`SnackbarTokens` (41.1.19): container inverse-surface, text inverse-on-surface, action inverse-primary, type body-medium, action label-large, height 48, shape corner extra-small, elevation level 3. For soft paper use corner-medium and the paper shadow, removed in high contrast. The two-line height of 68 has no spacing step, so the row grows from 48.

## Design decisions

`toast` pushes onto a queue. `Snackbar` shows the first item. The bar is not fixed. The page places it.

## Replaces in herald-mix-lab

Proposed for completed actions only. At Lab 5209d94, `ui/src/components/mix-console.tsx` keeps engine alerts until dismissal or eviction from the latest five. The study simulates save, undo and export locally. Keep failures in Banner.
