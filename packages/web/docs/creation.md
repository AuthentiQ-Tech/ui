# Creating missing UI from a product

Read this before extending a screen, a control or artwork. This guide ships with @authentiq-tech/web. In a product, use the docs root in AGENTS.md and the skills beside that directory. In AuthentiQ-Tech/ui the same files live under `packages/web`.

## Establish the need

1. Trace one real task. Record the product revision and source path, what the operator sees, the accessible name, the event, the payload, what changes immediately and what commits. Include a failure or cancellation and what must survive it. Separate observed behavior from proposals. Omit private details in public docs.
2. Search by action and synonyms with `pnpm exec authentiq-ui search <query>`. Inspect `pnpm exec authentiq-ui show <Name>`, adjacent examples and the icon manifest. Compare the installed version with source exports. Check the actual drawing and behavior. A missing alias, old dependency or layout composed from existing controls may need no new asset.
3. If something is missing, work in the shared UI checkout. Read its AGENTS.md and the relevant creation skill. Keep application data, orchestration and layout in the product. If source is inaccessible, record the contract and the blocked step. Never leave a product fork, substitute glyph or copied CSS behind.

## Compare before drawing

Run the library docs and open `/ui/foundations/paper/#visual-reference`, `/ui/icons/` or `/ui/illustrations/` as appropriate. Choose two neighbors. Name a detail to keep from each and one difference the task requires. Compare at the same size, density, theme and backdrop. Mobbin can inform interaction and layout. Use the [paper recipe](foundations/paper.md) for the rendered surface.

| Need | Where to work | What to inspect |
| --- | --- | --- |
| Control or missing behavior | `m3-create-component`, packages/web, packages/tokens | Compare Button shape and focus with Checkbox target ownership. Separate preview from commit as Select does. Extend an existing control if it still represents the same task. |
| Glyph or morph | `m3-create-icon`, packages/icons/svg/icons | Compare a sibling and the closest confusing action. Check the silhouette without text at 16, 20, 24 px and in the host. Match stroke, optical center, openings and terminals. |
| Scene or illustration | `m3-create-icon`, packages/icons/svg/illustrations | Compare the focal object and the cue that distinguishes its state. Check at 160 px and the narrowest real slot, including 96 px in compact EmptyState. Merge tones and check the defining detail survives. |

For a component with new art, follow both paths. Use the shared export in the live study. Check the control's accessible name with decorative art hidden. Keep the title and recovery action readable throughout entry. A passive panel needs no invented press state.

## Prove the default works in the product

First render the public import with only its documented props. Remove study-only overrides, custom colors, hard-coded dimensions and animation helpers. If the asset needs a correction every time, fix the shared source. Keep layout, business logic and translated copy in the product. Check the same import in a realistic group. Five red rows can overwhelm the task even when one looks balanced.

| Kind | Try to break it | Evidence to keep |
| --- | --- | --- |
| Component | Replace an item under a resting pointer. Keep focus through a state change, then remove the focused item. Hide and restore a timed view. Cross the real queue or range limit by one. | A test that proves the right ID, focus destination, timing or final value. Capture the largest valid group and its fallback. |
| Icon | Put the closest alternative beside it in the actual button or status slot. Hide labels for visual comparison. Trigger hover on the label and move into the mark. | A distinguishing cue that survives at the smallest size, unchanged control bounds, one accessible name and a still frame. |
| Illustration | Replace the scene in its narrowest panel. Suppress motion, merge both tones, then inspect the halfway frame of entry with motion enabled. | The object and its state remain recognizable. Text, action position and keyboard focus remain stable during replay. |

Verify discovery from the consuming package directory. Search by meaning and by exact export, such as `WarningIcon` or `NoRecordingsIllustration`. The CLI also reads dependencies nested under web. A missing catalog or an older CLI can hide existing assets. Check the library manifest before drawing. Add the relevant direct dependency to use its public import in a product with strict dependency resolution.

## Review motion in the host

Use the [stylesheet order](foundations/theming.md) from the consuming app and check computed size. An icon that looks right alone can shrink to 1em if an unlayered stylesheet overrides its slot. Give each animated property one owner. For example, LoadingIndicator rotates SpinnerIcon with its own CSS and passes `animate={false}` to the glyph.

Before coding, describe one transition in a sentence. Name the trigger, the moving part, what stays fixed and the interruption outcome. Then verify it at a specific frame.

- **Component.** Separate the user request, the reply and the painted response. Try cancellation before the reply. Check the first real value after a placeholder, then reverse a later change. For moving paths, compare both endpoint coordinates across the loop. A fixed clipping box can hide a wandering tip or cut a round cap flat. Verify both ends of the track in RTL, including its stop and gap.
- **Icon.** Pause a loop at a quarter turn. Switch the container or theme. Confirm the intended path moves, the slot stays put and the loop keeps its phase. Check both sides of the loop seam.
- **Illustration.** Pause the identifying detail halfway through entry, including its delay. Turn reduced motion on mid-entry. Check that the final cue appears immediately, the action retains focus and the layout stays fixed in the smallest host.

