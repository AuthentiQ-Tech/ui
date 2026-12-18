---
name: NavigationRail
import: import { NavigationRail } from "@authentiq-tech/web"
summary: A narrow column of destinations. The selected item uses a filled icon.
when: Switch app sections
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

The collapsed rail stays 96 px wide. Compact density reduces the icon-to-label gap. An optional header precedes the destinations. The current page has a secondary-container pill. When selectedIcon is supplied, both glyphs share a 24 px slot and crossfade with fast-effects. A single supplied icon stays mounted through selection. Use decorative artwork with matching optical centers.

Hover changes the state layer with fast-effects. Keyboard focus adds a ring. Press starts a bounded quarter-speed ripple. Release fades it. The controlled value sets selection immediately. The pill expands from the center with default-spatial and contracts on deselection. Color uses fast-effects. Reduced motion snaps to the final state and skips the wave. Disabled buttons skip interaction. There is no drag or error state.

## Accessibility

The element is a navigation landmark named by `label`. The selected destination sets `aria-current="page"`. Tab skips disabled destinations. Enter or Space requests the destination value.

## Do / Don't

- Do pass a filled icon as `selectedIcon`.
- Don't use the rail for a long list of pages.

## Spec values used

`NavigationRailCollapsedTokens` (41.1.19): container surface, width 96, top space 44, item space 4, elevation 0. `NavigationRailBaselineItemTokens`: item height 64, icon 24, indicator corner full, indicator padding 16, icon-to-label space 8. `NavigationRailColorTokens`: indicator secondary-container, active icon on-secondary-container, active label secondary, inactive icon and label on-surface-variant.

## Design decisions

ScrollView.Viewport keeps the navigation landmark as the vertical scroll owner. A short rail reveals focused destinations without adding a second tab stop or covering labels with a thumb.

Keep the rail on an opaque page or inside a single paper host. The button owns input across its entire label and the icon pill bounds the ripple, halo and focus ring. Short containers scroll vertically. The header and 64 px destinations keep their size. The rail reveals a newly selected destination and protects keyboard focus during resize. Try Short rail with Search header, then use Replay selection. Long labels truncate. Keep destination names distinct at this width. Compact spacing, motion and disabled handling are AuthentiQ extensions.

## Replaces in herald-mix-lab

Lab 5209d94 has no rail. In apps/docs/src/App.tsx the path determines the section. A new value routes home to /, foundations to /foundations/paper and components to /components/button. Selecting the current section keeps the page. The study previews the route locally until Open page. Disabling the current destination returns to Home in the study.
