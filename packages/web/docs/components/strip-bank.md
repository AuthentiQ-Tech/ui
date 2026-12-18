---
name: StripBank
import: import { StripBank } from "@authentiq-tech/web/audio"
summary: A scrolling row of channels. One canvas paints every meter.
when: A row of channels
category: audio
status: stable
m3: custom
replaces: strip-bank.tsx, strip-canvas.ts
related: ChannelStrip, LevelMeter
---

# StripBank

## When to use / when not to use

- Use StripBank for the console's channel row.
- Use ChannelStrip for a single channel.
- Group channels so a label and a rule separate sections.

## Import

`import { StripBank } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Groups scroll sideways. `size="touch"` is passed to every strip. `onFrame` reports the shared paint time.

## Accessibility

The bank is a group. Each channel name is a button. ArrowLeft and ArrowRight move focus to the next name. Each meter slot keeps `role="meter"` and the canvas updates its value without rendering React.

## Data and real-time

Levels are signals or numbers. One `requestAnimationFrame` loop reads them and paints one canvas. The loop does not call setState. `onFrame` is for a benchmark page, not for the meters.

## Do / Don't

- Do keep channel ids stable so the paint loop is not recreated.
- Don't mount a LevelMeter inside each strip of a full bank.

## Spec values used

Custom. Groups are separated by an outline-variant rule. The canvas covers the bank and draws only inside each meter slot.

## Design decisions

ScrollView moves the strips and their shared meter canvas together. The horizontal thumb sits below the controls. Channel-name navigation stays on the buttons.

One canvas, clipped to each slot with a translate, reuses `paintLevelMeter`. Arrow keys move between names because the fader already uses arrows for its value.

## Replaces in herald-mix-lab

`strip-bank.tsx` and `strip-canvas.ts`.