For each relevant case, keep one regression test for the invariant and one visual comparison in the real context. A passing animation-name check alone cannot establish direction, continuity or legibility.

## When the host appears or disappears

Review the component, glyph or scene in the smallest live host over readable page text. Capture entry, rest, dismissal and a quick reopen in Chromium and WebKit. Inspect the painted result even if computed blur looks correct. In Dialog, compare the stationary backdrop with the moving panel during both fades. Keep the last content visible until exit finishes and disable its actions immediately. Check focus and page scrolling after dismissal, including with motion off.

Give each movement one owner. Let a panel carry its Close glyph and empty scene. An independent icon exit or replayed illustration entrance can make a detail vanish early. Compare the glyph center and the scene's distinguishing mark relative to the moving host. Interrupt the transition and verify that the intended state survives.

## Test the smallest real container

Start with one short example, then use enough content to overflow. At phone width, combine the longest title, compact density and RTL. Move to the last item by keyboard. Compare these positions before and after scrolling, and again midway through an interrupted transition.

- **Component.** Identify the element that should scroll. In SideSheet and BottomSheet, open Full article. Close and the topics stay in place while the article moves. Check where focus and selection return on dismissal and reopen.
- **Icon.** Measure the glyph relative to its button and the button relative to the visible edge. Check the full focus ring and the stroke closest to the clip. A fixed glyph inset alone can pass while its whole button scrolls away.
- **Illustration.** Identify the mark that explains the state. Check it and the next action at the smallest supported size with translated copy. If the scene scrolls, ensure keyboard focus reveals the whole action. If it stays fixed, ensure it leaves room to read the content.

Use an intermediate frame near the end of travel. A spring can overshoot a fixed edge even when both endpoints fit. Keep one browser assertion for the stationary element and another for what must move.

## Resize without remounting

Select the last item or start the artwork in a wide host. Narrow it, reduce its height, then restore it without reloading. Repeat after a label wraps or a font loads. Compare the same state at each size.

- **Component.** Check the active cue and focused target against the bounds of their own container. Tabs reveal the active label and move one underline. A short NavigationRail scrolls while its targets keep their height. An unrelated render should leave a manual scroll alone.
- **Icon.** Compare the ink of an outline and filled pair at actual size, including the middle of the change. The shared slot stays centered. Check the single-icon fallback and the smallest opening in the drawing.
- **Illustration.** Follow the detail that conveys the state while copy reflows. Verify it stays recognizable, retains its proportions and does not replay just because the container resized. Tab to the next action and check its full outline.

Keep a browser test for the layout change and an actual-size visual comparison. A bounding box can verify the slot while missing a misplaced drawing inside it.

## Change state where the layout wraps

Find the width at which one more word sends an action to a new row. Try the shortest and longest real states just above and below that width. Compare actual padding and gaps in both densities. Record the measurement that would catch a regression.

| Work | Exercise | Evidence |
| --- | --- | --- |
| Component | Request one value, move keyboard focus to another, then deliver the first reply. | The confirmed mark follows the reply. The focused target and its complete ring stay visible inside the scrolling host. SceneBar demonstrates this distinction. |
| Icon | Switch between two commands with unequal label widths, such as Play and Pause. Reuse a registered morph when available. | The action keeps its row and focus. Compare the ink inside the same SVG slot before, during and after the change. Only the current action supplies the accessible name. |
| Illustration | Pair the scene with real failure and recovery copy. Wrap the text, then retry halfway through entry. | The distinguishing detail remains legible. The recovery action stays reachable, the final scene matches the reply and no old detail remains after interruption. |

## Check the actual result

- Start with the real task. Match the data contract in a runnable example and test the failure path. For example, a browser filename cannot fill a desktop calibration path. Preserve manual input, prove which file wins and wait for Measure. Label simulated work and keep the demo local.
- Inspect at rest on a plain surface and in context. Use one borderless paper parent over meaningful overlap. Keep live meters opaque. Use role pairs, soft elevation only for overlap and quarter-speed Ripple on pressable controls.
- Inspect start, halfway, end and a quick reversal. State which part moves and which stays fixed. Keep input and live values immediate. Check keyboard focus, disabled and retry paths, pointer boundaries, long text, mixed writing directions, 320 px, desktop, both densities, light, dark, high contrast and reduced motion where relevant. Compare the same shots again after fixes.
- For new library work follow the source guides, update public docs, examples or meanings, tests, exports and changeset. Run `pnpm check` and `pnpm test:e2e`. Open the built route directly and verify search. Review the consuming screen with `m3-screen-review` using a compatible package or reversible local preview. Run the product checks. Remove temporary links before committing. After an authorized package upgrade refresh with `pnpm exec authentiq-ui init`.
- Report the source evidence, two comparisons, smallest rendered example, a tested failure or interruption, links or screenshots, checks and any unverified behavior. Distinguish local preview from released integration. Keep pushes, publication and the next sweep pair subject to explicit approval.
