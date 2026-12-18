# Working in authentiq-ui

This repo is the design system. Product repos consume it. They never fork components. Anything a product uses is added here, including audio, icons, and illustrations.

## Visual review for all UI work

Use the [six required checks](packages/web/docs/review/checklist.md) for every screen, component, icon, illustration or motion, including one-off product requests. Open the approved images and mistake gallery. Add a state and neighbor check for the real host. Run `pnpm review:layout` after building. For independent review, delegate the [read-only brief](packages/web/docs/review/independent.md) to a fresh agent with no inherited conversation when available. Otherwise request a separate reviewer and mark the review pending. Show the verdict and rendered evidence. Outside a sweep, skip pair sequencing, handover edits and sweep approval.

## Layout

- `packages/tokens` — source of truth. `src/*.ts` defines values. `scripts/build-css.ts` emits CSS variables and the Tailwind v4 theme.
- `packages/web` — React components, `src/audio` (`@authentiq-tech/web/audio`), docs, examples, skills.
- `packages/icons` — `@authentiq-tech/icons` and `@authentiq-tech/icons/illustrations`. Added in a later batch.
- `packages/eslint-plugin` — rules for product repos.
- `packages/ui` — `authentiq-ui` CLI.
- `apps/docs` — inventory site. Private. Not published.
- `docs/agents` — how to build components. `docs/decisions` — locked choices. `docs/plan.md` — inventory and batch status.

## Soft paper sweep

Start with the [handover](docs/agents/soft-paper-handover.md) and [one-pair procedure](docs/agents/soft-paper.md). Apply the visual review above to each item. Show both screenshots and both live links. If rendered or independent review is incomplete, leave the pair at **resume**. Commit locally, rewrite and commit the handover separately, then stop.

## Adding a component

1. Read [docs/agents/spec-sources.md](docs/agents/spec-sources.md) and record the token file in the doc.
2. Wire behavior with Radix. Use shadcn only as a wiring reference. Never copy its styling.
3. Style only with tokens: color roles, type roles, shapes, elevation, motion, `state-layer`, `focus-ring`. Missing values go in `packages/tokens` first.
4. Cover enabled, hover, focus-visible, pressed, dragged, disabled, and selected. Light, dark, and high contrast work with no extra code.
5. Add `packages/web/docs/components/<name>.md` on the template in [docs/agents/conventions.md](docs/agents/conventions.md), plus `packages/web/examples/<name>/`.
6. Add tests: render, role, disabled, keyboard. Value controls also test live and commit.
7. Export from `src/index.ts` or `src/audio/index.ts`. Changeset. `pnpm check`.

Live components follow [docs/agents/realtime.md](docs/agents/realtime.md). Value controls follow [docs/agents/value-controls.md](docs/agents/value-controls.md). Icons follow [docs/agents/icons.md](docs/agents/icons.md).

## Rules

- TypeScript strict. No `any`. Discriminated unions for exclusive modes. `cva` for variants.
- React 19 ref-as-prop. Spread remaining props. Merge `className` with `cn`.
- `data-disabled`, `data-selected`, `data-dragging`. Compact density is `data-density="compact"`.
- Respect `prefers-reduced-motion`.
- Public repo: no client names, internal URLs, or secrets. Product names such as Herald Mix are fine.
- Commits: no AI attribution and no `Co-Authored-By` trailer.

## Read before you work

- [docs/plan.md](docs/plan.md) — inventory, batch order, status.
- [docs/agents/README.md](docs/agents/README.md) — which guide to open.
- [docs/agents/conventions.md](docs/agents/conventions.md) — file layout, docs template, changesets.
- [docs/agents/spec-sources.md](docs/agents/spec-sources.md) — where M3 numbers come from.
- [docs/agents/verification.md](docs/agents/verification.md) — how to call a batch done.
- [docs/agents/gotchas.md](docs/agents/gotchas.md) — bugs that already cost time.
