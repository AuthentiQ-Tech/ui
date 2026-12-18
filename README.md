# AuthentiQ UI

> **Internal tooling. Not a community project.**
> This is an opinionated set of internal tools built by and for AuthentiQ Tech-House.
> It is public only for convenience of distribution.
>
> - We do **not** accept issues, feature requests, pull requests, or support questions.
> - Pull requests from outside the organization are closed automatically.
> - APIs change whenever our products need them to. Breaking changes are not announced beyond the changelog.
>
> You are welcome to read or fork it under the MIT license. Use at your own risk.

A Material 3 Expressive design system for web (and later React Native), built on
[Material Color Utilities](https://github.com/material-foundation/material-color-utilities)
for color and Radix for accessible behavior.

## Packages

| Package | Purpose |
|---|---|
| `@authentiq-tech/tokens` | M3 color roles (2025 spec), type scale, shape, elevation, motion springs, state layers. CSS variables, a Tailwind v4 theme, and typed values. |
| `@authentiq-tech/web` | React components, styles, component docs, and agent skills. |
| `@authentiq-tech/eslint-plugin` | Rules that keep product code on the design system. |
| `@authentiq-tech/ui` | CLI: `init` wires a project's AGENTS.md, CLAUDE.md, skills, and lint; `check` fails CI when they are stale. |

## Using it in a product (internal)

```bash
pnpm add @authentiq-tech/web
pnpm add -D @authentiq-tech/eslint-plugin @authentiq-tech/ui
pnpm exec authentiq-ui init
# frontend in a subfolder (e.g. ui/)? run from the repo root:
# ui/node_modules/.bin/authentiq-ui init --package ui
```

```css
/* app/globals.css */
@import "tailwindcss";
@import "@authentiq-tech/web/styles.css";
```

```tsx
// app/layout.tsx
import { themeAttributes } from "@authentiq-tech/web";

<html lang="en" {...themeAttributes({ theme: "herald-mix", mode: "dark" })}>
```

Add `pnpm exec authentiq-ui check` to CI.

## Developing

```bash
pnpm install
pnpm check      # build + typecheck + test
pnpm changeset  # describe a release; merging to main publishes
```

Agents working in this repo: read [AGENTS.md](./AGENTS.md).

Inventory site: https://authentiq-tech.github.io/ui/ (GitHub Pages, Actions source).

### Reviewing the design system

Run `pnpm build` and `pnpm --filter @authentiq-tech/docs preview`. Visit [Soft paper](http://127.0.0.1:4173/ui/foundations/paper/) to compare surface finishes, elevation and contrast. See the [review sequence](docs/agents/soft-paper.md).

For [GitHub Pages](https://github.com/AuthentiQ-Tech/ui/settings/pages), select **GitHub Actions** under **Build and deployment → Source**. Branch publishing only offers the repository root or `/docs`. The [Docs workflow](.github/workflows/docs.yml) publishes `apps/docs/dist` on main pushes or manual runs. Keep the source under `apps/docs` and the Vite base at `/ui/`.
