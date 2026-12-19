# Layout stability

In the design system run `pnpm check` then `pnpm review:layout`. The latter runs in Chromium in CI. The full `pnpm test:e2e` also runs WebKit. The automatic inventory pass checks each component host for horizontal overflow and every exported artwork slot for containment and caption overlap. A new component needs a live route. For a new stateful item also add a realistic transition below. Static artwork needs a changing host, such as a focusable control or a retry panel.

In a product use its Playwright suite with the installed web package. Import the testing helper only from test code. This example assumes a fixture with an accessible group, channel rows and sample buttons. Replace the locators and expected values with the real host.

```ts
import { checkLayout } from "@authentiq-tech/web/review";
import { expect, test } from "@playwright/test";

test("gain keeps neighboring tracks aligned", async ({ page }) => {
  await page.goto("/mix");
  const host = page.getByRole("group", { name: "Channels" });
  const values = { Cut: "−3.2 dB", Neutral: "0.0 dB", Missing: "No signal" };
  await checkLayout({
    host,
    widths: [320, 348, 350, 352, 380, 768],
    resize: width => page.setViewportSize({ width, height: 740 }),
    states: Object.entries(values).map(([name, text]) => ({
      name,
      apply: async () => {
        await page.getByRole("button", { name, exact: true }).click();
        await expect(host.locator("bdi").first()).toHaveText(text);
      },
    })),
    landmarks: { bdi: ["top", "right"], p: ["top", "height"] },
  });
});
```

- Resize the same instance. Find where the real label wraps by narrowing the host. Include the last fitting width and first wrapping width for **both** short and long states. Repeat the state sequence at each. Use a panel resize callback if the viewport does not determine its width.
- The first state establishes a fresh baseline per width. Each callback must put the UI in the named state and verify it. Wait for a meaningful end state or explicitly pause motion at the desired frame. The helper waits for fonts and two paints. It reports missing landmarks, changes in count, containment failures, overflow and drift over 0.5 CSS px. It compares matched nodes in DOM order relative to the host. Use stable selectors for items that reorder. Choose an outer host to catch movement of the whole group.
- For an icon measure its target, SVG slot and sibling label through both directions. For an illustration measure the scene, caption and recovery action in the enclosing panel. Exclude intentional movement from fixed axes. Use a bounded host inside a scrolling space. Check scroll boundaries separately.
- Confirm the test fails with a known defect. Check the actual ink separately. A stable SVG box can still contain a crooked symbol. A stable canvas can display the wrong data. See the [gallery](gallery.md).

## Test both sides of a change

Compare adjacent widths as well as changes at each width. Record line counts, where words break and the next action’s position. A wider panel can accidentally squeeze a two-line label into a six-line column when a control joins it. Check for stranded punctuation, narrow columns and added height before accepting a wrap.

A fixed outer box can hide a lost gap, a merged stroke or a clipped cue. Pick the point where two parts come closest. At the smallest real size, capture just before it, at it and just after it. Reverse there. Keep the same instance and the same focus. Check one internal distance or distinguishing detail and one external neighbor.

| Item | Try | Evidence |
| --- | --- | --- |
| Control | Select center, step once right, back to zero and once left. Drag beyond a limit, reverse one step and cancel. | Measure the painted rail ends against the handle center and focus ring. Check the saved value, commit count and next action. See [Pan](gallery.md). |
| Icon or morph | At 16 px and the actual action size, pause where the strokes approach, then a frame on each side. Reverse from there. | Keep the opening that distinguishes the action visible until its intended closure. Check the optical center against the button and the neighbor label. For a static glyph, use the host's pressed and focused states. |
| Illustration | At the tightest crop, seek to the first frame where the identifying object meets an edge or another layer. Replay with long copy and reduced motion. | Check the object's outline and the recovery action at the same time. For static art use widths either side of the crop or text wrap. |

Name the state, host size, measured relationship and expected outcome in the test. Use rendered geometry for DOM controls. For paths and masked or clipped art, inspect the rendered pixels at 1×. A box comparison alone cannot see the lost detail.

## Follow the action to its result

Measure beyond the changing group. A control can stay perfectly still while its result pushes the next action away. Check the real product composition and every distinct example that changes surrounding content. Use the same mounted instance and keep the viewport fixed during each sequence.

1. Find the longest actual result, including translated units and combined states. Reserve its space with a shared grid track or a hidden sizing sample. Let the group wrap at narrower widths. Avoid clipping text or fixing the whole panel height.
2. Record the next action and the following section relative to a common ancestor. Repeat just above and below the wrap. Compare both axes during the change, after it settles and after recovery. Assert the result itself so an inert control cannot pass.
3. If a task intentionally reveals new content, describe what moves and which reachable anchor should remain stable. Check focus and scrolling through recovery.

| Item | Exercise in context | Watch outside it |
| --- | --- | --- |
| Control | Mixed pair → both enabled → restored. Missing reading → fallback → first edit. | Restore and the following section. See the [84 px jump](gallery.md). |
| Icon | Toggle a toolbar glyph with its longest status or tooltip, then reverse. | Adjacent target, status wrap and focused action. |
| Illustration | Retry from empty through loading and the longest error, then retry again with motion off. | Caption, recovery button and the next panel at the tightest crop. |

