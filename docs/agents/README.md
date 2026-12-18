# Agent docs

Read this when you are about to add or change a component, token, icon, or doc in this repo. For a sweep, start with the [handover](soft-paper-handover.md) and follow the linked review steps. For a single lookup, read the matching guide. Do not load the whole directory.

Follow the [shared visual review](../../packages/web/docs/creation.md#visual-review-for-every-change) even for one-off changes. View the approved images before editing and critique the result in its real host after implementation.

## Rules

- `AGENTS.md` stays short. Detail lives here.
- Every file in `docs/agents/`, `docs/decisions/`, and `docs/plan.md` opens with “Read this when…”.
- Link to a file path or a command. Do not describe a path in prose when a link works.
- Update the matching file in the same batch that changes the behavior. A batch is not done if these docs are stale.

## Commands

- `pnpm check` builds, type-checks, tests, and lints docs.
- `pnpm docs:lint` checks templates, links, props, and the agents-block size. It is part of `pnpm check` once batch 1D lands.
- `pnpm test:e2e` runs Playwright. It is not part of `pnpm check`.

## Files

| File | Read this when |
| --- | --- |
| [soft-paper-handover.md](soft-paper-handover.md) | You are starting or closing a soft paper session. |
| [visual-reference.md](visual-reference.md) | You need approved visual examples, a critique checklist and the review page standard. |
| [soft-paper.md](soft-paper.md) | You are designing a component or reviewing a redesign pair. |
| [spec-sources.md](spec-sources.md) | You need an M3 size, shape, or color and must not guess. |
| [conventions.md](conventions.md) | You are adding a component, export, doc, or changeset. |
| [realtime.md](realtime.md) | The component paints at 15 Hz or faster. |
| [value-controls.md](value-controls.md) | The component changes a number by drag or keyboard. |
| [accessibility.md](accessibility.md) | You are choosing a role, keyboard map, or name. |
| [verification.md](verification.md) | You are about to call a batch done. |
| [gotchas.md](gotchas.md) | A tool, bundler, or browser just cost you more than a few minutes. |
| [herald-mix-lab-mapping.md](herald-mix-lab-mapping.md) | You are wiring a Herald Mix screen to library props. |
| [icons.md](icons.md) | You are drawing or changing an icon. |
| [illustrations.md](illustrations.md) | You are drawing or changing an illustration. |
| [evals.md](evals.md) | You are checking that an agent can answer a task in two lookups. |
| [../plan.md](../plan.md) | You need the inventory, the batch order, or a recorded decision. |
| [../decisions/](../decisions/) | You need the reason a choice was locked. |

## Templates

Copy the headings. Do not rename them.

### Agent topic

```
# Title

Read this when…

## Rules

## Commands

## Files
```

### Decision record

```
# NNNN Title

Read this when…

## Context

## Decision

## Consequences
```

Never rewrite an old ADR. Add a new one that links to the one it replaces.

### Plan

```
# Plan

Read this when…

## Inventory

## Dependencies

## Batches

## Decisions

## Blockers

## Report
```

`docs/plan.md` keeps those sections. Inventory tables may add columns. Status moves from `planned` to `stable` in the batch that ships the row.
