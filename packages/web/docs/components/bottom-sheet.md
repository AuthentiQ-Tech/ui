---
name: BottomSheet
import: import { BottomSheet } from "@authentiq-tech/web"
summary: A modal panel along the bottom of the page.
when: Show a panel from the bottom
category: overlays
status: stable
m3: custom
replaces: none yet
related: SideSheet, Dialog
---

# BottomSheet

## When to use / when not to use

- Use BottomSheet for a short panel that should sit along the bottom.
- Use SideSheet for a tall inspector.
- Use Dialog for a centered confirmation.

## Import

`import { BottomSheet } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Open and closed. Escape, the backdrop, and Close dismiss it.

## Accessibility

The element is a native dialog. The title names it. Close is a button.

## Do / Don't

- Do use it for a compact set of controls.
- Don't hide a long form in it. Use SideSheet.

## Spec values used

The 41.1.19 token set has no bottom-sheet file. The container is surface-container-high, the top corners are large, and the elevation is level 3, matching the dialog.

## Design decisions

The sheet is a native dialog pinned to the bottom edge.

## Replaces in herald-mix-lab

Nothing yet. The component is ready for a bottom panel.
