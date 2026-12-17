---
name: Dialog
import: import { Dialog } from "@authentiq-tech/web"
summary: A modal for a title, an explanation, and actions.
when: Confirm a step that cannot be undone
category: overlays
status: stable
m3: DialogTokens.kt
replaces: setup frame, evaluate, tune, calibrate
related: Menu, SideSheet
---

# Dialog

## When to use / when not to use

- Use Dialog when the operator must confirm or finish a short task before returning.
- Use Menu for a list of actions that does not block the page.
- Use SideSheet when the task is a longer panel beside the page.

## Import

`import { Dialog } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Open and closed. Escape, the backdrop, and Close dismiss it. Actions sit at the end.

## Accessibility

The element is a native dialog. `showModal` traps focus. The title names it. Close is a button.

## Do / Don't

- Do name the consequence in the title.
- Don't stack a second dialog on the first.

## Spec values used

`DialogTokens` (41.1.19): container surface-container-high, shape corner extra-large, headline headline-small, supporting text body-medium on-surface-variant, icon 24, elevation level 3. The scrim is scrim at 32 percent.

## Design decisions

The dialog is the native element, so focus and Escape come from the browser.

## Replaces in herald-mix-lab

The setup frame and the evaluate, tune, and calibrate dialogs.