## Verify the visible result

A result can exist and still be hidden by a scroll viewport, clipped ancestor or focus ring. At the narrowest size, begin with the affected item out of view. Trigger the real action. Check the result **before** clicking, pressing a key on, hovering over or taking a locator screenshot of that item. These operations can scroll it into view. A DOM visibility assertion alone also accepts offscreen content.

- **Control.** In [StripBank](gallery.md) press Clip input 3, check the meter intersects the viewport, then inspect the painted cap. Assert focus remains on the trigger and selection stays on input 1. Move focus and select as separate steps. Repeat through signal loss. A live update must never pull the user away from their work.
- **Icon.** Start at a toolbar edge with an adjacent badge. Reverse the glyph with keyboard focus visible. Measure from the outside of the ring, including outline offset, to the badge and clip edge. Inspect the distinguishing stroke at 1×.
- **Illustration.** Start a retry with the panel partly scrolled. Check the identifying detail and the next action against the visible crop after recovery. Repeat with long copy and reduced motion. If the panel cannot show both, keep focus reachable and provide a visible status near the trigger.

In Playwright, use `expect(target).toBeInViewport({ ratio: 0.99 })` for a result that must fit completely. For larger scenes, measure the actual cue against each clipping edge. Capture the viewport before the element close-up. A full-page capture cannot prove visibility.

## Inspect the finished layers

Name what must remain opaque and what is intentionally translucent. Place the faintest state directly over the strongest underlying mark. Check the final pixels at 1× in light, dark and high contrast, including mid-transition and reversal. Keep soft paper translucent where intended. A disabled foreground can use a muted opaque mix with its local surface.

| Item | Set up the collision | Verify |
| --- | --- | --- |
| Control | Lock an EQ handle at zero over the horizontal trace. | Sample the center and both sides inside the dot. The trace remains in the canvas and disappears inside the rendered handle. See the [comparison](gallery.md). |
| Icon | Move the stroke of an outlined glyph behind a badge. Repeat selected and disabled. | The badge hides the stroke. Intentional holes in the glyph still show the surface. Check both ends of a morph. |
| Illustration | Move a background line behind a solid foreground object and a translucent shadow. | Keep the line visible only where intended. Check the mask edge at the narrowest crop and with motion reduced. |

Use canvas samples for data bounds and a browser screenshot for combined DOM, canvas, SVG and CSS. Compare nearby pixels in flat interiors away from antialiased edges. After motion settles, verify idle artwork stops drawing and wakes on resize, theme or input.

## Measure the painted gap

Use the smallest actual slot and the product fonts. Apply compact spacing and keyboard focus together. Capture at 1× after the transition and inspect the first letter, nearest stroke or identifying detail. Repeat at the closest point during motion. If an icon or illustration is passive, focus the adjacent action.

| Host | Include in the measurement | Check through recovery |
| --- | --- | --- |
| Labeled control | Subtract the computed outline width and offset from the distance between track and label. Include any larger visible halo. | Tab through the row in both directions. Preserve a visible gap and a complete focus ring. See the [compact Switch](gallery.md). |
| Icon in a button | Follow the glyph’s outermost stroke, including round caps, through the morph. Check the gap to a badge and the button’s ring. | Reverse the morph while focused. The distinguishing opening must remain clear until its intended closure. |
| Illustration beside text | Check the visible crop, mask and shadow against the longest copy and the recovery button’s focus ring. | Replay at the wrap boundary. Keep the identifying detail and the full focused action visible together. |

Use the actual painted element as the locator. A generic first SVG can select a hidden switch icon after the example gains controls. Assert the correct role or host, nonzero bounds and a visible change in the expected direction. A screenshot taken after focusing the result can hide an offscreen trigger. Measure both first.

If the product publishes data, compare a real or simulated stream at its normal rate with the static fixture. Interrupt it between updates. Check that old frames cannot overwrite loss, that replacing the source clears stale content and that the selected action keeps focus. Report which parts came from the product and which were simulated.

## Verify each host

For every distinct integration, write down what the product supplies, what it owns and what the user should see before and after a change. Match the actual fields, units, callbacks and available space. Trace a real payload through the host. Mark simulated or proposed behavior in the example. A convincing preview can still exercise the wrong contract.

| Item | Exercise | Failure to catch |
| --- | --- | --- |
| Component | Compare a live-preview toolbar with a card that only accepts a final value. Drag, inspect the draft, cancel, then repeat and release. | The field looks frozen until release, or cancellation saves a draft. A sample peak in dBFS cannot stand in for a broadcast true peak in dBTP. |
| Icon or morph | Toggle a speaker in a toolbar and a wrapped control group. Reverse mid-motion and compare the glyph, accessible name, pressed state and adjacent action. | A changing toggle name contradicts its pressed state, or a decorative path changes while the visible glyph stays still. |
| Illustration | Render the scene in a page and a short panel. Remove the optional retry action, restore it, then interrupt a retry with a second failure. | Artwork still promises an unavailable action, covers the returning focus ring or moves the recovery button below the viewport. |

