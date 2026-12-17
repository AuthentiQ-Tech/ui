# Spec sources

Read this when you need a component size, shape, color role, or motion value. Read this before writing a component. Do not invent a number that a token file already has.

## Rules

Use sources in this order. Stop when the source answers the question.

1. Compose Material 3 tokens in `androidx/androidx` at `compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/`. These are the values, including M3 Expressive files such as `ButtonGroupSmallTokens.kt` and `LoadingIndicatorTokens.kt`.
2. Material Web tokens. Pack `@material/web` and read `tokens/versions/`. Use this when step 1 has no file for that component.
3. The M3 Expressive Figma kit, through the Figma MCP, for anatomy and layout only.
4. m3.material.io for usage guidance. If a page does not load, skip it. Do not guess the missing values.

Record the token file and the token names under “Spec values used” in the component doc. If M3 has no component, write “custom” in the `m3` frontmatter field and explain the choice under “Design decisions”. Build custom pieces from color roles, shape, state layers, motion springs, and type roles.

### How to read an androidx token file

Token objects are Kotlin `object`s. A property name is the token. Typical fields:

- `containerColor`, `labelTextColor`, `iconColor` use `ColorSchemeKeyTokens`.
- `containerShape` uses `ShapeKeyTokens`.
- `labelTextFont` uses `TypographyKeyTokens`.
- Heights and paddings are `Dp` numbers. Convert 1 dp to 1 px at the default density and store the value as a token utility, not a raw class.

Map keys to our utilities:

| AndroidX key | Our utility |
| --- | --- |
| `ColorSchemeKeyTokens.Primary` | `bg-primary` or `text-primary` |
| `ColorSchemeKeyTokens.OnPrimary` | `text-on-primary` |
| `ColorSchemeKeyTokens.SurfaceContainer` | `bg-surface-container` |
| `ShapeKeyTokens.CornerMedium` | `rounded-medium` |
| `ShapeKeyTokens.CornerFull` | `rounded-full` |
| `TypographyKeyTokens.LabelLarge` | `text-label-large` |
| `ElevationTokens.Level1` | `shadow-level1` |

The full color role list is in [packages/tokens/src/roles.ts](../../packages/tokens/src/roles.ts). Shape names are in [packages/tokens/src/shape.ts](../../packages/tokens/src/shape.ts). Type roles are in [packages/tokens/src/typography.ts](../../packages/tokens/src/typography.ts).

Fetch a token file from GitHub:

`https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/<File>.kt`

## Commands

- Read a token file with `WebFetch` or `curl` against the raw URL above.
- Do not add `@material/web` as a runtime dependency. Read its tokens, then delete the pack.

## Files

- [packages/tokens/src/roles.ts](../../packages/tokens/src/roles.ts)
- [packages/tokens/src/css.ts](../../packages/tokens/src/css.ts)
- [conventions.md](conventions.md)
