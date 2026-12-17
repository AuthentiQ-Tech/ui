---
name: CommandPalette
import: import { CommandPalette } from "@authentiq-tech/web"
summary: A dialog that filters a list of commands as the operator types.
when: Jump to an action by name
category: overlays
status: stable
m3: custom
replaces: command-palette.tsx
related: Dialog, Menu
---

# CommandPalette

## When to use / when not to use

- Use CommandPalette when the operator knows the name of an action.
- Use Menu when the actions fit in a short list.
- Use Select when the control stores a value.

## Import

`import { CommandPalette } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Open and closed. The field filters the list. The highlighted row uses secondary-container. Choosing an item closes the palette.

## Accessibility

The shell is a dialog named by `label`. The field is a combobox. Each command is an option. Arrow keys move the highlight.

## Do / Don't

- Do use the same words the operator would search for.
- Don't put a confirmation inside the palette. Open a Dialog from the command.

## Spec values used

There is no command-palette token. The shell uses DialogTokens. Rows are 48 tall, body-large, and the active row is secondary-container.

## Design decisions

Filtering and the arrow keys come from cmdk. The dialog around it is ours.

## Replaces in herald-mix-lab

`command-palette.tsx`.
