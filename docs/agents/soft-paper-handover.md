# Soft paper handover

**Pair 23 approved · Fader and Knob**. Pair 24 redesign has not started. Wait for the user's next pair request.

- The [value motion rule](value-controls.md#programmatic-value-changes) applies to all UI work. Shared motion in `a838a11`, studies in `bb270e7`. Compare Slow recall on /ui/components/fader/ and /ui/components/knob/. Product sliders still use the [Lab mappings](herald-mix-lab-mapping.md).
- Independent pass on seven controls. Pan's direction labels now clear keyboard focus by 7 px in both standalone and ChannelStrip at 320 px. Direct input stays immediate. Preserve that spacing and the existing recall tests.
- [Rolling digits](value-controls.md#rolling-digits) in `1ec51d9` passed independent review in eight hosts. Preserve Scrub's quarter-speed, decimal and reduced-motion examples when redesigning it. Check outgoing digits at 100 → 0 and 10.0 → 9.9. Never roll live signals or pointer tracking.
- pnpm check, 124 layout checks and 98 focused Chromium and WebKit tests passed. Earlier full-suite WebKit DataTable resize issue remains separate. The Motion example’s horizontal scroll rail adds 24 px asynchronously at 320 px.

Pair 24 is Pan and ValueScrubField. Follow [procedure](soft-paper.md), [value controls](value-controls.md) and [six checks](../../packages/web/docs/review/checklist.md). Open the four approved frames and mistake gallery before editing. Request a fresh read-only review.
Trace Lab paths. Cross center, release Shift before the pointer and cancel. Reverse a preset mid-motion and take over by keyboard. Check for stale preview, extra commits and moving neighbors through sign changes.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
