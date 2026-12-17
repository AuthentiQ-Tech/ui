---
name: NavigationRail
import: import { NavigationRail } from "@authentiq-tech/web"
summary: A narrow column of destinations. The selected item uses a filled icon.
when: Switch the main sections of an app
category: navigation
status: stable
m3: NavigationRailCollapsedTokens.kt
replaces: docs site nav
related: TopAppBar, Tabs
---

# NavigationRail

## When to use / when not to use

- Use NavigationRail for three to seven destinations that change the screen.
- Use Tabs for panels inside one screen.
- Use a list when the destinations are a long catalog.

## Import

`import { NavigationRail } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hovered, focused, and pressed. The selected destination shows `selectedIcon` inside a secondary-container pill and a secondary label.

## Accessibility

The element is a navigation landmark named by `label`. The selected destination sets `aria-current="page"`.

## Do / Don't

- Do pass a filled icon as `selectedIcon`.
- Don't use the rail for a long list of pages.

## Spec values used

`NavigationRailCollapsedTokens` (41.1.19): container surface, width 96, top space 44, item space 4, elevation 0. `NavigationRailBaselineItemTokens`: item height 64, icon 24, indicator corner full, indicator padding 16, icon-to-label space 8. `NavigationRailColorTokens`: indicator secondary-container, active icon on-secondary-container, active label secondary, inactive icon and label on-surface-variant.

## Design decisions

The narrow 80 width is not a separate variant. The rail stays at 96.

## Replaces in herald-mix-lab

The docs site uses the rail. The lab does not have one yet.
