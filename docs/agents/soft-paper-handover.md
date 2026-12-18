# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 19 · Tabs and NavigationRail**

- Pairs 1–18 are approved. Keep paper borderless and Ripple at quarter speed.
- Review /ui/components/tabs/ and /ui/components/navigation-rail/. Try Quarter speed, reverse a selection, resize to 320 px and change density during travel. Try Short rail with Search header. See [live resize review](visual-reference.md#resize-a-live-selection) and [browser tests](../../apps/docs/e2e/navigation.spec.ts).
- [Tabs](../../packages/web/src/components/tabs.tsx) uses one 3 px underline. Lab 5209d94 ui/src/components/guide/guide-panel.tsx retains the topic on reopen. The docs simulate local articles. [NavigationRail](../../packages/web/src/components/navigation-rail.tsx) keeps 64 px targets and crossfades optional filled icons. The docs preview destinations until Open page.
- Review commits e08c23b, e9bbc9e and 704e401. Full browser run passed 639 first time plus one WebKit BottomSheet retry. After correcting reflow, pnpm check passed 242 unit tests and all 52 navigation and modal checks passed without retries. Packed product discovery passed. No publication.
- Apply feedback first. Only after explicit approval start pair 20, TopAppBar and SceneBar. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
