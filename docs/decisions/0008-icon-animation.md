# 0008 Icon animation

Read this when you are about to add Lottie or a runtime animation library.

## Context

Icons and illustrations need draw-in, entrance, idle loops, and morphs between pairs such as play and pause. The design system already has motion tokens.

## Decision

Animation is SVG plus CSS and the Web Animations API, timed with `--md-sys-motion-*`. Source marks parts with `data-part`. Kinds are `draw`, `pop`, `loop`, and `morph`. Path morphing is allowed only when the paths are compatible. For incompatible paths use separate exit and entry motion. `prefers-reduced-motion: reduce` disables every animation. There is no Lottie and no animation dependency.

## Consequences

`AnimatedIcon` and the `animate` prop on each icon component support individual motion. Generated pairs expose an active flag for path interpolation. Both artwork families accept a hover owner. Metadata lists the parts an animation uses. The build keeps `data-part` through SVGO.
