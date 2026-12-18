# Soft paper handover

**Awaiting approval · pair 22 · LoudnessMeter and LevelerReadout**. Pair 21 approved. Review /ui/components/loudness-meter/ and /ui/components/leveler-readout/. Apply feedback to pair 22 or advance once on explicit approval. Pair 23 has not started.

- Before pair 23, the gallery, tests and independent review process landed in `54a33b0`, `6d79ed6` and `2e6871d`. Open /ui/foundations/paper/#corrections. Independent reviewers passed the live gallery and the process after caption and replay test fixes. The helper caught the historical 15 px row shift, 32 px action jump and clipped recovery button.
- For every item follow the [six checks](../../packages/web/docs/review/checklist.md), [layout test](../../packages/web/docs/review/layout.md) and [independent brief](../../packages/web/docs/review/independent.md). Have a fresh reviewer inspect the build without the implementation conversation. Record a verdict per item and recheck fixes. Use **resume** for missing evidence.
- pnpm check and all 100 layout review checks passed. Full suite had 885 passes and one WebKit command-palette fade retry that passed, then passed three isolated runs. Verified package contents. No blockers or publication.

After approval only, pair 23 is Fader and Knob. Read [procedure](soft-paper.md) and [value controls](value-controls.md). Open the [four approved frames](visual-reference.md#approved-frames) before editing. Keep borderless paper and quarter-speed Ripple.
Compare live Slider for travel at both limits and LevelerReadout for stable signed alignment. Trace Lab preview and commit paths. Interrupt a Shift-drag with Escape before release. Check for a stale preview or second commit. Change the sign at the label wrap point and measure the neighboring control.

Commit focused changes locally. Rewrite this file in place with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
