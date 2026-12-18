# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 19 · Tabs and NavigationRail**

- Pairs 1–18 are approved through SideSheet and BottomSheet. Keep paper borderless and Ripple at quarter speed.
- Review /ui/components/tabs/ and /ui/components/navigation-rail/. Try Compact, Right to left, Long label and Disable second at 320 px. Reverse selection mid-transition and compare Reduced motion.
- [Tabs](../../packages/web/src/components/tabs.tsx) scrolls the selected tab into the strip. Press End and reopen the guide. Lab 5209d94 ui/src/components/guide/guide-panel.tsx keeps the slug. The study uses sample articles.
- [NavigationRail](../../packages/web/src/components/navigation-rail.tsx) bounds feedback to the icon pill. Tab past disabled items and press Enter. Check filled and fallback icons. The [study](../../apps/docs/src/NavigationStudy.tsx) previews docs routes until Open page. Long labels truncate.
- Local commits 29dd897 and a631bdc. Full browser suite passed 632 checks. After visual fixes pnpm check passed 241 unit tests and all 24 [navigation](../../apps/docs/e2e/navigation.spec.ts) and route checks passed in Chromium and WebKit. No blockers or publication.
- Apply feedback first. Only after explicit approval start pair 20, TopAppBar and SceneBar. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
