# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 18 · SideSheet and BottomSheet**

- Pairs 1–17 are approved. Keep paper borderless and Ripple at quarter speed.
- Review /ui/components/side-sheet/ and /ui/components/bottom-sheet/. Try Full article with Compact, Long title and RTL. Press End inside the article. Close and topic buttons stay put. Change topics, dismiss, then reopen. Use Quarter speed to review both slides. Drag the handle down on BottomSheet and toward the end edge on SideSheet. Try reversal and tap dismissal.
- [Sheet](../../packages/web/src/components/sheet.tsx) slides its entire extent with steady tint and scale. The scrim tracks the visible fraction. Only the handle captures drags. Check the [study](../../apps/docs/src/SheetStudy.tsx), [browser tests](../../apps/docs/e2e/modals.spec.ts) and [scroll review](visual-reference.md#check-the-scroll-boundary).
- Lab 5209d94 ui/src/components/guide/guide-panel.tsx keeps the selected topic across dismissal and scrolls the article independently. The 360 px side sheet uses sample copy. The mobile bottom guide remains a proposal.
- Gesture commits 088f357 and 9f07a9f. Passed pnpm check (238 unit tests), 608 browser checks including 36 modal checks, and Chromium touch emulation for drag and tap. No publication.
- Apply feedback first. Only after explicit approval start pair 19, Tabs and NavigationRail. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
