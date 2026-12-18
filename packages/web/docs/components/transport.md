---
name: Transport
import: import { Transport } from "@authentiq-tech/web/audio"
summary: Play, pause, stop, loop, and seek. Play and pause swap with a morph.
when: Play and seek
category: audio
status: stable
m3: custom
replaces: transport row
related: RecordControls, TransportToggles
---

# Transport

## When to use / when not to use

- Use Transport to play, pause, stop, loop, and seek.
- Use RecordControls to start a recording.
- Use TransportToggles for mute, solo, bypass, and link.

## Import

`import { Transport } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

A button renders only when its callback is set. While playing, the primary action reads Pause. Loop is pressed while looping.

## Accessibility

The row is a group. Tab order follows the visual order. Play or Pause, Stop and Loop form the first group. Skip start, Seek back and Seek forward form the second. Only Loop exposes `aria-pressed`. Play and Pause name the next command.

## Do / Don't

- Do swap Play and Pause so the name matches the next action.
- Don't use these buttons for mute. That is TransportToggles.

## Spec values used

Custom grouping of IconButton (IconButtonTokens.kt). Each 40 px target centers a 24 px glyph. Gaps are 12 px or 8 px compact. A 3 px keyboard ring with 2 px offset leaves at least 3 px clear.

## Design decisions

Hover and focus show a state layer. Press triggers Ripple and a corner change. IconButton uses default-spatial for radius. Switch ink and fill together to preserve contrast through a reversal. Space or Enter requests one change. The mounted glyph follows confirmed props through reversals. Reduced motion snaps to the result without ripple. No drag state.

Play uses a filled command with PlayPauseMorph. Loop uses a tonal toggle. The two groups wrap as units, then their buttons wrap on very narrow hosts. Put Play first so removing file commands preserves its position. Reserve the wrapped row height when switching input in a centered panel. Use disabled for an offline group and omit unavailable commands. Keep the previous playing and looping props when a command fails.

## Replaces in herald-mix-lab

The playback action in components/shell/top-bar.tsx. Loop covers the whole file and is absent on live input. The host owns seeking and stop behavior.
