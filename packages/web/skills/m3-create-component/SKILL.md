---
name: m3-create-component
description: Use when a screen needs a UI component that @authentiq-tech/web does not export yet (check the component index in AGENTS.md). Builds it in the AuthentiQ-Tech/ui library to the M3 Expressive spec, then verifies it in context. Never hand-roll the component inside the product repo.
---

# Create a missing M3 component

Use the [mandatory checklist](../../docs/review/checklist.md) from [creation.md](../../docs/creation.md) for every request. Run the layout test and get an independent verdict. Mark missing review as pending. Open the approved images before editing. Compare geometry and behavior with two live relatives. Recheck the unmodified export in the smallest real group after fixes. Show screenshots or report the visual review as incomplete. Use the installed docs root in AGENTS.md if opening this skill through a symlink.

The product repo only consumes `@authentiq-tech/web`. New components are built in the library so every product gets the same one.

## 0. Confirm it is really missing
- Check the component index in AGENTS.md and `node_modules/@authentiq-tech/web/dist/docs/components/`.
- Audio controls (faders, meters, timelines) are library components too. They ship from `@authentiq-tech/web/audio`. Do not build them in the product.
- If the component is missing, continue. The product only composes library components with its own data and layout.

## 1. Get the library
The library is `AuthentiQ-Tech/ui`. Work in a local clone next to the product (e.g. `../authentiq-ui`). If it is not there, clone it. Read its `AGENTS.md` before writing code.

## 2. Get the spec before writing code
Follow `docs/agents/spec-sources.md` in the library. Check AndroidX Compose Material 3 tokens first, then Material Web, the Expressive Figma kit for anatomy, and M3 usage guidance. Record source files and values. Read `packages/web/docs/foundations/paper.md` and `docs/agents/soft-paper.md` for surface, motion, review and audio parity requirements.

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

For asynchronous UI, trace which event changes each state. When the product waits for confirmation, test the interval between requesting and receiving it. Follow “Review motion in the host” in the shared creation guide.

## 5. Verify it
1. `packages/web/src/components/<name>.tsx` + `<name>.test.tsx` (render, roles, keyboard, disabled, states).
2. `packages/web/docs/components/<name>.md` using the full template in `docs/agents/conventions.md`, including `when`, `category`, `status`, `replaces` and `related`.
3. For audio use `packages/web/src/audio/` and its index. Otherwise export from `packages/web/src/index.ts`.
4. Use the study and comparison checklist in `docs/agents/visual-reference.md`. Update the live docs route, examples and browser tests. Run `pnpm changeset` (minor), `pnpm check` and `pnpm test:e2e`. During redesign, show the pair for approval before proceeding. Open a PR only when authorized.

## 6. Use it in the product
After an authorized upgrade to the compatible version, run `pnpm exec authentiq-ui init` to refresh the AGENTS.md index. While waiting for a release, link the local library (`pnpm link ../authentiq-ui/packages/web`) and unlink before committing.

Never commit a temporary copy of the component into the product.
