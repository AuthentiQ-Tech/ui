---
name: Tabs
import: import { Tabs } from "@authentiq-tech/web"
summary: A row of panels. The selected tab keeps a primary indicator.
when: Switch a panel without leaving the page
category: navigation
status: stable
m3: PrimaryNavigationTabTokens.kt
replaces: inspector pages, guide sections
related: NavigationRail, SideSheet
---

# Tabs

## When to use / when not to use

- Use Tabs when one region of the page switches between a few peer panels.
- Use NavigationRail when the choice changes the whole screen.
- Use a menu when the choices are actions, not panels.

## Import

`import { Tabs } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hovered, focused, pressed, and disabled. The selected tab is primary and shows the indicator. Arrow keys move among enabled tabs.

## Accessibility

The container is a tablist. Each item is a tab with `aria-selected`. Only the selected tab is in the tab order.

## Do / Don't

- Do keep the labels short and parallel.
- Don't put a second action inside a tab.

## Spec values used

`PrimaryNavigationTabTokens` (41.1.19): container surface, height 48, label title-small, active icon and label primary, inactive on-surface-variant, indicator primary. The token indicator is 3dp with a 3dp corner. The spacing scale has no 3 step, so the indicator is 4 tall.

## Design decisions

Tabs are a custom tablist. The package does not import a tabs primitive.

## Replaces in herald-mix-lab

Inspector pages and guide sections.
