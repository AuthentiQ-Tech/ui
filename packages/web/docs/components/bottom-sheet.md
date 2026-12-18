---
name: BottomSheet
import: import { BottomSheet } from "@authentiq-tech/web"
summary: A modal panel along the bottom of the page.
when: A bottom panel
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

Full width, sized to the content up to the viewport height. Enter from below in either reading direction.

Keep the controlled sheet mounted. Close, Escape and a press and release on the backdrop request false. A drag from the content onto the backdrop leaves it open. Selection, disabled actions and errors belong to the content. Close uses IconButton’s hover layer, focus ring, fast-spatial press and quarter-speed Ripple.

Drag the horizontal handle down. Release after one third of the sheet’s height or 96 px, whichever comes first, to request dismissal. Pull back before release or cancel the gesture to settle open. Only the handle captures drags. The body remains scrollable.

The panel slides its full height with constant tint and scale. The stationary scrim fades in proportion to the visible sheet. Travel and scrim use slow-effects without overshoot. Direct manipulation follows the pointer even at Quarter speed. Closing makes the content inert and reverses the transition. Reopening interrupts dismissal. Reduced motion skips automatic travel and fade while preserving direct manipulation.

Paper is the default. Use solid above moving content. Increased contrast and reduced transparency remove both filters. Compact density reduces standard padding from 24 to 16 px and gaps from 16 to 12 px. Reserve 40 px along the handle edge in both densities.

The body scrolls below the header. Keep Close reachable and leave room around focused controls. For a guide with persistent navigation, put the topic buttons above a scrollable article in a full-height column. Give the reading area a name, keyboard focus and a visible ring. Keep the topic in host state while closed.

## Accessibility

The title names the native modal dialog. Focus starts on Close and stays inside. The handle is a button named Dismiss sheet. A tap, Enter or Space dismisses without dragging. Keep the opener mounted for focus return on native close. Engines without discrete overlay transitions delay close until the slide ends.

## Do / Don't

- Do use it for a compact set of controls.
- Don't hide a long form in it. Use SideSheet.

## Spec values used

The 41.1.19 token set has no bottom sheet file. Use large top corners. DialogTokens.kt supplies the surface-container-high and level 3 baseline.

## Design decisions

The body uses ScrollView below the title and drag handle. For a pinned toolbar, give the body a full-height column and constrain its reading region so only one area overflows.

AuthentiQ uses one raised paper layer, a 32% scrim with 4 px blur and a 40 px Close target. Engines without overlay support get opaque sheets because sharp text can show through the native layer. See packages/tokens/src/paper.ts.

## Replaces in herald-mix-lab

No current consumer. The study proposes a mobile layout for the side guide with short English excerpts. Lab 5209d94, ui/src/components/guide/guide-panel.tsx and ui/src/stores/session-store.ts. The Guide command sets guideOpen to true. The panel starts at install. Choosing one of five slugs updates local state immediately and reads guidePage(locale, slug). The article scrolls independently of the title and topics. Close or backdrop sets guideOpen to false without clearing the topic. Escape also dismisses the library sheet. In the study, enable Full article and use End in the article to reach the handover notes. A topic change returns the sample to its heading.
