# Verification

Read this when you are about to call a batch done, or when a check failed and you need the exact command.

## Rules

For any UI change use the [required checklist](../../packages/web/docs/review/checklist.md). Run `pnpm review:layout` after building, or run the full browser suite which includes it. Add cases in [layout.spec.ts](../../apps/docs/e2e/layout.spec.ts) or a focused spec included in the CI command. Check a failure before accepting the fix. Record the independent verdict per changed item. A CI pass verifies only the encoded checks.

A batch is done only when all of these are true:

- `pnpm check` exits 0. That builds every package, type-checks, runs unit tests, checks the static Pages artifact and runs `pnpm docs:lint`.
- `pnpm test:e2e` exits 0. Playwright visits the foundations, every registered study, icons, illustrations, showcase and inventory in Chromium and WebKit. It checks for console errors and captures light, dark and high-contrast screenshots. Inspect the images and run the live interactions. Capture alone cannot judge visual quality.
- For visual changes, complete the [shared visual review](../../packages/web/docs/creation.md#visual-review-for-every-change) and show the inspected result, including standalone additions.
- The inventory page and `docs/plan.md` status column match what shipped.
- `docs/agents/*` and any new ADR are current.
- The commit has no AI attribution and no `Co-Authored-By` trailer.
- For local reviews, commit focused changes and stop for approval. Push or publish only with explicit authorization.

Use the [release workflow](../../.github/workflows/release.yml) for packages with a trusted publisher. For a new package, arrange its initial publication with an authorized maintainer and configure npm trust for that workflow. Never store credentials in the repo. Before releasing, inspect the pnpm tarballs and verify the installed CLI, managed instructions, compiled examples, styles, artwork and public entry points in a clean consumer. Check the release job summary. Staging is pending publication. In npm account settings, match package names, versions and checksums under Staged Packages. Approve only the requested versions. Follow [npm’s staged publishing guide](https://docs.npmjs.com/staged-publishing/) for partial approvals. Verify registry tarballs before tagging the release commit with each package name and version, for example `@authentiq-tech/web@0.2.0`. Open a deep link on Pages after deployment.

The 48-strip benchmark must report a median frame under 33 ms in Chromium and WebKit before the audio strip batch is called done.

## Cross-platform text

The docs preload Roboto Flex from the app dependency. Before measuring line breaks, wait for `document.fonts.ready` and confirm the intended face actually loaded. Test the consuming product with its own fonts too. Linux and macOS system fallbacks can wrap a value, caption or neighboring action at different widths. Reproduce failures with the exact failing font and widths. Keep the layout assertions.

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
