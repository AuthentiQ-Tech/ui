# Value controls

Slider, Fader, Knob, Pan and ValueScrubField share `useValueControl` from `@authentiq-tech/web` and `@authentiq-tech/web/audio`.

Pass `value`, `onLive`, and `onCommit`. `onLive` runs while the pointer is down. `onCommit` runs on release and on a keyboard change. `defaultValue` returns on a double-click or Alt+click. Shift-drag scales the travel by 0.1.

Tapers are `linear`, `log` for hertz, and `fader` for dB. The fader taper puts 0 dB at 75 percent of the travel and uses −60 dB as the floor.

Compare the raw value delivered to the host with the visible and spoken readings. For example, the next step below 0 dB on a −60 to 0 dB range with 0.1 dB steps must send exactly −0.1. A key that leaves the slider at the same limit does not create another edit. Pan speaks the physical side and magnitude. Other sliders include the unit in `aria-valuetext`.

## Presets and resets

Pass the new value once. Slider, Fader, Knob and Pan move to it with a bounded slow-effects spring. EqEditor and DynamicsEditor move curves and handles together. ValueScrubField rolls directly to the new reading. The accessible value and saved state change immediately. Animation frames never call your edit handlers.

A new target redirects the current motion. Pointer tracking, keyboard adjustment, initial render and reduced motion are immediate. Keep typing, playback and live measurements tied to the latest input. For a new control, animate its position and all dependent geometry from a single sample. Verify a reversal and a direct edit during recall with a stationary neighbor.

## Rolling digits

Use `RollingNumber` from `@authentiq-tech/web` for a discrete numeric readout. Pass one formatted string with an optional sign, decimal fraction and unit. Reserve the largest reading in the host. Right-align the unit and use consistent precision.

```tsx
import { RollingNumber } from "@authentiq-tech/web";

<output className="min-w-24 text-end tabular-nums">
  <RollingNumber animate={!dragging}>{gain.toFixed(1) + " dB"}</RollingNumber>
</output>
```

A higher value rolls up even when both numbers are negative. A lower value rolls down. Only changed places move vertically. A carry adds or removes a column, leaving the decimal point and unit in place. There is one step from old to new, even for a large jump. The DOM contains the new text once. Decorative glyphs are hidden from assistive technology. Unrecognized text, units that change, forced colors and reduced motion skip the roll.

Use a plain reading for a live stream, playback time, diagnostics or editable input. Disable rolling while dragging. Set `data-value-host=""` on a group when another reading mirrors a control with `data-dragging`. See the Scrub page for slow playback, reversal and decimal carries.
