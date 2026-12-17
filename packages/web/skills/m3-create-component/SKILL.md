---
name: m3-create-component
description: Use when a screen needs a UI component that @authentiq-tech/web does not export yet (check the component index in AGENTS.md). Builds it in the AuthentiQ-Tech/ui library to the M3 Expressive spec, releases it, then uses it in the product. Never hand-roll the component inside the product repo.
---

# Create a missing M3 component

The product repo only consumes `@authentiq-tech/web`. New components are built in the library so every product gets the same one.

## 0. Confirm it is really missing
- Check the component index in AGENTS.md and `node_modules/@authentiq-tech/web/docs/components/`.
- If the need is product-specific (e.g. an audio fader, a sermon timeline), it is a **domain component**: build it in the product under `components/<domain>/`, composed from library components and tokens only. Stop here.
- If it is a general UI component (chip, text field, dialog, menu, tabs, navigation rail, snackbar, ...), continue.

## 1. Get the library
The library is `AuthentiQ-Tech/ui`. Work in a local clone next to the product (e.g. `../authentiq-ui`). If it is not there, clone it. Read its `AGENTS.md` before writing code.

## 2. Get the spec before writing code
In this order, use whatever is available:
1. Material Web tokens: `npm view @material/web` → the component's tokens under `tokens/versions/` (heights, paddings, shapes, colors per state).
2. Figma MCP on the M3 Design Kit frame for the component.
3. m3.material.io specs page for the component.
Write down the values you use; they go in the doc.

## 3. Behavior from Radix
Find the Radix primitive (shadcn MCP: view the shadcn component source for wiring only). Use Radix for focus management, keyboard, ARIA. Discard all shadcn class names.
Components Radix lacks (FAB, navigation rail, top app bar, segmented button → ToggleGroup, chips → Toggle/ToggleGroup) are built on plain elements or the closest primitive.

## 4. Style with tokens only
- Colors: role utilities (`bg-secondary-container text-on-secondary-container`).
- Type: role utilities (`text-label-large`).
- Shape: `rounded-*` M3 names; add pressed/selected shape morphs where the spec has them.
- Interaction: `state-layer`, `<Ripple />` for pressable surfaces, `focus-ring`.
- Motion: `motion-*` utilities.
- Disabled: `data-disabled:` with on-surface 12% / 38%.
If a value is missing from the tokens, add it to `packages/tokens` first.

## 5. Ship it
1. `packages/web/src/components/<name>.tsx` + `<name>.test.tsx` (render, roles, keyboard, disabled, states).
2. `packages/web/docs/components/<name>.md` with frontmatter `name`, `import`, `summary`, `m3`, plus usage and "Spec values used".
3. Export from `packages/web/src/index.ts`.
4. `pnpm changeset` (minor), `pnpm check`, open a PR. Merging publishes.

## 6. Use it in the product
`pnpm up @authentiq-tech/web`, then `pnpm exec authentiq-ui init` to refresh the AGENTS.md index. While waiting for a release, link the local library (`pnpm link ../authentiq-ui/packages/web`) and unlink before committing.

Never commit a temporary copy of the component into the product.
