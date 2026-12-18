---
name: Timeline
import: import { Timeline } from "@authentiq-tech/web/audio"
summary: Lanes of clips with a playhead. Each clip is a button.
when: Show the lanes
category: audio
status: stable
m3: custom
replaces: timeline panel
related: Markers, Transport
---

# Timeline

## When to use / when not to use

- Use Timeline to show clips on lanes and jump to one.
- Use Markers for named cues.
- Use Transport to move the playhead.

## Import

`import { Timeline } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Set selectedId to the last accepted jump. Each button reserves a check and exposes aria-current immediately. The fill and ink use default effects. Hover, focus and press use the shared fast state layer and press ripple. Reduced motion keeps the final colors. Disabled or missing onSelect locks activation and removes the jump from Tab order while preserving existing focus. A lock replaces the check while unavailable. The current cue keeps its tint and uses a filled lock. Keep the last file selection during live input. The host supplies empty and error messages.

## Accessibility

Use Tab, then Enter or Space. Group clips by lane and provide a readable position beside the timeline. Time runs left to right even in RTL. The track is decorative.

## Do / Don't

- Do keep clip start and end between 0 and 1.
- Don't draw the clips on a canvas. They have to take focus.

## Spec values used

Custom audio control. No AndroidX component token file. Uses surface-container, secondary-container, large corners, label-large and a 3 px inset focus ring. Rows start at 56 px or 48 compact. The 8 px track uses primary for the interval and a 4 px on-surface playhead.

## Design decisions

Each clip gets its own proportional track and full row so tiny and overlapping clips remain reachable. Positions are fractions clamped to 0…1. A number updates directly. A Signal coalesces to the latest reading per animation frame without easing or React state. The host controls the clock and converts cue IDs to frames. Drag loops and zoom belong to the editor.

## Replaces in herald-mix-lab

Named jumps within the timeline panel.
