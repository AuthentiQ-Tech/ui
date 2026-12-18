---
name: EmptyState
import: import { EmptyState } from "@authentiq-tech/web"
summary: Title, help, and an action for a panel with nothing in it.
when: An empty list
category: containment
status: stable
m3: custom
replaces: ui/empty.tsx
related: Banner
---

# EmptyState

## When to use / when not to use

- Use EmptyState when a list, search, or panel has no rows, including when there are no recordings. Pair it with NoRecordingsIllustration.
- Use Banner when the page has a problem the operator must see beside other content.
- Use a dialog when the operator must answer before continuing.

## Import

`import { EmptyState } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The media slot takes an illustration. The title is title-medium. Supporting text is body-medium. The action is whatever control you pass.

## Accessibility

The title is text, not a live region. Put the next action in `action` so it stays a real control.

## Do / Don't

- Do say what is missing and what to do next. When there are no recordings, use EmptyState with NoRecordingsIllustration.
- Don't use an empty state as an error banner. Use Banner.

## Spec values used

There is no empty-state token. Title is title-medium on-surface. Supporting text is body-medium on-surface-variant. Padding is 24 by 40.

## Design decisions

The illustration comes from `@authentiq-tech/icons/illustrations` and is passed in `media`. This component does not pick one.

## Replaces in herald-mix-lab

`ui/empty.tsx`, inspector empty, and the crash empty.
