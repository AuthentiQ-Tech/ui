---
name: Dialog
import: import { Dialog } from "@authentiq-tech/web"
summary: A modal for a title, an explanation, and actions.
when: Confirm an action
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

Keep the controlled dialog mounted. Escape, the backdrop and Close request false. The host owns drafts, validation, disabled actions and errors. Actions wrap at the logical end. The dialog itself has no selection or drag state.

Use paper over still content and solid over moving content. Increased contrast and reduced transparency select solid automatically. One responsive size caps at 36 rem with a 1 rem viewport inset. Compact density reduces padding from 24 to 16 px and gaps from 16 to 12 px.

Opening lifts the panel 8 px with default-spatial and builds the shadow with slow-effects. Closing returns focus immediately. Browsers with discrete display and overlay transitions can finish the exit in the top layer. Reopen to reverse the lift. Reduced motion snaps to the endpoint. Close uses IconButton hover, focus ring, fast-spatial press and quarter-speed Ripple.

## Accessibility

The element is a native dialog. `showModal` traps focus. The title names it. Close is a button.

## Do / Don't

- Do name the consequence in the title.
- Don't stack a second dialog on the first.

## Spec values used

`DialogTokens.kt` (41.1.19): container surface-container-high, shape corner extra-large, headline headline-small, supporting text body-medium on-surface-variant, icon 24, elevation level 3. The scrim is scrim at 32 percent.

## Design decisions

AuthentiQ replaces the container fill and elevation with one raised paper layer. The 40 px Close target surrounds a 24 px glyph. Keep the opener mounted so the native dialog can restore focus.

## Replaces in herald-mix-lab

Lab 5209d94, ui/src/components/shell/settings-panel.tsx. Settings is a side panel in Lab. The local study isolates Launch at login in a modal. Save submits launchAtLogin as a boolean with the other settings. A successful reply applies returned settings. Failure alerts and preserves the draft. The simulation echoes the requested value on acceptance, displays failures inline and cancels pending work on dismissal.
