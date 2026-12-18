---
name: Tabs
import: import { Tabs } from "@authentiq-tech/web"
summary: A row of panels. The selected tab keeps a primary indicator.
when: Switch panels in place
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

Primary tabs stay 48 px tall. Compact density reduces horizontal padding. Optional decorative icons stay beside labels. The strip scrolls horizontally. A label wider than the strip truncates but retains its accessible name.

Hover changes the state layer with fast-effects. Keyboard focus adds a ring. Press starts a bounded quarter-speed ripple. Release fades it. The controlled value sets selection immediately. A single rounded underline moves and changes width with default-spatial. Reverse midway to see it continue from its current position. Resizing the host or changing density realigns the line immediately. Color uses fast-effects. Reduced motion snaps to the final state and skips the wave. Disabled buttons skip interaction. There is no drag or error state.

## Accessibility

The container is a tablist. Each item is a tab with `aria-selected`. Only one enabled tab is in the tab order. Arrows wrap, skip disabled tabs and activate on focus movement. Left and Right follow writing direction. Home and End select the first and last enabled tabs.

## Do / Don't

- Do keep the labels short and parallel.
- Don't put a second action inside a tab.

## Spec values used

`PrimaryNavigationTabTokens` (41.1.19): container surface, height 48, label title-small, active icon and label primary, inactive on-surface-variant, indicator primary. The 3dp indicator uses the 3 px equivalent at the default root size, with fully rounded ends. See --aq-tab-indicator in packages/tokens/src/css.ts.

## Design decisions

ScrollView.Viewport keeps the tablist as the horizontal scroll owner. Arrow keys move focus and reveal the selected tab. The hidden bar leaves the underline and every tab target clear.

Keep the host surface visible between controls. Supply panelId on each item and give its panel the matching id and accessible name. Keep inactive panels hidden. Use stable unique values and choose an enabled value when the set changes. With a missing or disabled value no tab claims selection. The first enabled tab remains reachable without firing a change. The strip reveals the active tab after a resize or label reflow. Unrelated renders preserve manual scrolling. Compact spacing, motion and disabled handling are AuthentiQ extensions.

## Replaces in herald-mix-lab

Lab 5209d94, ui/src/components/guide/guide-panel.tsx and ui/src/lib/guides.ts. The guide starts at install. Topic buttons set the local slug immediately. The article reads the current locale and slug. Closing changes guideOpen in the session store and leaves the slug intact. The study substitutes Tabs and sample articles. Disabling the current topic returns to Install in the study.
