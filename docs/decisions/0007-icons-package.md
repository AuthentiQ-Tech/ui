# 0007 Icons package

Read this when you are about to import Lucide, Material Symbols, or any other icon set.

## Context

Every AuthentiQ product needs the same icons, including products that do not use `@authentiq-tech/web`. A later React Native build must consume the same drawings. Illustrations share the tone system and the animation engine.

## Decision

`@authentiq-tech/icons` ships one React component per icon. `@authentiq-tech/icons/illustrations` ships illustrations. `@authentiq-tech/web` depends on the icons package. Source files are hand-drawn SVG. Nothing is copied or traced from another set. The React Native generator is not built now. The SVG source must not assume the web.

## Consequences

The package joins the linked changeset group at the current version. The first publish needs a trusted publisher on npm. The owner does that. This repo does not run `npm publish`. ESLint rejects foreign icon packages and inline product SVG.
