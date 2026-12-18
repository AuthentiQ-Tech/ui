# Soft paper handover

**Awaiting approval · pair 23 · Fader and Knob**. Pair 22 approved. Apply feedback here or advance once on explicit approval. Pair 24 has not started.

- Local component commit `07a30dc` and studies `91f9a26`. Review /ui/components/fader/ and /ui/components/knob/ with [GainStudy](../../apps/docs/src/GainStudy.tsx), [gesture tests](../../apps/docs/e2e/gain.spec.ts), [layout tests](../../apps/docs/e2e/layout.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md). Lab uses sliders. These alternatives simulate edits locally.
- Independent verdicts **Fader pass** and **Knob pass**. Corrected the 20 px offset from hidden decimal text. At 320 px all three Travel targets align through Home and End. Knob’s Saved row moved 0 px at 344 and 345 px. Emulated touch cancellation restored the preview and release saved once.
- pnpm check and 110 layout checks passed. The expanded wrap check passed in Chromium and WebKit. All gain tests passed. Full suite 921/922. Existing WebKit DataTable resize issue reproduced twice in five isolated runs. The Motion example’s horizontal ScrollView rail adds 24 px asynchronously at 320 px. Left outside pair 23.

After approval only, pair 24 is Pan and ValueScrubField. Follow [procedure](soft-paper.md), [value controls](value-controls.md) and [six checks](../../packages/web/docs/review/checklist.md). Open the four approved frames and mistake gallery before editing. Request a fresh read-only review.
Compare Fader for travel aligned to the central mark and Knob for relative fine movement without a jump. Trace the Lab paths. Cross center, release Shift before the pointer and cancel. Check for stale preview, a second commit or a moving neighbor as the sign changes.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
