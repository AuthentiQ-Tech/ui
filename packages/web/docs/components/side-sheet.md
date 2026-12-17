---
name: SideSheet
import: import { SideSheet } from "@authentiq-tech/web"
summary: A modal panel on the end edge of the page.
when: Show a panel beside the page
category: overlays
status: stable
m3: NavigationDrawerTokens.kt
replaces: inspector, settings, guide
related: Dialog, BottomSheet
---

# SideSheet

## When to use / when not to use

- Use SideSheet for a panel such as an inspector or settings.
- Use Dialog for a short confirmation.
- Use BottomSheet when the panel should rise from the bottom.

## Import

`import { SideSheet } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Open and closed. Escape, the backdrop, and Close dismiss it.

## Accessibility

The element is a native dialog. The title names it. Close is a button.

## Do / Don't

- Do keep the title to the panel name.
- Don't use a side sheet for one yes-or-no question. Use Dialog.

## Spec values used

`NavigationDrawerTokens` (41.1.19): width 360, drawn as 384 because that is the nearest spacing step. Start corners are large. Container is surface-container-high, matching the dialog. Elevation is level 3.

## Design decisions

The sheet is a native dialog pinned to the end edge.

## Replaces in herald-mix-lab

The inspector, settings, and guide panels.
