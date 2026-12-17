# 0004 Density and touch size

Read this when a console looks too tall, or a tablet target looks too small.

## Context

Consoles are dense. Tablets need 44 px targets. One size scale cannot serve both.

## Decision

`data-density="compact"` on a subtree steps controls down one size. `themeAttributes` emits it only when density is compact. Tailwind learns a `compact` variant from the token CSS build. Tablet meters and faders use `size="touch"`. Density does not replace touch size.

## Consequences

Components that have a height opt into `compact:` utilities. Touch size is a prop on the audio controls that need it, not a global attribute.
