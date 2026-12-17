# Gotchas

Read this when a build, test, or browser just cost you more than a few minutes. Add a new entry at the top when that happens. Keep the symptom, the cause, and the fix.

## Rules

- Write the fix as a command or a file path.
- Do not delete an old entry. A later agent will hit it again.

## Commands

None. This file is a log.

## Files

- [packages/tokens/package.json](../../packages/tokens/package.json) bundles `@material/material-color-utilities` because version 0.4.0 ships extensionless ESM imports.
- [packages/web/src/lib/cn.ts](../../packages/web/src/lib/cn.ts) teaches `tailwind-merge` our token class groups. A new color role or type role must be added there or `cn` will drop it.
- Radix `Slot` needs `Slottable` around extra children such as `Ripple`. See [packages/web/src/components/button.tsx](../../packages/web/src/components/button.tsx).

## Log

### 2026-12-17 — transition property lists and inherited radius

`transition-[border-radius,color]` and `rounded-[inherit]` are layout mechanics with no token. [packages/eslint-plugin/src/classes.ts](../../packages/eslint-plugin/src/classes.ts) allows those two shapes and still rejects every other arbitrary utility.

### 2026-12-17 — material-color-utilities extensionless imports

`@material/material-color-utilities@0.4.0` imports files without extensions. Node and tsup do not resolve them. The tokens package bundles the library in [packages/tokens/tsup.config.ts](../../packages/tokens/tsup.config.ts). Do not mark it external.
