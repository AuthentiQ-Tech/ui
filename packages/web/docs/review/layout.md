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
