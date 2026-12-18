# Soft paper handover

**Awaiting approval · pair 21 · LevelMeter and GainReductionMeter**. Pairs 1–20 approved. Stop for explicit approval. Apply feedback here or advance exactly once after approval.

- Feedback applied locally in `5ca3030`. Open /ui/components/level-meter/ and /ui/components/gain-reduction-meter/. See [study](../../apps/docs/src/MeterStudy.tsx), [pixel checks](../../apps/docs/e2e/meters.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md).
- Replay clip on 03. Inspect the full-width red cap during and after the 1.5 s hold. Stereo shares one rounded reduction rail below or beside the pair. Confirmed at desktop and 320 px dark with vertical touch stereo, scale and reduction. Lab 5209d94 simulated locally.
- pnpm check and all 16 focused browser checks passed. 48-strip median paint 0.3 ms Chromium and 0 ms WebKit as reported. No blockers or publication.

After approval only, pair 22 is LoudnessMeter and LevelerReadout. Read [procedure](soft-paper.md), [creation](../../packages/web/docs/creation.md) and [real-time](realtime.md). Open the [four approved frames](visual-reference.md#approved-frames) before editing. Keep borderless paper and quarter-speed Ripple.
Compare live LevelMeter for stable scale alignment and GainReductionMeter for sign versus painted magnitude. Trace the current Lab bus and leveler consumers. Try a missing bus frame while leveler gain crosses zero. Check for false 0 LUFS, duplicated history or an inverted sign. Inspect actual pixels and verify the 48-strip budget in both engines.

Commit focused changes locally. Rewrite this file in place with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Use **resume** if rendered review is incomplete. Otherwise stop for explicit approval before advancing.
