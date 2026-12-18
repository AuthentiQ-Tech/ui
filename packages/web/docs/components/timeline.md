---
name: Timeline
import: import { Timeline } from "@authentiq-tech/web/audio"
summary: Jump to clips, seek by frame and set a loop on a file ruler.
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

Each clip gets its own proportional track and full row so tiny and overlapping clips remain reachable. Positions are fractions clamped to 0…1. A positive interval narrower than the 8 px track height gets an 8 px dot centered on the interval and kept inside the track. Empty or reversed intervals have no fill. The exact frame never changes. Discrete numeric jumps ease between positions unless reduced motion is enabled. A Signal coalesces to the latest reading per animation frame without easing or React state. The host controls the clock and converts cue IDs to frames. Use a Signal for running playback. A live lock cancels a press even if the file becomes available again before release.

Pass an optional `file` with a stable id, positive length in frames, sampleRate in Hz and onSeek. Supply loop as a pair of frames and onLoopChange to enable editing. Use an empty clips array for a ruler alone. File callbacks receive rounded frames. The playhead and clip bounds remain fractions of the full file. Zoom affects the ruler only. The center time reports the playhead even outside the visible interval. Change the file id to discard its view and draft.

Click to seek. Horizontal travel over 4 px previews a loop in either direction. Release commits sorted bounds once. An empty drag, Escape, pointer cancellation, focus loss or a lock leaves the confirmed range intact. Arrows seek one second. Home and End reach the bounds. Hold Shift with these keys for a loop from the current frame. Delete clears the loop. With focus, use + or − to zoom and Page Up or Page Down to pan. Wheel zoom follows the pointer and Shift-wheel pans. The minimum span is one second or the whole file if shorter.

## Replaces in herald-mix-lab

The ruler follows timeline-panel.tsx seek, zoom, pan and drag behavior. The product owns analysis data, waveforms and transport commands.
