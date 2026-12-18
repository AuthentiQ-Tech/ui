# Soft paper handover

**Awaiting approval · pair 23 · Fader and Knob**. Pair 22 approved. Apply feedback here or advance once on explicit approval. Pair 24 has not started.

- Local implementation `3f30bc4`. Review /ui/components/fader/ and /ui/components/knob/ with [GainStudy](../../apps/docs/src/GainStudy.tsx), [gesture tests](../../apps/docs/e2e/gain.spec.ts), [layout tests](../../apps/docs/e2e/layout.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md). Lab uses sliders. These alternatives simulate edits locally.
- Independent verdicts **Fader pass** and **Knob pass**. Rechecked Shift release, Escape and the mismatched wrapped readings. At 320 px both rows were 36 px high, ending at x=264. At 680 px both were 20 px, ending at x=532. No neighboring movement across Home and End. Touch was emulated.
- pnpm check and all 103 layout checks passed. Earlier parallel runs had timeouts and a WebKit DataTable resize failure. Final pnpm test:e2e --workers=3 --retries=1 passed all 914 without retries. No blockers or publication.

After approval only, pair 24 is Pan and ValueScrubField. Follow [procedure](soft-paper.md), [value controls](value-controls.md) and [six checks](../../packages/web/docs/review/checklist.md). Open the four approved frames and mistake gallery before editing. Request a fresh read-only review.
Compare Fader for travel aligned to the central mark and Knob for relative fine movement without a jump. Trace the Lab paths. Cross center, release Shift before the pointer and cancel. Check for stale preview, a second commit or a moving neighbor as the sign changes.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
