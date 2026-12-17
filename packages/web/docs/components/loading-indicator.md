---
name: LoadingIndicator
import: import { LoadingIndicator } from "@authentiq-tech/web"
summary: A looping spinner for a wait that has no percent.
when: Wait with no known percent
category: communication
status: stable
m3: LoadingIndicatorTokens.kt
replaces: rendering waits
related: Progress
---

# LoadingIndicator

## When to use / when not to use

- Use LoadingIndicator while a view is rendering and there is no percent.
- Use Progress when the task reports a percent.
- Use Skeleton when the layout is known and only the data is missing. Skeleton is a later batch.

## Import

`import { LoadingIndicator } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The spinner loops. `contained` draws the 48 primary-container disc. The indicator is primary, or on-primary-container when contained.

## Accessibility

Role is `status`. `label` is the accessible name. The icon is decorative. The loop stops when the operator prefers reduced motion.

## Do / Don't

- Do name the wait.
- Don't leave a loading indicator up after the view is ready.

## Spec values used

`LoadingIndicatorTokens` (41.1.19): container 48 by 48, shape corner full, active indicator primary, contained container primary-container, contained indicator on-primary-container. Active size 38 is drawn as the 40 spinner.

## Design decisions

The expressive morphing polygon is the spinner icon with its loop. The component does not draw a second shape.

## Replaces in herald-mix-lab

Rendering waits.
