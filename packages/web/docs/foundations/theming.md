# Theming

## Setup
```css
/* app/globals.css */
@import "tailwindcss";
@import "@authentiq-tech/web/styles.css";
/* Include when using the shared artwork package. */
@import "@authentiq-tech/icons/icons.css" layer(base);
```

Keep the icon stylesheet in the base layer so host sizing utilities can override the default 1em glyph box. Import it once. When a component drives motion, disable the asset’s own loop with `animate={false}`.

```tsx
import { themeAttributes } from "@authentiq-tech/web";
<html lang="en" {...themeAttributes({ theme: "herald-mix", mode: "dark" })}>
```
Options: `theme` (product seed from `@authentiq-tech/tokens`), `mode` (`light`/`dark`), `contrast` (`standard`/`medium`/`high`), `motion` (`expressive`/`standard`). Attributes can also go on any subtree root.

Dark mode in classes: use `dark:` only for rare exceptions. Color roles already switch with the mode, so `bg-surface text-on-surface` is correct in both. `dark:bg-...` usually means a wrong role was picked.

## Runtime seeds (tenant branding)
Server only:
```tsx
import { ThemeStyle } from "@authentiq-tech/web/server";
<ThemeStyle selector=':root[data-tenant="ngoma"]' seed={tenant.brandColor} />
<html data-tenant="ngoma" {...themeAttributes({ theme: "default", mode })}>
```
Generates all roles for light/dark and every contrast level from one color. Validate the seed (it must be `#rrggbb`).

## Adding a product theme
Edit `packages/tokens/src/themes.ts` in AuthentiQ-Tech/ui, add a changeset, release.

## Density

`data-density="compact"` tightens a console. Set it through `themeAttributes({ density: "compact" })`. Tablet controls use `size="touch"` (44px). Density does not change touch targets.

Recolor an icon by setting tone1 to a color role, for example `<MicIcon tone1="primary" />`.
