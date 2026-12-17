# 0009 High contrast icon tones

Read this when tone-2 disappears, or stays too faint, in high contrast.

## Context

Tone-2 defaults to `currentColor` at about 40 percent through `color-mix`. High contrast needs a stronger secondary, and WebKit must honor the mix.

## Decision

`[data-contrast="high"]` sets `--aq-icon-tone-2` to the resolved tone-1, including when a `tone2` prop was passed. Illustration surface and outline roles stay, because the theme already changes them. The default mix is `color-mix(in srgb, currentColor 40%, transparent)`. Playwright on WebKit checks it. If WebKit fails, record the fallback in [../agents/gotchas.md](../agents/gotchas.md) and implement that fallback. Do not leave a broken mix in place.

## Consequences

Tone CSS ships from `@authentiq-tech/icons/icons.css`. Products that do not use the web package still get the collapse rule.
