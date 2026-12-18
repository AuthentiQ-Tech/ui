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

The panel rises 8 px from 98% to full size with default-spatial. Panel, shadow and stationary scrim fade together with slow-effects. On dismissal the content becomes inert and the motion reverses. Keep the opener mounted. Native close returns focus immediately where discrete overlay transitions work. Other browsers close when the fade finishes. A controlled reopen cancels that pending close. Reduced motion snaps to the endpoint.

Press and release on the backdrop to dismiss. A drag from inside the panel leaves the draft intact. Close uses IconButton hover, focus ring, fast-spatial press and quarter-speed Ripple.

## Accessibility

The element is a native dialog. `showModal` traps focus. The title names it. Close is a button.

## Do / Don't

- Do name the consequence in the title.
- Don't stack a second dialog on the first.

## Spec values used

`DialogTokens.kt` (41.1.19): container surface-container-high, shape corner extra-large, headline headline-small, supporting text body-medium on-surface-variant, icon 24, elevation level 3. Use the scrim role at 32 percent.

## Design decisions

ScrollView bounds long content to the dialog height. Opening still focuses Close by default. The document keeps its existing scrollbar space while locked.

AuthentiQ replaces the container fill and elevation with one raised paper layer. The 40 px Close target surrounds a 24 px glyph. Paper adds a steady 4 px blur behind the scrim. Solid removes both blurs. Browsers without overlay support use a 94% panel tint to protect text when filters fail to paint. See packages/tokens/src/paper.ts.

## Replaces in herald-mix-lab

Lab 5209d94, ui/src/components/shell/settings-panel.tsx. Settings is a side panel in Lab. The local study isolates Launch at login in a modal. Save submits launchAtLogin as a boolean with the other settings. A successful reply applies returned settings. Failure alerts and preserves the draft. The simulation echoes the requested value on acceptance, displays failures inline and cancels pending work on dismissal.
