# Creating missing UI from a product

Read this before extending a screen, a control or artwork. This guide ships with @authentiq-tech/web. In a product, use the docs root in AGENTS.md and the skills beside that directory. In AuthentiQ-Tech/ui the same files live under `packages/web`.

## Establish the need

1. Trace one real task. Record the product revision and source path, what the operator sees, the accessible name, the event, the payload, what changes immediately and what commits. Include a failure or cancellation and what must survive it. Separate observed behavior from proposals. Omit private details in public docs.
2. Search by action and synonyms with `pnpm exec authentiq-ui search <query>`. Inspect `pnpm exec authentiq-ui show <Name>`, adjacent examples and the icon manifest. Compare the installed version with source exports. Check the actual drawing and behavior. A missing alias, old dependency or layout composed from existing controls may need no new asset.
3. If something is missing, work in the shared UI checkout. Read its AGENTS.md and the relevant creation skill. Keep application data, orchestration and layout in the product. If source is inaccessible, record the contract and the blocked step. Never leave a product fork, substitute glyph or copied CSS behind.

## Compare before drawing

Run the library docs and open `/ui/foundations/paper/#visual-reference`, `/ui/icons/` or `/ui/illustrations/` as appropriate. Choose two neighbors. Name a detail to keep from each and one difference the task requires. Compare at the same size, density, theme and backdrop. Mobbin can inform interaction and layout. Use the [paper recipe](foundations/paper.md) for the rendered surface.

| Need | Where to work | What to inspect |
| --- | --- | --- |
| Control or missing behavior | `m3-create-component`, packages/web, packages/tokens | Compare Button shape and focus with Checkbox target ownership. Separate preview from commit as Select does. Extend an existing control if it still represents the same task. |
| Glyph or morph | `m3-create-icon`, packages/icons/svg/icons | Compare a sibling and the closest confusing action. Check the silhouette without text at 16, 20, 24 px and in the host. Match stroke, optical center, openings and terminals. |
| Scene or illustration | `m3-create-icon`, packages/icons/svg/illustrations | Compare the focal object and the cue that distinguishes its state. Check at 160 px and the narrowest real slot, including 96 px in compact EmptyState. Merge tones and check the defining detail survives. |

For a component with new art, follow both paths. Use the shared export in the live study. Check the control's accessible name with decorative art hidden. Keep the title and recovery action readable throughout entry. A passive panel needs no invented press state.

## Check the actual result

- Start with the real task. Match the data contract in a runnable example and test the failure path. For example, a browser filename cannot fill a desktop calibration path. Preserve manual input, prove which file wins and wait for Measure. Label simulated work and keep the demo local.
- Inspect at rest on a plain surface and in context. Use one borderless paper parent over meaningful overlap. Keep live meters opaque. Use role pairs, soft elevation only for overlap and quarter-speed Ripple on pressable controls.
- Inspect start, halfway, end and a quick reversal. State which part moves and which stays fixed. Keep input and live values immediate. Check keyboard focus, disabled and retry paths, pointer boundaries, long text, mixed writing directions, 320 px, desktop, both densities, light, dark, high contrast and reduced motion where relevant. Compare the same shots again after fixes.
- For new library work follow the source guides, update public docs, examples or meanings, tests, exports and changeset. Run `pnpm check` and `pnpm test:e2e`. Open the built route directly and verify search. Review the consuming screen with `m3-screen-review` using a compatible package or reversible local preview. Run the product checks. Remove temporary links before committing. After an authorized package upgrade refresh with `pnpm exec authentiq-ui init`.
- Report the source evidence, two comparisons, smallest rendered example, a tested failure or interruption, links or screenshots, checks and any unverified behavior. Distinguish local preview from released integration. Keep pushes, publication and the next sweep pair subject to explicit approval.
