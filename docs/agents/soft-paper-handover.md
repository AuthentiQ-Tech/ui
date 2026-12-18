# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 17 · Dialog and CommandPalette**

- Pairs 1–16 through Progress and LoadingIndicator are approved. Keep paper borderless and Ripple at quarter speed.
- Review [ModalStudy](../../apps/docs/src/ModalStudy.tsx) at `/ui/components/dialog/` and `/ui/components/command-palette/`. Preserve native focus return during interrupted dismissal, fresh command previews and the 16 px viewport inset. See [browser tests](../../apps/docs/e2e/modals.spec.ts) and [useModal](../../packages/web/src/lib/use-modal.ts).
- Lab 5209d94 under `ui/src/components/` uses `shell/settings-panel.tsx`, `shell/command-palette.tsx` and `mix-console.tsx`. The studies simulate one setting and report command IDs locally. Lab uses a side panel for Settings.
- Local commits `f94e0c5` and `2e90ea8`. Passed pnpm check (235 unit tests) and packed product init, check and discovery. After an unrelated WebKit calibration timeout, pnpm test:e2e passed all 566 tests with three workers and no retries used. No blockers or publication.
- Apply feedback to pair 17 first. Only after explicit approval start pair 18, [SideSheet](../../packages/web/src/components/side-sheet.tsx) and [BottomSheet](../../packages/web/src/components/bottom-sheet.tsx). Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
