# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 20 · TopAppBar and SceneBar**

- Pairs 1–19 are approved. Keep paper borderless and Ripple at quarter speed.
- Review /ui/components/top-app-bar/ and /ui/components/scene-bar/. Try Quarter speed, reverse Replay scroll or Replay selection, then try long labels in compact RTL at 320 px. See [BarStudy](../../apps/docs/src/BarStudy.tsx) and [browser coverage](../../apps/docs/e2e/bars.spec.ts).
- [TopAppBar](../../packages/web/src/components/top-app-bar.tsx) keeps Play and Pause stable near the wrap threshold. [SceneBar](../../packages/web/src/components/scene-bar.tsx) centers labels and keeps keyboard focus visible while a delayed recall changes selection. Try requesting Music, tabbing away and confirming. Reject and Store preserve selection. Local simulation checked against Lab 5209d94 and the [mapping](herald-mix-lab-mapping.md).
- Review 9f1093d, 3cce5c1, 0ddf7f0 and 668e94f. pnpm check passed 244 tests. Full browser suite passed 667 first try and WebKit FileDrop calibration on retry. Final bars, navigation and intake rerun passed all 38. No publication.
- Apply feedback first. Only after explicit approval start pair 21, LevelMeter and GainReductionMeter. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