In a short viewport, try a second input while the first owns pointer capture. Check that a background update cannot scroll the active target out of view. Record which independent state survives. For example, dropping one output frame should preserve the other output, its history, the last health reading and the current monitor edit.

Check the smallest visible mark in isolation at 1×. Put a single sample between gaps at each end of a graph, pause a morph with just its endpoint visible, or move a scene detail to the edge of a masked panel. Inspect the painted pixels at the narrowest width. An SVG move command can exist without painting a point, and a rounded clip can cut off a correctly positioned stroke. Allow room for the full cap inside the mask.

## Check both directions

List the last confirmed state, the next available action and the visible result of a failed request. Exercise both directions. A rejected start leaves a different action available from a rejected stop. Interrupt the return trip with a disconnect or source change, restore the host and wait past the original reply. Verify that an old reply cannot undo the recovery.

- **Controls.** Tab through the real commands in reading order. At the width where one more action fits, check which actions land together. Remove optional commands and measure the surviving primary target and the next row. For a clock, loop or progress display, cross the endpoint and verify what actually restarts, stops or stays confirmed.
- **Icons.** Review the accessible name alongside the glyph and the announced state. A toggle such as Loop keeps its name and changes its pressed state. A command such as Play becoming Pause names the next action and omits pressed state. Reverse the morph while the button retains focus. Compare visible ink, center, name and behavior after a rejected change.
- **Illustrations.** Exercise empty → waiting → ready and ready → waiting → failed. Restore the original content during a retry. Check that a late reply cannot bring back obsolete artwork, a stale caption or a hidden retry target. Verify the focus destination before scrolling.

Record both outcomes with the action and its neighbor visible. For static work without requests, replace the surrounding content and then restore it. Check the same identifying mark in both contexts.

Repeat the check from the opposite end of the screen. At 320×300, focus a setting below the preview and change it with Space. Before moving focus or scrolling, verify that the switch and its consequence are both readable. The switch position alone may not explain which actions are now locked, which icon is active or why a scene disappeared. When the preview is out of view, give the setting a nearby, concise result. Check the longest outcome with the last switch focused.

## Interrupt held input

Start a press with Space. Remove permission or change the source, restore it while Space is still down, then release. Repeat with a pointer. Inspect the result before focusing or scrolling anything. A release from the old context must never commit in the restored one. Activate again and verify exactly one change. A disabled-state screenshot cannot catch this failure.

- **Component.** In a timeline, hold the 0:16 jump while the file is at 0:07. Switch file → live → file before release. The file must still be at 0:07. Compare clicks at both ends and the midpoint with the painted ticks, including any inset. During text entry, type a shortcut letter and check that only the draft changes.
- **Icon.** Check the lock, selection mark and accessible action through the same interruption. Repeat on two items with identical labels and times. Reorder them. Check that selection and focus follow the intended ID and the correct glyph returns.
- **Illustration.** Interrupt a retry while its scene is being replaced. Restore the first scene before release. Look for duplicate actions, stale artwork and a focus ring behind the new layer. For a passive image, interrupt its host instead.
- **Confirmation.** On a 320×300 screen, submit enough items to push the newest result outside the viewport. Measure both the focused field and the confirmation after each submission. Neither may clip. Keep a stable result near the action. Label separate simulations and state which updates they share.

Test the smallest positive value next to zero. Put a one-frame clip under the playhead, a tiny icon detail under a state layer or the edge of an illustration behind a foreground element. Check the painted result at 1×. If a minimum visible size is needed, preserve the actual value and keep the empty case distinct.

## Test first contact

Start with an unfocused target fully visible, while its heading or confirmation is outside a short viewport. Record its center. Press there, measure again before release and release at the original coordinates. Repeat with a touch tap, then with keyboard navigation from another item. Avoid helpers that scroll the target into view between these steps. Check the first activation produces exactly one intended result. A successful second tap can hide a missed first tap.

- **Controls.** Verify the action a second press promises. A checkbox can remove a send. A radio keeps a required assignment until another is selected. Render two groups with matching labels and confirm they stay independent. Check disabled choices, loss of the focused target and the next keyboard destination.
- **Icons.** Tap the actual mark and then the outer hit area. During a reversal, confirm the same button owns both positions. A focus handler must not scroll a neighbor under a held pointer. A changing glyph must not move its hit area.
- **Illustrations.** Place the first recovery action below the scene in a short panel. Tap before the art and supporting text finish settling. Check that the artwork never covers or intercepts the action. Repeat while a long caption wraps and while the action is absent.

When part of a view stays pinned, compare the visible rectangle with the entire focused item, its label and its feedback. Check the near and far ends in both directions, then resize with focus still inside. Include odd widths that divide unevenly. Check the smallest width on each side of the actual wrap after changing padding or column count. At 1×, inspect the neighboring label for a stray fragment and measure mid-transition as well as at rest.
