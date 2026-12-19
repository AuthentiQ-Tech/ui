# Soft paper handover

**Awaiting approval · Pair 32 · RoutingMatrix and integrated console**. Last approved pair 31, Timeline and Markers. Stop for explicit approval. After approval mark the sweep complete. All 64 shipped components have studies, including ScrollView. No further pair is queued.

- Review [RoutingMatrix](http://127.0.0.1:4194/ui/components/routing-matrix/) and [integrated console](http://127.0.0.1:4194/ui/showcase/?mode=dark) on index-C5fIOty4.js. Local captures in /private/tmp/{grid,console}-{wide,small}32.png and frames32.png.
- dedbc84 adds single assignments alongside independent sends. 910e9cc integrates playback, recall and both stereo buses. See [Lab 5209d94](herald-mix-lab-mapping.md), [study](../../apps/docs/src/RoutingStudy.tsx) and [tests](../../apps/docs/e2e/routing.spec.ts). b760ee2 adds [first-contact checks](../../packages/web/docs/review/layout.md#test-first-contact) for all product and library UI.
- Author and independent reviews passed. First tap on Stream L to 3 previously moved 80 px and failed. Now it stays at (212,150) at 320×300 and (858,150) at 1024×300. Held input through loss preserves 1/2. Rejected recall retains Message. Scene wrap 440→441 px. Standalone duplicate groups at 184–344 px moved the next action 0 px.
- pnpm check, 202 layout checks and all 1,242 Chromium and WebKit tests passed. Strip medians 0.4 and 1 ms.
- Simulated devices, fixed meter readings, manual scene replies and local clock. Physical touch, screen readers and engine traffic untested.

Commit changes locally. Replace and commit this file separately, keeping this instruction. Stop for review. No publication or push.
