# Soft paper handover

**Awaiting approval · Pair 28 · DynamicsEditor and DecisionReadout**. Last approved pair 27, SpectrumAnalyzer and EqEditor. Stop for explicit approval before pair 29.

- Review 9dd1159, 2024522, 8f3e0c9 and afbd531 after da91644. Port 4188 at /ui/components/dynamics-editor/, /ui/components/decision-readout/ and /ui/foundations/paper/#corrections. See the [study](../../apps/docs/src/DynamicsStudy.tsx), [tests](../../apps/docs/e2e/dynamics.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md). Captures at /private/tmp/{dynamics-editor,decision-readout}-{review,live,phone,loss}28.png.
- Both passed author and independent Chromium review. At 320×300 Live, Loss and the full result fit together. Compact Switch now clears the label by 3 px. At 479→480 px the inline readout changes from three rows to one. The next action moved 0 px on loss and recovery at either width. On short screens Recall keeps the saved values visible while the heading can scroll away.
- Matched 57,696 compressor outputs to Lab 5209d94. Emulated touch previewed −10.3 dB, cancelled to −18 and committed on release. The live demo simulates steady state and 20 Hz decisions. Physical touch, screen readers and live engine untested.
- pnpm check and 169 layout checks passed. Full browser run passed 1,119 of 1,120. WebKit command palette entry timed out twice in parallel and passed both isolated reruns. All pair checks passed first try. 48-strip medians 0.5 and 1 ms.

After approval review **pair 29 · BusSection and MonitorControls** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve LevelMeter’s independent peak and clip indications and DecisionReadout’s stable rows on loss. At 320 px interrupt a monitor adjustment with missing bus data. Check the selected output, saved level and next action on recovery. Combine compact spacing and focus. Measure the painted gap to the first letter or icon stroke.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
