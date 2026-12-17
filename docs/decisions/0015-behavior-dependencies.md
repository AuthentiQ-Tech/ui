# 0015 Behavior dependencies

Read this when you are about to add a dependency for focus, typeahead, or animation.

## Context

The library already uses `@radix-ui/react-slot`. Product repos are forbidden from importing Radix directly. The library may use it for behavior.

## Decision

Add Radix primitives as a batch needs them: dialog, dropdown menu, popover, tooltip, checkbox, radio group, switch, slider, tabs, and select. Style them only with tokens. Add `cmdk` for the command palette. Snackbar, data table, and audio controls are custom. Do not add an animation library. See [0008-icon-animation.md](0008-icon-animation.md).

## Consequences

Each new dependency is named in the batch’s changeset notes. Product ESLint still bans importing those packages from product code. The library is the only caller.
