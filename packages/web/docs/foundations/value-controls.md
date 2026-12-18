# Value controls

Sliders, and the later faders and knobs, share `useValueControl` from `@authentiq-tech/web` and `@authentiq-tech/web/audio`.

Pass `value`, `onLive`, and `onCommit`. `onLive` runs while the pointer is down. `onCommit` runs on release and on a keyboard change. `defaultValue` returns on a double-click or Alt+click. Shift-drag scales the travel by 0.1.

Tapers are `linear`, `log` for hertz, and `fader` for dB. The fader taper puts 0 dB at 75 percent of the travel and uses −60 dB as the floor.

The slider role includes `aria-valuetext` with the unit.

## Presets and resets

Pass the new value once. Slider, Fader, Knob and Pan move to it with a bounded slow-effects spring. EqEditor and DynamicsEditor move curves and handles together. ValueScrubField softens the new reading without displaying intermediate numbers. The accessible value and saved state change immediately. Animation frames never call your edit handlers.

A new target redirects the current motion. Pointer tracking, keyboard adjustment, initial render and reduced motion are immediate. Keep typing, playback and live measurements tied to the latest input. For a new control, animate its position and all dependent geometry from a single sample. Verify a reversal and a direct edit during recall with a stationary neighbor.
