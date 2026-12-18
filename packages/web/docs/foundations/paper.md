# Soft paper

Use this AuthentiQ extension to Material 3 Expressive when a sheet floats above meaningful content. The surface should hint at what is behind it without letting a second line of text compete with the first. Paper is borderless in every mode. Existing component specifications still apply.

## Choose the surface

| Context | Treatment |
| --- | --- |
| Page, table, list, persistent sidebar | Opaque surface. Separate groups with spacing or one step on the surface-container scale. |
| Floating sheet, popover, temporary toolbar | One paper layer. Use data-raised only when the surface overlaps content. |
| Nested controls | Keep M3 role pairs and state layers. Do not stack backdrop filters. |
| Meter bank, moving timeline, signal canvas, critical readout | Opaque. A filter over changing pixels can repaint on every frame. |
| Moving or distracting backdrop, unsupported filter, increased contrast or reduced transparency | Solid. Never depend on blur for privacy. |

## Apply the recipe

Import @authentiq-tech/web/styles.css once. Apply the class to the painted container inside the theme boundary. Supply the component's own M3 radius and spacing. Keep interaction, semantics and focus management on the appropriate elements.

```tsx
<section className="aq-paper rounded-extra-large p-6"
  data-solid={busy || undefined}
  data-raised={floating || undefined}>
  <h2 className="text-title-large">Output settings</h2>
</section>
```

Omit inactive attributes. The string "false" still activates a presence selector. Avoid competing background, border and shadow utilities. Keep the panel itself fully opaque so type, icons and focus indicators retain their contrast.

The recipe in packages/tokens/src/paper.ts uses surface with on-surface, 78% tint, 18px backdrop blur, no border and two diffuse shadow layers at 4% and 14%. These are custom values. Preserve the AndroidX token file for component anatomy, touch targets and type. Keep required control outlines and keyboard focus rings distinct from the surface. Medium and high contrast use solid surface without shadow. Forced colors and increased system contrast use a solid fill.

## Set hierarchy

Use one title role, body for explanation and label for actions. Align icons, text and trailing controls on consistent insets. Keep the strongest fill for the primary action. Group related controls by proximity. Keep status, error and clip colors reserved for their meaning. Use an icon or text alongside color for selection and alerts.

## Move between states

| Event | Feedback |
| --- | --- |
| Hover or press | Retain state-layer and Ripple. Use fast-effects for tint and fast-spatial for a small shape change. Never move adjacent labels. |
| Keyboard focus | Show focus-ring immediately outside the clip. Keep it visible while pressed. |
| Selection or variant change | Keep the same element mounted. Change role pairs together. Use default-effects for paint and default-spatial for shape or position. Reserve icon space. |
| Centered dialog | Use default-spatial for lift and scale. Fade the surface, shadow and scrim with slow-effects. Keep blur fixed during movement. |
| Edge sheet | Keep scale at 1. Match travel to the slow-effects fade so the edge never overshoots. Mirror side travel in RTL. Bottom travel stays vertical. |
| Drag, scrub or live signal | Follow input directly. Use data-dragging. Animate only the release affordance. |
| Disabled or reduced motion | Suppress interactive feedback when disabled. Reduced motion shows the final state immediately. |

Use explicit transition properties and the duration/easing pairs from the motion foundation. Never transition all properties. Reverse from the current position on interruption. Keep selection, focus and live values synchronous. Test both motion schemes, rapid reversals and reduced motion.

### Modal paper

Keep one stationary scrim behind a single raised panel. Dialog, CommandPalette, SideSheet and BottomSheet use the scrim role at 32% with 4 px blur over a still page. For centered dialogs, fade the panel and scrim together on entry and exit. Only the panel travels. Keep filter radii constant and preserve the panel tint at rest. Use Solid over moving content, retaining the dimming and removing both filters. Increased contrast and reduced transparency also remove blur.

Try Quarter speed in the Dialog study. Open with Space, dismiss with Escape and replay. Look for page text competing with the title, a hard cut on dismissal or a flash of unfiltered content. Repeat in CommandPalette with a query and with Reduced motion enabled.

Sheets slide a full width or height from their anchored edge. Keep panel opacity and scale at 1. Fade the stationary scrim with the visible fraction of the sheet. Drag the handle to move directly, then release to settle or dismiss. Keep scrolling independent. In browsers without overlay support the sheet is opaque to prevent underlying text from showing through.
