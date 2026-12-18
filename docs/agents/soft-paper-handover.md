# Soft paper handover

Read this when starting or closing a sweep session. Follow [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md) and the [visual reference](visual-reference.md).

**Awaiting approval · pair 13 · List including ListItem and DataTable**

- Borderless paper and pairs 1–12 through Slider and Stepper are approved. Keep Ripple at quarter speed.
- Before editing and before review, compare two approved controls at `/ui/foundations/paper/#visual-reference`. Inspect geometry, focus and reversals. Follow [CollectionStudy](../../apps/docs/src/CollectionStudy.tsx) for states, motion and local examples.
- Review `/ui/components/list/` and `/ui/components/data-table/`. Preserve the current check slot, accessible sort direction and stable selection by ID. Lab revision `5209d94` informed local marker seeking and channel trim simulations.
- Local commits `d8fc22c` and `aef0a44`. Passed `pnpm check` (222 unit tests) and `pnpm test:e2e` (432 browser tests). After the phone spacing adjustment, docs build, lint and 28 targeted browser checks passed. No known blockers.
- Apply feedback to pair 13 first. Only after explicit approval start pair 14, [EmptyState](../../packages/web/src/components/empty-state.tsx) and [FileDrop](../../packages/web/src/components/file-drop.tsx).

Commit work locally in focused commits. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
