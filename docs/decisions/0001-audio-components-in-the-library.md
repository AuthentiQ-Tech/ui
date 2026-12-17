# 0001 Audio components live in the library

Read this when you are deciding whether a fader, meter, or timeline belongs in a product repo.

## Context

The first consumer is Herald Mix Lab. Later products will need the same controls. An earlier skill told agents to keep domain components in the product repo.

## Decision

Anything a product uses is a library component. Audio components ship from `@authentiq-tech/web/audio`. Products pass data and layout. They do not fork components.

## Consequences

The create-component skill no longer stops at “domain component”. Herald Mix files map to library components in [../plan.md](../plan.md). The library does not import the lab.
