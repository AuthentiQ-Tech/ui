# Verification

Read this when you are about to call a batch done, or when a check failed and you need the exact command.

## Rules

For any UI change use the [required checklist](../../packages/web/docs/review/checklist.md). Run `pnpm review:layout` after building, or run the full browser suite which includes it. Add cases in [layout.spec.ts](../../apps/docs/e2e/layout.spec.ts) or a focused spec included in the CI command. Check a failure before accepting the fix. Record the independent verdict per changed item. A CI pass verifies only the encoded checks.

A batch is done only when all of these are true:

- `pnpm check` exits 0. That builds every package, type-checks, runs unit tests, builds `apps/docs` once it exists, and runs `pnpm docs:lint` once it exists.
- `pnpm test:e2e` exits 0. Playwright visits the foundations, every registered study, icons, illustrations, showcase and inventory in Chromium and WebKit. It checks for console errors and captures light, dark and high-contrast screenshots. Inspect the images and run the live interactions. Capture alone cannot judge visual quality.
- For visual changes, complete the [shared visual review](../../packages/web/docs/creation.md#visual-review-for-every-change) and show the inspected result, including standalone items outside the sweep.
- The inventory page and `docs/plan.md` status column match what shipped.
- `docs/agents/*` and any new ADR are current.
- The commit has no AI attribution and no `Co-Authored-By` trailer.
- For local reviews, commit focused changes and stop for approval. Push or publish only with explicit authorization.

Do not publish to npm by hand. The release workflow publishes packages that already have a trusted publisher.

The 48-strip benchmark must report a median frame under 33 ms in Chromium and WebKit before the audio strip batch is called done.

## Product discovery

The [product fixture](../../packages/ui/test/product.test.ts) runs in `pnpm check`. It verifies the installed guide, skill links and catalog search from a nested app. For new assets, also verify the exact export and intended meaning in the real product or a compatible preview. A catalog hit alone cannot show that a shape reads correctly in the host.

## Commands

- `pnpm check`
- `pnpm docs:lint`
- `pnpm test:e2e`
- `pnpm --filter @authentiq-tech/web test`

## Files

- [.github/workflows/ci.yml](../../.github/workflows/ci.yml)
- [evals.md](evals.md)
- [gotchas.md](gotchas.md)
