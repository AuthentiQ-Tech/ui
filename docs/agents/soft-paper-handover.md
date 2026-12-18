# Soft paper handover

**Awaiting approval · Pair 24 · Pan and ValueScrubField**. Last approved pair 23, Fader and Knob. Stop for explicit approval before pair 25.

- Review commits beee228, e731df1, 026674a, 21a0b00 and 4df5161. See [BalanceStudy](../../apps/docs/src/BalanceStudy.tsx), [Lab mappings](herald-mix-lab-mapping.md), [gesture checks](../../apps/docs/e2e/balance.spec.ts) and [before and after](../../packages/web/docs/review/gallery.md).
- Review /ui/components/pan/ and /ui/components/value-scrub-field/ with ChannelStrip and ParameterRow. Captures outside git in /private/tmp/new24{pan,value-scrub-field}.png and matching tight.png and states.png files.
- At 320 px, center → +0.01 → center → −0.01 held both Pan rails 8 px from the handle center. Long labels wrap near 426 px. Saved and Commits stayed on one line with 0 px movement from 9 to 10. Author and independent review passed. Checked reversal past limits, exact values, reset, cancellation, interrupted recall and reduced motion. Compared Lab source and emulated touch. Live Lab, physical touch and screen readers untested.
- pnpm check and 143 layout checks passed. Full browser run passed 1,003 first try and WebKit Switch on retry. After the last computed-digit fix, all 201 web unit tests, web typecheck and lint, docs build and 60 focused Chromium/WebKit tests passed including Switch.

After approval, review **pair 25 · ParameterRow and TransportToggles** with the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved frames and gallery. Trace Lab and request fresh read-only review.
Keep ValueScrubField’s signed reading and IconButton’s centered glyph within fixed targets. At 320 px cross −10.0 to −9.9 beside a long name, then toggle mute with Solo focused. Check internal gaps during transitions and measure the neighboring action on both sides of the wrap.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
