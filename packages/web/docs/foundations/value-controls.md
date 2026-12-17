# Value controls

Sliders, and the later faders and knobs, share `useValueControl` from `@authentiq-tech/web` and `@authentiq-tech/web/audio`.

Pass `value`, `onLive`, and `onCommit`. `onLive` runs while the pointer is down. `onCommit` runs on release and on a keyboard change. `defaultValue` returns on a double-click or Alt+click. Shift-drag scales the travel by 0.1.

Tapers are `linear`, `log` for hertz, and `fader` for dB. The fader taper puts 0 dB at 75 percent of the travel and uses −60 dB as the floor.

The slider role includes `aria-valuetext` with the unit.
