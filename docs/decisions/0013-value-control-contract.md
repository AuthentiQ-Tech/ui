# 0013 Value control contract

Read this when a slider commits on every pointer move, or resets with no keyboard path.

## Context

Herald Mix previews audio while a control moves and writes one undo step on release. Assistive tech needs a slider role and a unit in the value text.

## Decision

Value controls take `value`, `onLive`, and `onCommit`. `defaultValue` resets on double-click and Alt+click. Shift-drag scales by 0.1. Arrows, PageUp, PageDown, Home, and End follow the slider keyboard pattern. Tapers are `linear`, `log`, and `fader`. The fader taper puts 0 dB at 75 percent of the travel and uses −60 dB as the floor. The hook lives in `packages/web/src/lib/value-control.ts` and is re-exported from `/audio`.

## Consequences

EQ handles are focusable DOM nodes over the canvas. Tests cover live, commit, keyboard, and reset. See [../agents/value-controls.md](../agents/value-controls.md).
