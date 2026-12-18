# Soft paper handover

Read this when continuing the sweep. Start with [AGENTS.md](../../AGENTS.md), [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md).

**Awaiting approval · pair 15 · Banner and Snackbar**

- Pairs 1–14 through EmptyState and FileDrop are approved. Keep paper borderless and Ripple at quarter speed.
- Review `/ui/components/banner/` and `/ui/components/snackbar/` in [MessageStudy](../../apps/docs/src/MessageStudy.tsx). Keep severity color local to the mark. Preserve Snackbar hover across replacements and pause in hidden tabs.
- Lab `5209d94` under `ui/src/` uses `stores/engine-store.ts` and `components/mix-console.tsx`. A sixth alert evicts the oldest. Dismiss by ID. Snackbar examples are local proposals. See [browser tests](../../apps/docs/e2e/messages.spec.ts).
- Review commits `1338f57`, `2d40ed7`, `48142e6`, `6180026`. Passed pnpm check (230 unit tests), pnpm test:e2e (504 browser tests), docs lint and packed product init. No blockers or publication.
- Apply feedback to pair 15 first. Only after explicit approval start pair 16, [Progress](../../packages/web/src/components/progress.tsx) and [LoadingIndicator](../../packages/web/src/components/loading-indicator.tsx).
- Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after edits. Verify the default exports, including interrupted completion, hidden views and reduced motion where relevant.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
