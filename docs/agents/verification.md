# Verification

Read this when you are about to call a batch done, or when a check failed and you need the exact command.

## Rules

A batch is done only when all of these are true:

- `pnpm check` exits 0. That builds every package, type-checks, runs unit tests, builds `apps/docs` once it exists, and runs `pnpm docs:lint` once it exists.
- `pnpm test:e2e` exits 0. Playwright visits the foundations, the button pages, icons, illustrations, showcase, and inventory in Chromium and WebKit, fails on console errors, and writes light, dark, and high-contrast screenshots. Component behavior beyond those pages is covered by the unit tests.
- The inventory page and `docs/plan.md` status column match what shipped.
- `docs/agents/*` and any new ADR are current.
- The commit has no AI attribution and no `Co-Authored-By` trailer.
- The branch is pushed to `main`.

Do not publish to npm by hand. The release workflow publishes packages that already have a trusted publisher.

The 48-strip benchmark must report a median frame under 33 ms in Chromium and WebKit before the audio strip batch is called done.

## Commands

- `pnpm check`
- `pnpm docs:lint`
- `pnpm test:e2e`
- `pnpm --filter @authentiq-tech/web test`

## Files

- [.github/workflows/ci.yml](../../.github/workflows/ci.yml)
- [evals.md](evals.md)
- [gotchas.md](gotchas.md)
