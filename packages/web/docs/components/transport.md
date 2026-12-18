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
- Use RecordControls to arm a recording.
- Use TransportToggles for mute, solo, bypass, and link.

## Import

`import { Transport } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

A button renders only when its callback is set. Play is pressed while playing and reads Pause. Loop is pressed while looping.

## Accessibility

The row is a group. Each button is named Skip start, Seek back, Play or Pause, Stop, Seek forward, or Loop. Play and Loop expose `aria-pressed`.

## Do / Don't

- Do swap Play and Pause so the name matches the next action.
- Don't use these buttons for mute. That is TransportToggles.

## Spec values used

Custom. Buttons are 40, fully round. Pressed is primary-container. Icons are 24.

## Design decisions

Play and pause are one button. The icon morphs because PlayIcon and PauseIcon both animate as morph. Loop uses the loop icon.

## Replaces in herald-mix-lab

The transport row in the top bar.
