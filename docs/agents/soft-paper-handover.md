# Soft paper handover

**Awaiting approval · Pair 28 · DynamicsEditor and DecisionReadout**. Last approved pair 27, SpectrumAnalyzer and EqEditor. Stop for explicit approval before pair 29.

- Review da91644 on port 4188 at /ui/components/dynamics-editor/ and /ui/components/decision-readout/. See [study](../../apps/docs/src/DynamicsStudy.tsx), [browser tests](../../apps/docs/e2e/dynamics.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md). Captures outside git at /private/tmp/{dynamics-editor,decision-readout}{680p,320p,short}28.png.
- Author and independent review passed both after fixing offscreen results and clipped focus. At 320×300 Recall retains focus with 3 px clearance. On reversal the dot can leave the viewport while saved values remain visible. Missing shows all three rows at y 0–116. Restore speech recovers the frame. Four choices fit one row at 437 px.
- Lab 5209d94. Hard knee only. Direct threshold editing and explicit loss are proposals. Manual decision samples, no live engine, physical touch or screen reader checks.
- pnpm check, 165 layout checks and final 1,112 Chromium/WebKit tests passed. 48-strip medians 0.4/1 ms. No blockers.

After approval review **pair 29 · BusSection and MonitorControls** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve LevelMeter’s independent peak and clip indications and DecisionReadout’s stable rows on loss. At 320 px interrupt a monitor adjustment with missing bus data. Check the selected output, saved level, focus and next action on recovery.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
