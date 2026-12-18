---
name: Menu
import: import { Menu } from "@authentiq-tech/web"
summary: A short list of actions opened from a button.
when: A few actions
category: overlays
status: stable
m3: MenuTokens.kt
replaces: none yet
related: SplitButton, Dialog
---

# Menu

## When to use / when not to use

- Use Menu for a few actions that belong to one button.
- Use Dialog when the operator must confirm.
- Use Select when the control sets a value rather than running an action.

## Import

`import { Menu } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Use the tonal label and chevron, or supply non-interactive content such as a More icon for the text button. Trigger heights are XS 32, SM 40 (default), MD 56, LG 96 and XL 136 px. Align to logical start or end.

Each item needs a unique `value` and visible `label`. Optional `icon` is decorative. Disabled rows stay visible and keyboard navigation skips them. Empty lists and disabled triggers cannot open. Commands call `onSelect(value)` once and close. Hover, focus, press and open are transient. Commands have no persistent selection or drag state.

## Accessibility

Supply a descriptive label even for an icon. The button reports expanded state and controls a named menu. Enter, Space or Down opens it. Navigate with arrows, Home, End or typeahead. Enter or Space activates a menuitem. Escape closes and returns focus. Pressing outside dismisses the menu.

## Do / Don't

- Keep the list short and name commands with verbs.
- Keep inputs and repeated editing in a dialog. Never nest a second button in the trigger.

## Spec values used

`MenuTokens.kt` (41.1.19) specifies surface-container, extra-small corners and elevation 2. The one-line list pattern supplies a 48 px minimum row. Our raised paper uses a large corner, 78% surface tint, 18 px blur and a soft shadow. High contrast uses solid paper. See `packages/tokens/src/paper.ts` and `menu.ts`.

## Design decisions

The menu sizes its ScrollView to the space available on the chosen side of the trigger. The menu retains keyboard focus management and the viewport adds no tab stop.

Radix handles keyboard input and collision positioning. The nonmodal popup portals to the theme root or document body. It opens 4 px away, leaving 12 px at viewport edges. Width is 192–352 px where space permits. Long lists scroll. The sheet fades from 96% scale at the anchor and fades out toward 98%. Rows blend highlight with fast effects and use quarter-speed Ripple. Reduced motion skips travel.

## Replaces in herald-mix-lab

The demo isolates the eight category commands from `marker-bar.tsx`. Live input requires recording and Lead also requires a selected channel. Keep `marker-menu.tsx` as a dialog for repeated marking, note entry and seeking.
