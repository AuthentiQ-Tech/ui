# Conventions

Read this when you are adding a component, a subpath export, a doc, or a changeset.

## Rules

### File layout

- General components: `packages/web/src/components/<name>.tsx` and `<name>.test.tsx`.
- Audio components: `packages/web/src/audio/<name>.tsx`. Put math and canvas painters in a sibling file.
- Docs: `packages/web/docs/components/<name>.md`.
- Examples: `packages/web/examples/<name>/<example>.tsx`.
- Export general components from `packages/web/src/index.ts`.
- Export audio components from `packages/web/src/audio/index.ts`, which is the `@authentiq-tech/web/audio` entry.

### Component shape

Copy the structure of [packages/web/src/components/button.tsx](../../packages/web/src/components/button.tsx).

- TypeScript strict. No `any`. Discriminated unions for exclusive modes.
- `cva` for variants. Merge `className` with `cn`.
- React 19 ref-as-prop. Spread the remaining props. Do not use `forwardRef`.
- `state-layer`, `focus-ring`, and `Ripple` on pressable surfaces.
- `data-disabled` when disabled. `data-selected` when selected. `data-dragging` while a pointer drag is active.
- `data-density="compact"` on an ancestor is the compact size. Do not invent a second density prop unless the component also has `size="touch"`.
- Style with token utilities only. An arbitrary class is allowed only for layout that has no token, and it must be rare.

### Docs frontmatter

```
name
import
summary   ≤ 160 characters, no "|"
when      ≤ 48 characters, no "|"
category
status    stable | beta | planned
m3        URL or token file, or custom
replaces  herald-mix-lab paths, or none
related   other component names
```

Headings and order are in [../plan.md](../plan.md) under Decisions and in the component template there. The Props section is generated. Do not hand-edit it.

### Changesets

- One changeset per batch. Minor for a new component or a new package entry.
- Linked packages version together. See [.changeset/config.json](../../.changeset/config.json).
- `apps/docs` is private and ignored by changesets.

### Subpaths

`@authentiq-tech/web` exports `.`, `./audio`, `./server`, and `./styles.css`. Client entries start with `"use client"`.

## Commands

- `pnpm changeset` from the repo root.
- `pnpm --filter @authentiq-tech/web test`
- `pnpm check`

## Files

- [packages/web/src/components/button.tsx](../../packages/web/src/components/button.tsx)
- [packages/web/src/lib/cn.ts](../../packages/web/src/lib/cn.ts)
- [packages/web/scripts/build-agents-block.ts](../../packages/web/scripts/build-agents-block.ts)
- [../decisions/0001-audio-components-in-the-library.md](../decisions/0001-audio-components-in-the-library.md)
