# Soft paper handover

**Awaiting approval · Pair 25 · ParameterRow and TransportToggles**. Last approved pair 24, Pan and ValueScrubField. Stop for explicit approval before pair 26.

- Review 2b5fc36, [StripControlStudy](../../apps/docs/src/StripControlStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md) and [layout checks](../../apps/docs/e2e/layout.spec.ts).
- [ParameterRow](http://127.0.0.1:4178/ui/components/parameter-row/) and [TransportToggles](http://127.0.0.1:4178/ui/components/transport-toggles/). Captures outside git in /private/tmp/{parameter-row,transport-toggles}25.png with tight25, focus25, dark25 and states25 variants.
- Author and independent Chromium review passed both. At 320 and 411–413 px, −10.0 → −9.9 → −10.0 dB kept Recall still. Mute preserved Solo focus and position. At compact 320 px the reading gap held at 8 px and button gap at 6 px. Bypass wrapped below at 143 px and beside Solo at 144 px. No blockers. Lab source and local simulation only. Live audio, physical touch and screen readers untested.
- pnpm check and 145 layout checks passed. Browser suite passed 1,016 first try and eight WebKit retries. All eight and five pair checks passed again in WebKit. Median 48-strip paint was 0.4 ms Chromium and 1 ms WebKit.

After approval, review **pair 26 · ChannelStrip and StripBank** with the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved frames and gallery, trace Lab and request fresh read-only review.
Preserve TransportToggles’ fixed Solo target and LevelMeter’s aligned peak cap. At 320 px arrow across a group boundary to a long channel name, toggle Mute and resize while levels change. Check that focus stays visible and each painted lane follows its own strip.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
