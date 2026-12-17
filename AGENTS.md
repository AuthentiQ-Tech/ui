# Working in authentiq-ui

This repo is the design system. Product repos consume it; they never fork components.

## Layout
- `packages/tokens` — single source of truth. `src/*.ts` define values; `scripts/build-css.ts` emits `dist/tokens.css` (CSS variables per theme/mode/contrast) and `dist/theme.css` (Tailwind v4 `@theme`). Themes (seed colors) live in `src/themes.ts`.
- `packages/web` — React components (`src/components`), `styles.css`, docs (`docs/`), agent skills (`skills/`). `scripts/build-agents-block.ts` generates `dist/agents-block.md` from docs frontmatter.
- `packages/eslint-plugin` — rules enforced in product repos.
- `packages/ui` — `authentiq-ui init|check` CLI.

## Adding a component (agents: follow exactly)
1. Get the M3 spec first: Material Web tokens (`@material/web/tokens/versions`), the M3 Figma kit via Figma MCP, or m3.material.io. Record the spec values you used in the component doc.
2. Behavior from Radix (use the shadcn source via the shadcn MCP only as a wiring reference). Never copy shadcn styling.
3. Style only with tokens: color roles (`bg-primary`, `text-on-surface`), type roles (`text-label-large`), shapes (`rounded-medium`), elevation (`shadow-level1`), motion (`motion-fast-spatial`, `motion-default-effects`, ...), `state-layer`, `focus-ring`. No raw values. If a value is missing, add it to `packages/tokens` first.
4. All states: enabled, hovered, focused (keyboard), pressed, dragged where relevant, disabled, and selected where relevant. Dark mode and high contrast must work without extra code.
5. Add `docs/components/<name>.md` with frontmatter (`name`, `import`, `summary`, `m3`) — the agents block is generated from it.
6. Add tests in `src/components/<name>.test.tsx` (render, a11y roles, disabled, keyboard).
7. Export from `src/index.ts`, add a changeset (`pnpm changeset`), run `pnpm check`.

## Rules
- TypeScript strict, no `any`, discriminated unions for exclusive modes, `cva` for variants.
- Every component forwards `ref` (React 19 ref-as-prop), spreads remaining props, supports `className` merged with `cn`.
- Respect `prefers-reduced-motion`.
- Public repo: no client names, internal URLs, or secrets anywhere.
- Commits: no AI/Co-Authored-By attribution.
