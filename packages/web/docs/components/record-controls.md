---
name: RecordControls
import: import { RecordControls } from "@authentiq-tech/web/audio"
summary: Start and stop a recording. The circle becomes a stop square while recording.
when: Start a recording
category: audio
status: stable
m3: custom
replaces: record bar
related: Transport, Markers
---

# RecordControls

## When to use / when not to use

- Use RecordControls to start and stop a recording.
- Use Transport to play back what was recorded.
- Use Markers to mark a moment inside the take.

## Import

`import { RecordControls } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Ready while stopped. Recording while rolling. The button shows the action available next.

## Accessibility

The group is named by `label`. The button is Record while stopped and Stop recording while rolling. The adjacent status announces the current state. The changing command name conveys the next action without a pressed state.

## Do / Don't

- Do keep the record action on this button.
- Don't reuse the transport stop button for recording.

## Spec values used

Custom grouping of IconButton (IconButtonTokens.kt). Each 40 px target centers a 24 px glyph. Gaps are 12 px or 8 px compact. A 3 px keyboard ring with 2 px offset leaves at least 3 px clear.

## Design decisions

Hover and focus show a state layer. Press triggers Ripple and a corner change. IconButton uses default-spatial for radius. Switch ink and fill together to preserve contrast through a reversal. Space or Enter requests one change. The mounted glyph follows confirmed props through reversals. Reduced motion snaps to the result without ripple. No drag state.

Reserve the Recording width even at rest. Use pending during a request to suppress repeat presses while keeping focus. Starting and Stopping leave the confirmed take intact. Keep failures beside the action and clear pending on rejection. Without a handler or when disabled, the button is unavailable. Recording remains visible during connection loss.

## Replaces in herald-mix-lab

The command in components/record/record-bar.tsx. The host owns arming, start options, engine replies and errors. Only a connected live source with armed channels can start. A confirmed recording can stop while connected regardless of arming. If stopping fails, retain Recording and offer Stop recording again. Invalidate pending replies on disconnect. Reconcile with the engine snapshot on reconnect before accepting another request.
