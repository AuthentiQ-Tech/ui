# Real-time

Meters subscribe to a `Signal` and draw on one `requestAnimationFrame`. Pass a plain value in tests and stories. Do not call `setState` per frame. The contract is exported from `@authentiq-tech/web/audio`.

Keep the measured value separate from the painted range. In LoudnessMeter a reading of +1.2 LUFS fills the rail and retains 1.2 LUFS in text. Only a channel peak can latch a clip. Sending no packet preserves the latest value. Send a nonfinite reading to explicitly mark a source unavailable. Leave unrelated channels untouched.

When composing a readout, vary the sign, digit count and missing label at the width where the channel name wraps. Follow the row below through each change. Tabular figures align digits, but the slot must also fit the sign and the unit. Keep the sign and unit together in mixed writing directions.

For a publication-driven plot, coalesce updates into one pending paint. Read the latest snapshot there, including an empty snapshot on loss. Cancel pending work and unsubscribe on replacement or unmount. Test a stopped feed across a resize and theme change. A plot at rest should sleep unless it polls a source, displays a timed hold or has unfinished motion. See [SpectrumAnalyzer](../../dist/docs/components/spectrum-analyzer.md).

Test a live source separately from preset motion. DynamicsEditor rolls a recalled ratio while its measured diamond follows the newest channel frame directly. DecisionReadout accepts one frame for speech, depth and ride. Use a signal at production cadence, suppress automatic live announcements for the stream and publish null on loss. Verify that switching to a static snapshot stops every previous subscription before the next paint.
