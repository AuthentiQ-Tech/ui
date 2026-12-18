---
name: SceneBar
import: import { SceneBar } from "@authentiq-tech/web/audio"
summary: The scenes of a service. One is selected.
when: Switch a scene
category: audio
status: stable
m3: custom
replaces: scene bar
related: Tabs, Stepper
---

# SceneBar

## When to use / when not to use

- Use SceneBar to move through the scenes of a service.
- Use Tabs to switch panels on one page.
- Use Stepper for a setup that must be finished in order.

## Import

`import { SceneBar } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Pass unique IDs and the last confirmed ID. Each item has id, label and optional disabled. A check and tonal fill mark selection. Equal 28 px insets keep the label centered whether or not the check is visible. Compact density uses 24 px insets. The 16 px check sits in the leading inset. Targets remain 40 px tall. A long label truncates inside the scrollable row, leaving a glimpse of the neighboring scene. The accessible name remains complete.

Hover, keyboard focus and press use the shared state layer. Press adds quarter-speed Ripple. A confirmed change scales the check in its reserved slot with default-spatial and fades it with fast-effects. The fill uses default-effects. Reverse from the current frame. Reduced motion shows the final state immediately. Disabled buttons skip activation. The host reports errors and keeps the previous selection. Scrolling never recalls a scene.

## Accessibility

Use the named group and buttons with `aria-pressed` in place of the old tablist and tab queries. Tab moves focus without recalling a scene. Enter or Space sends its ID, including a repeat of the current scene. The strip reveals the entire focused button and its inset ring. When a reply arrives after focus has moved, update the check without scrolling the keyboard target away. When focus is outside the row, reveal a newly confirmed scene.

## Do / Don't

- Do keep one scene selected.
- Don't use SceneBar for mute or solo. Those are TransportToggles.

## Spec values used

Custom. The bar is surface-container, padding 4, fully round. A selected scene is secondary-container, 40 tall, label-large.

## Design decisions

ScrollView.Viewport keeps the group as the horizontal scroll owner. Use the forwarded ref for scroll position. The buttons keep their full targets and the bar reveals keyboard focus independently of recall.

Recall changes the mix. No tab panel opens. Keep the row opaque over live audio and place editing controls outside the group.

## Replaces in herald-mix-lab

Lab 5209d94, `ui/src/components/scenes/scene-bar.tsx`, reads session.scenes and activeScene from the session store. Use scene.name as ID and label. Map null to Base with a reserved empty ID. Send protocol 2 scene actions through actions.send. Recall includes name and clear omits it. Selection follows the session reply.

Store trims Scene name on Enter or Store, ignores blanks and clears the draft on send. In `engine/src/control/server.rs` and `session.rs`, a name of 1–64 characters creates or replaces a snapshot without recalling it. The engine reports invalid input through an alert. The study uses inline status text. Scene crossfade ms defaults to 2000, range 0–10000, step 100. Each change calls setParam("sceneCrossfadeMs", Number(value)) through `ui/src/lib/engine.ts` and `edit-param.ts`. No drag, meter cadence, reset modifier or permission gate applies. Versions opens separate session UI.

The local study simulates replies with Confirm and Reject and keeps only the latest request. Expand Pending request to inspect the payload. The example treats the empty Base ID as a clear request and null as no request. It uses NumberField for numeric drafts. It does not run DSP, persist overrides or open version history.
