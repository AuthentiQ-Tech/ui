---
name: TopAppBar
import: import { TopAppBar } from "@authentiq-tech/web"
summary: The title bar for a screen, with a leading icon and trailing actions.
when: Name the screen
category: navigation
status: stable
m3: AppBarSmallTokens.kt
replaces: top-bar.tsx frame
related: NavigationRail, IconButton
---

# TopAppBar

## When to use / when not to use

- Use TopAppBar for the screen title and the actions that belong to the whole screen.
- Use NavigationRail for destinations.
- Use a dialog title when the title belongs to a modal.

## Import

`import { TopAppBar } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Resting and scrolled. The raised state uses surface-container and the soft paper shadow. High contrast removes the shadow. The title can truncate beside the actions while retaining its full accessible text. When there is too little space, the actions wrap onto another row and the bar grows past 64 px. Compact density changes the row and action gaps from 8 to 4 px.

The host supplies scrolled from its own scroll region. Background and shadow use default-effects and reverse in place. Reduced motion settles immediately. The opaque header protects the title over moving content. Only the slotted controls receive hover, focus, press, Ripple, selection or disabled states. The header has no drag or error state.

## Accessibility

The element is a header. The title is text. Leading and trailing controls keep their own names.

## Do / Don't

- Do put screen-level actions in the trailing slot.
- Don't repeat the page heading as a second title in the bar when the page already names itself.

## Spec values used

`AppBarSmallTokens` (41.1.19): height 64, title title-large, subtitle label-medium. `AppBarTokens`: container surface, on-scroll container surface-container, elevation 0 and level 2 when scrolled, title on-surface, subtitle on-surface-variant, icons 24. Leading space is 4.

## Design decisions

The host supplies Search and other actions. Keep the widest action label in the layout, especially near the wrap threshold. The live example stacks Play and Pause in the same grid cell, hides the inactive label and keeps one PlayPauseMorph mounted. The button and its accessible name follow playback immediately.

AuthentiQ reserves 6 px at each outer edge to clear the 3 px focus ring and its 2 px offset. It uses --aq-paper-shadow from packages/tokens/src/paper.ts in place of the level 2 shadow. The background stays opaque so moving text cannot show through.

## Replaces in herald-mix-lab

Lab 5209d94, `ui/src/components/shell/top-bar.tsx` and `ui/src/lib/engine.ts`. The engine store supplies connected and transport.playing. Play and Pause update playing immediately and send a version 2 transport action named play or pause. Offline disables the action. The local study simulates playback. Sticky notes and docs search demonstrate layout. The product owns source, recording and live telemetry.
