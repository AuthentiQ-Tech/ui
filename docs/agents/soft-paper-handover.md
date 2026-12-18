# Soft paper handover

**Awaiting approval · Pair 25 · ParameterRow and TransportToggles**. Last approved pair 24, Pan and ValueScrubField. Stop for explicit approval before pair 26.

- Review 808d4fe, 7618565 and 8750d50 with [StripControlStudy](../../apps/docs/src/StripControlStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md), [layout checks](../../apps/docs/e2e/layout.spec.ts) and the [gallery](../../packages/web/docs/review/gallery.md).
- Open /ui/components/parameter-row/ and /ui/components/transport-toggles/. Local captures outside git in /private/tmp/{parameter-row,transport-toggles}{large,small,grid,black}25.png.
- Author and independent Chromium review passed. At 320, 411, 412 and 420 px the long label stays on two lines and Recall holds at 214 px. Cross 9999.9 ↔ 10000.0 Hz at 274 and 275 px row widths. At 320 px fallback and linked results now move the next action 0 px (previously 40 and 84 px). Check the whole result and recovery in each composition.
- pnpm check and 147 layout checks passed. Full browser run had 1,026 first-pass, WebKit CommandPalette retry passed, DataTable measured before the rail mounted. After checking rail readiness, five repeats and all 23 focused WebKit checks passed. Lab source and local simulation only. Live audio, physical touch and screen readers untested.

After approval, review **pair 26 · ChannelStrip and StripBank** with the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved frames and gallery, trace Lab and request fresh read-only review.
Preserve TransportToggles’ fixed Solo target and LevelMeter’s aligned peak cap. At 320 px arrow across a group boundary to a long channel name, toggle Mute and resize while levels change. Check focus, each lane and the next action on both sides of the first wrap.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
