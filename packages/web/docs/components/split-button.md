---
name: SplitButton
import: import { SplitButton } from "@authentiq-tech/web"
summary: A primary action joined to a menu of related actions.
when: Pair an action with a menu
category: actions
status: stable
m3: custom
replaces: none yet
related: Menu, Button
---

# SplitButton

## When to use / when not to use

- Use SplitButton when one action is the usual choice and a few others sit beside it.
- Use Menu when there is no primary action.
- Use Button when there is only one action.

## Import

`import { SplitButton } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The primary button runs `onClick`. The icon button opens the menu. Escape and a press outside close the menu.

## Accessibility

The primary button is named by `label`. The menu button is named `{label} menu`. Items are menuitems.

## Do / Don't

- Do put the usual action on the primary button.
- Don't hide the only action in the menu.

## Spec values used

There is no split-button token file in the 41.1.19 set. The two buttons use the connected button group. The menu uses MenuTokens.

## Design decisions

The chevron is a filled icon button so it matches the primary button.

## Replaces in herald-mix-lab

Nothing yet. The component is ready for a primary action with alternates.
