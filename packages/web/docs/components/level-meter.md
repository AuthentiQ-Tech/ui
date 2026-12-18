---
name: LevelMeter
import: import { LevelMeter } from "@authentiq-tech/web/audio"
summary: A peak and RMS meter that paints on one animation frame.
when: Show a live level
category: audio
status: stable
m3: custom
replaces: level-meter.tsx, strip-canvas.ts
related: GainReductionMeter, LevelerReadout
---

# LevelMeter

## When to use / when not to use

- Use LevelMeter for a channel's peak and RMS level.
- Use GainReductionMeter when the number is reduction, not level.
- Use LoudnessMeter for LUFS on a bus.

## Import

`import { LevelMeter } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Vertical grows up. Horizontal grows right. The default vertical size is 32 × 192 and touch is 44 × 256. Compact density leaves the marks fixed. The optional scale needs at least 48 px along the track and 28 px across it. Vertical stereo needs 36 px across for both lanes and the scale. A reduction rail needs another 6 px across in vertical mode. Use touch size for a labelled stereo pair. Short tracks show endpoints only.

- Use RMS for fill only, peak for peak fill, or both for RMS with a peak line. Set hold to false to remove peak memory. Each lane uses its own level as peak unless you supply `peak` or `peakRight`. The right lane requires `levelRight`.
- A peak at or above zero latches a full-width red cap on that lane. Click the meter or change resetKey to clear the pair without clearing the hold. The next clipping sample latches again. Changing orientation, mode or reduction cannot replay a stationary peak.
- The meter has no hover, press, focus, selection, drag, disabled or error styling. Put controls outside it. All readings change on the next paint with no spring, including reduced motion.

## Accessibility

Name the meter with `label`. It reports the louder valid fill in dBFS to a tenth, says “No signal” when all fills are unavailable and includes any latched clip. The canvas is decorative. Provide a sibling Reset button that increments resetKey for Enter and Space. Use separate meters to expose each channel by name.

## Data and real-time

`level`, `levelRight`, `peak`, `peakRight` and `reduction` accept a number or a `Signal`. Subscriptions capture peaks before coalescing paints. Below-floor levels read −60 dBFS. A nonfinite input clears its mark immediately. A missing peak clears the hold but preserves the clip latch. An absent update leaves the latest sample in place. No React state changes per frame.

## Do / Don't

- Do share one signal across the strip and the meter.
- Don't drive the meter with React state on every audio frame.

## Spec values used

There is no meter token file. The scale is −60 dB to 0 dB. Success is below −12, warning to −3, and error above that. Gain reduction uses tertiary. Clip uses error.

## Design decisions

Colors come from the canvas theme, so dark mode and high contrast repaint without a new component. After a drop, the previous high stays for 1500 ms, then clears without easing. A new high replaces it immediately. The peak line crosses the outer edge of the cap until the hold expires. Supplying reduction reserves one rounded rail for the whole pair, below the levels or to their right. It stays in place at zero. A 6 dB reduction fills the last quarter of the 24 dB rail.

## Replaces in herald-mix-lab

At Lab 5209d94, map RMS and peak from `ui/src/components/channels/level-meter.tsx` separately. For `ui/src/components/strips/strip-canvas.ts`, feed raw peaks from `ui/src/lib/meter-buffer.ts` into peak mode. The host owns grouped reset and channel selection.
