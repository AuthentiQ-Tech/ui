# Soft paper handover

**Awaiting approval · pair 22 · LoudnessMeter and LevelerReadout**. Pair 21 approved. Stop for explicit approval. Apply feedback here or advance exactly once after approval.

- Local review commits `9324cce`, `0f78f82`, `aa3dd06`. Open /ui/components/loudness-meter/ and /ui/components/leveler-readout/. See [study](../../apps/docs/src/ReadingStudy.tsx), [pixel checks](../../apps/docs/e2e/meters.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md).
- Against LevelMeter and GainReductionMeter, checked Zero → Above → Missing → Mix clears the whole LUFS rail without a clip. At 350 px with Long label the adjacent gain rows stay fixed through zero and loss. Inspected 320 px compact dark high contrast and RTL. Lab 5209d94 simulated locally.
- pnpm check and all 746 browser tests passed. 48-strip median paint reported 0.2 ms Chromium and 0 ms WebKit. Verified the packaged guides and four frames with npm pack --dry-run. No blockers or publication.

After approval only, pair 23 is Fader and Knob. Read [procedure](soft-paper.md), [creation](../../packages/web/docs/creation.md) and [value controls](value-controls.md). Open the [four approved frames](visual-reference.md#approved-frames) before editing. Keep borderless paper and quarter-speed Ripple.
Compare live Slider for thumb travel at both limits and LevelerReadout for signed alignment around zero. Trace the Lab preview and commit paths. Interrupt a Shift-drag with Escape before pointer release. Check for a stale preview or a second commit.

Commit focused changes locally. Rewrite this file in place with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Use **resume** if rendered review is incomplete. Otherwise stop for explicit approval before advancing.
