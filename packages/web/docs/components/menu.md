---
name: Menu
import: import { Menu } from "@authentiq-tech/web"
summary: A short list of actions opened from a button.
when: Offer a few related actions
category: overlays
status: stable
m3: MenuTokens.kt
replaces: marker-menu.tsx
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

Closed and open. Items can be disabled. Escape and a press outside close the menu.

## Accessibility

The trigger has `aria-haspopup="menu"`. The list is a menu. Each item is a menuitem.

## Do / Don't

- Do keep the list short.
- Don't put a form in a menu. Use Dialog.

## Spec values used

`MenuTokens` (41.1.19): container surface-container, shape corner extra-small, elevation level 2. Item height is 48, from the list one-line height, because the menu token file does not set it.

## Design decisions

The menu is positioned under the trigger. It does not use a portal.

## Replaces in herald-mix-lab

`marker-menu.tsx` and the context menus.
