# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md).

**Awaiting approval after motion feedback · pair 16 · Progress and LoadingIndicator**

- Pair 15, Banner and Snackbar, is approved. Keep paper borderless and Ripple at quarter speed.
- Review [WaitStudy](../../apps/docs/src/WaitStudy.tsx) at `/ui/components/progress/` and `/ui/components/loading-indicator/`. Feedback applied. Crests travel inside the measured span. Numbers update immediately while the fill and gap ease from the current position. Freeze waves at zero and completion. Only the arc rotates inside LoadingIndicator.
- Lab 5209d94 under `ui/src` uses `components/timeline/timeline-panel.tsx` and `components/evaluate/evaluate-panel.tsx`. The studies simulate independent fractions and ABX replies locally. Lab still uses text. Its installed catalog is missing. Workspace CLI discovery passed.
- Motion changes `49def2a` and `46edefa`. pnpm check passed (232 tests). All 12 [pair browser tests](../../apps/docs/e2e/waits.spec.ts) passed. pnpm test:e2e --retries=2 exited 0 with 531 passed and one flaky WebKit Switch test (toggles.spec.ts:15). No pair blockers or publication.
- Apply feedback to pair 16 first. Only after explicit approval start pair 17, [Dialog](../../packages/web/src/components/dialog.tsx) and [CommandPalette](../../packages/web/src/components/command-palette.tsx).
- Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after editing. Check focus return and interrupted dismissal.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
