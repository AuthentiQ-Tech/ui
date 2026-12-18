# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md).

**Awaiting approval · pair 15 · Banner and Snackbar**

- Pair 14, EmptyState and FileDrop, is approved. Keep paper borderless and Ripple at quarter speed.
- Review `/ui/components/banner/` and `/ui/components/snackbar/` in [MessageStudy](../../apps/docs/src/MessageStudy.tsx). Keep error actions readable during press. Start the queue clock on display and restart after hover and focus both leave.
- Lab `5209d94` under `ui/src/` uses `stores/engine-store.ts` and `components/mix-console.tsx`. Dismiss one failure by ID. Snackbar save and export are local proposals. See [browser tests](../../apps/docs/e2e/messages.spec.ts).
- Local commits `c76f298` and `a94323a`. Passed pnpm check (228 unit tests), pnpm test:e2e (498 browser tests) and 24 focused browser checks after contrast and callback refinements. No blockers or publication.
- Apply feedback to pair 15 first. Only after explicit approval start pair 16, [Progress](../../packages/web/src/components/progress.tsx) and [LoadingIndicator](../../packages/web/src/components/loading-indicator.tsx). Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after edits.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
