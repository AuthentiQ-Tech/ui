# AuthentiQ UI

AuthentiQ Tech-House’s React design system brings Material 3 Expressive to product screens and professional audio tools. Borderless paper surfaces soften overlapping content. Direct manipulation and live meters stay responsive, while presets and state changes move gently.

[Browse the components](https://authentiq-tech.github.io/ui/) · [Try the mix console](https://authentiq-tech.github.io/ui/showcase/?mode=dark) · [Explore soft paper](https://authentiq-tech.github.io/ui/foundations/paper/) · [Icons](https://authentiq-tech.github.io/ui/icons/) · [Illustrations](https://authentiq-tech.github.io/ui/illustrations/)

## Installation

Start with React 19, React DOM 19 and Tailwind CSS 4.1 or later in the 4.x series.

```sh
pnpm add @authentiq-tech/web @authentiq-tech/icons
```

Import these once in your global stylesheet. The base layer lets component sizing take precedence over the default icon size.

```css
@import "tailwindcss";
@import "@authentiq-tech/web/styles.css";
@import "@authentiq-tech/icons/icons.css" layer(base);
```

Apply the theme to the app root. Use a narrower wrapper to preview another theme.

```tsx
import { Button, themeAttributes } from "@authentiq-tech/web";
import { DownloadIcon } from "@authentiq-tech/icons";

export function ExportPanel({ onExport }: { onExport: () => void }) {
  return (
    <section {...themeAttributes({ theme: "default", mode: "light" })}>
      <Button leadingIcon={<DownloadIcon />} onClick={onExport}>
        Export mix
      </Button>
    </section>
  );
}
```

## Find the right export

| Package or entry point | Use it for |
| --- | --- |
| [@authentiq-tech/web](packages/web) | Controls, navigation, overlays, ScrollView and theme helpers |
| [@authentiq-tech/web/audio](packages/web/src/audio) | Faders, meters, processing editors, routing and transport |
| [@authentiq-tech/icons](packages/icons) | Line and filled glyphs, morphs and the searchable manifest |
| [@authentiq-tech/icons/illustrations](packages/icons/svg/illustrations) | Empty states, setup and recovery scenes |
| [@authentiq-tech/tokens](packages/tokens) | Typed values, CSS variables, Tailwind roles and theme data |
| [@authentiq-tech/ui](packages/ui) | Catalog lookup, agent setup and project checks |
| [@authentiq-tech/eslint-plugin](packages/eslint-plugin) | Product lint rules for components, styling and artwork |

See [theming](packages/web/docs/foundations/theming.md), [value controls](packages/web/docs/foundations/value-controls.md) and [real-time rendering](packages/web/docs/foundations/realtime.md). Each component page links to Markdown with typed props and examples. Tools can read the [catalog](https://authentiq-tech.github.io/ui/components.json) or [documentation index](https://authentiq-tech.github.io/ui/llms.txt).

## Product teams and agents

```sh
pnpm add -D @authentiq-tech/ui @authentiq-tech/eslint-plugin
pnpm exec authentiq-ui init
pnpm exec authentiq-ui search gain
pnpm exec authentiq-ui show Fader
pnpm exec authentiq-ui check
```

Run `init` from the product root after each upgrade. For a frontend in `ui/`, run `ui/node_modules/.bin/authentiq-ui init --package ui`. Review the managed instructions and skill links, add the recommended ESLint config and run `check` in CI.

Build missing controls, icons and illustrations here. Follow the [creation guide](packages/web/docs/creation.md) and [visual checklist](packages/web/docs/review/checklist.md). Verify each export in its smallest real host and get an independent review before calling it ready.

## Library development

Use Node.js 22 and the pnpm version pinned in [package.json](package.json). Read [AGENTS.md](AGENTS.md) first.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm --filter @authentiq-tech/docs exec playwright install chromium webkit
pnpm review:layout
pnpm test:e2e
pnpm --filter @authentiq-tech/docs preview
```

Open [the local docs](http://127.0.0.1:4173/ui/). Edit `apps/docs` and the source guides in `packages/web/docs`. The build generates the site, catalog and [inventory](docs/INVENTORY.md).

The [Pages workflow](.github/workflows/docs.yml) deploys `apps/docs/dist` under `/ui/` from main. Set the Pages source to **GitHub Actions**. The root `docs/` directory holds maintainer guides.

Run `pnpm changeset` for package changes. The [release workflow](.github/workflows/release.yml) prepares a version PR and stages new versions after the version changes land on main. Configure each npm trusted publisher for this repository, `release.yml` and staged publishing. A maintainer reviews and approves the versions in npm before [release verification](docs/agents/verification.md).

## Distribution

This repository is public for distribution to AuthentiQ Tech-House products. We do not accept outside contributions, issues, feature requests or support inquiries. External pull requests close automatically. APIs can change without notice. Review the package changelogs before upgrading. Use and forks are permitted under the [MIT license](LICENSE).
