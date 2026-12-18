---
name: CommandPalette
import: import { CommandPalette } from "@authentiq-tech/web"
summary: A dialog that filters a list of commands as the operator types.
when: Jump by name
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

Opening focuses search and starts with a fresh query and highlight. Supply unique nonempty values, readable labels and optional disabled flags. Search uses fuzzy matching on labels. Hover or arrows preview an enabled command immediately. Enter or click passes its value once before requesting close. Escape, Close and the backdrop cancel. No matches and disabled rows cannot commit.

Use Dialog paper or solid. Dialog owns the responsive width, compact insets, lift and synchronized panel and backdrop fade. Keep the palette mounted and leave the filtered rows intact through exit. Reset on the next open. Reduced motion skips both fades. Search keeps its focus ring and position as the list filters. Rows use state layers and quarter-speed Ripple on press. There is no persistent selection, dragging or validation state.

## Accessibility

The shell is a dialog named by `label`. The field is a combobox. Each command is an option. Arrow keys move the highlight.

## Do / Don't

- Do use the same words the operator would search for.
- Don't put a confirmation inside the palette. Open a Dialog from the command.

## Spec values used

There is no command-palette token. The shell uses DialogTokens.kt. AuthentiQ rows are 48 px tall (40 compact), body-large, and the active row is secondary-container.

## Design decisions

The results use a bounded ScrollView. Keep focus in Search while arrow keys reveal the active result. Results scroll independently of the search field.

Filtering and the arrow keys come from cmdk. The dialog around it is ours.

## Replaces in herald-mix-lab

Lab 5209d94, ui/src/components/shell/command-palette.tsx and ui/src/components/mix-console.tsx. The session store owns palette visibility. Enter runs the first substring match, then closes. Settings calls setSettingsOpen(true). Escape drops the query. The study reports the selected ID locally. Fuzzy matching, arrow preview, unavailable rows and the empty message are library extensions.
