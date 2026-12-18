# Soft paper handover

**Awaiting approval · pair 21 · LevelMeter and GainReductionMeter**. Pairs 1–20 approved. Stop for explicit approval. Apply feedback here or advance exactly once after approval.

- Reviewed locally in `64a608a`, `b14855c` and `c752793`. Open /ui/components/level-meter/ and /ui/components/gain-reduction-meter/. See [study](../../apps/docs/src/MeterStudy.tsx), [pixel checks](../../apps/docs/e2e/meters.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md).
- Compared Slider and Progress, inspected light and narrow dark high contrast. At 320 px the lanes now hold position between Missing, Silence and Loud. Check Clip then Mix with vertical touch stereo, scale and reduction. The cap, hold and reduction remain distinct. Reset at Clip, then rotate. Only a fresh peak can latch. Explicit missing data reads “No signal”. Lab 5209d94 simulated locally.
- pnpm check passed. Full browser run passed 714 tests. After adding combined pixel and export search coverage, all 14 focused meter and benchmark tests passed in Chromium and WebKit. 48-strip median under 1 ms in both. No blockers or publication.

After approval only, pair 22 is LoudnessMeter and LevelerReadout. Read [procedure](soft-paper.md), [creation](../../packages/web/docs/creation.md) and [real-time](realtime.md). Open the [four approved frames](visual-reference.md#approved-frames) before editing. Keep borderless paper and quarter-speed Ripple.
Compare live LevelMeter for stable scale alignment and GainReductionMeter for sign versus painted magnitude. Trace the current Lab bus and leveler consumers. Try a missing bus frame while leveler gain crosses zero. Check for false 0 LUFS, duplicated history or an inverted sign. Inspect actual pixels and verify the 48-strip budget in both engines.

Commit focused changes locally. Rewrite this file in place with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Use **resume** if rendered review is incomplete. Otherwise stop for explicit approval before advancing.
