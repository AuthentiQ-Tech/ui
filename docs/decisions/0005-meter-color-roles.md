# 0005 Meter color roles

Read this when you are about to add a hex color for a meter zone.

## Context

Meters need green, amber, and red zones, plus distinct marks for gain reduction, stage gain, and leveler position. The token set already has harmonized `success`, `warning`, and `error`, plus `primary`, `secondary`, and `tertiary`.

## Decision

Zones use `success`, `warning`, and `error`. Gain reduction uses `tertiary`. Stage gain uses `primary`. Leveler uses `secondary`. Clip latch uses `error`. No new color roles unless a later batch shows two of these are indistinguishable on both shipped themes.

## Consequences

Canvas renderers read those roles as CSS variables. High contrast comes from the theme, not from a second palette.
