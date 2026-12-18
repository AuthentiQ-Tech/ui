import { expect, test, type Locator } from "@playwright/test";

// Freeze the actual CSS animations after the new text reaches the DOM.
async function roll(button: Locator, selector: string) {
  return button.evaluate(async (node, selector) => {
    const readout = (selector.startsWith(":scope") ? node.parentElement! : document).querySelector<HTMLElement>(selector)!;
    const before = readout.getBoundingClientRect();
    node.click();
    await new Promise(requestAnimationFrame);
    const after = readout.getBoundingClientRect();
    const film = readout.querySelector<HTMLElement>("[data-roll]");
    const animations = film?.getAnimations({ subtree: true }) ?? [];
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = Number(animation.effect!.getTiming().duration) * 0.15;
    }
    const moving = [...readout.querySelectorAll<HTMLElement>("[data-from]")];
    return {
      text: readout.textContent,
      value: readout.getAttribute("aria-valuenow"),
      hidden: film?.getAttribute("aria-hidden"),
      direction: film?.dataset.roll,
      duration: animations[0]?.effect?.getTiming().duration,
      glyphs: moving.map(d => [d.dataset.from, d.dataset.glyph]),
      translation: moving.map(d => getComputedStyle(d).translate),
      shift: [after.right - before.right, after.top - before.top, after.height - before.height],
    };
  }, selector);
}

test.use({ viewport: { width: 320, height: 820 } });

test("Scrub rolls both ways, interrupts, and stops during a drag", async ({ page }) => {
  await page.goto("./components/value-scrub-field/");
  const slider = page.getByRole("slider", { name: "Threshold" });
  const recall = page.getByRole("button", { name: "Recall threshold" });
  await recall.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const down = await roll(recall, '[role="slider"]');
  expect(down).toMatchObject({ direction: "down", text: "-30.0 dB", value: "-30", hidden: "true", shift: [0, 0, 0] });
  expect(down.translation.every(t => t.includes("-"))).toBe(true);
  await page.getByRole("switch", { name: "Quarter speed" }).click();
  const up = await roll(recall, '[role="slider"]');
  expect(up).toMatchObject({ direction: "up", text: "-6.0 dB", value: "-6", shift: [0, 0, 0] });
  expect(up.duration).toBe(Number(down.duration) * 4);
  expect(up.translation.every(t => t !== "none" && !t.includes("-"))).toBe(true);
  await slider.hover();
  await page.mouse.down();
  const box = (await slider.boundingBox())!;
  await page.mouse.move(box.x + box.width / 3, box.y + 8);
  await expect(slider.locator("[data-roll]")).toHaveCount(0);
  await page.mouse.up();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await slider.press("ArrowRight");
  await expect(slider.locator("[data-roll]")).toHaveCount(0);
  expect((await roll(recall, '[role="slider"]')).direction).toBeUndefined();
});

test("decimal places roll independently without moving the unit or the next action", async ({ page }) => {
  await page.goto("./components/value-scrub-field/");
  const sample = page.getByRole("region", { name: "Decimal places" });
  const ten = sample.getByRole("button", { name: "10.0", exact: true });
  await ten.scrollIntoViewIfNeeded();
  const output = '[aria-label="Decimal places"] output';
  const initial = await ten.boundingBox();
  const carry = await roll(ten, output);
  expect(carry.glyphs).toEqual([[" ", "1"], ["9", "0"], ["9", "0"]]);
  const unit = sample.locator('[data-glyph=" dB"]');
  const anchor = await unit.boundingBox();
  const shrink = await roll(sample.getByRole("button", { name: "9.9", exact: true }), output);
  expect(shrink.glyphs).toEqual([["1", "0"], ["0", "9"], ["0", "9"]]);
  await expect(sample.locator("[data-exit]")).toHaveCount(1);
  expect(await unit.boundingBox()).toEqual(anchor);
  await roll(ten, output);
  const fraction = await roll(sample.getByRole("button", { name: "10.1" }), output);
  expect(fraction.glyphs).toEqual([["0", "1"]]);
  expect(fraction.text).toBe("+10.1 dB");
  expect(await unit.boundingBox()).toEqual(anchor);
  expect(await ten.boundingBox()).toEqual(initial);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(sample.locator("[data-roll]")).toHaveCount(0);
  await expect(sample.locator("output")).toHaveText("+10.1 dB");
});

test("Slider contains outgoing digits when the reading shrinks from 100 to 0", async ({ page }) => {
  await page.goto("./components/slider/");
  const stage = page.getByRole("region", { name: "Playground" });
  await stage.getByText("compact", { exact: true }).click();
  const slider = stage.getByRole("slider");
  await slider.press("End");
  const bubble = slider.locator(".aq-value");
  await expect(bubble).toHaveCSS("opacity", "1");
  // The spatial scale settles after the fade. Measure the full footprint.
  await bubble.evaluate(node => Promise.all(node.getAnimations().map(animation => animation.finished)).then(() => true));
  await expect(bubble.locator("[data-roll]")).toHaveCount(0);
  const width = (await bubble.boundingBox())!.width;
  await slider.press("Home");
  await expect(bubble).toHaveText("0 %");
  const result = await bubble.evaluate(el => {
    const box = el.getBoundingClientRect();
    const slots = [...el.querySelectorAll(".aq-digit")];
    return [box.width, slots.length, slots.every(d => d.getBoundingClientRect().left >= box.left)];
  });
  expect(result).toEqual([width, 3, true]);
});

test("Badge contains the previous count and keeps diagnostic values passive", async ({ page }) => {
  await page.goto("./components/badge/");
  const stage = page.getByRole("region", { name: "Playground" });
  const badge = stage.locator(".aq-badge");
  await stage.getByRole("button", { name: "999", exact: true }).click();
  await expect(badge.locator("[data-roll]")).toHaveCount(0);
  const change = await roll(stage.getByRole("button", { name: "1", exact: true }), '[aria-label="Playground"] .aq-badge');
  expect(change.direction).toBe("down");
  await expect(badge).toHaveCSS("overflow", "clip");
  await expect(badge).toHaveAccessibleName("1 unread");
  await stage.getByRole("switch", { name: "Animate" }).click();
  await stage.getByRole("button", { name: "9", exact: true }).click();
  await expect(badge.locator("[data-roll]")).toHaveCount(0);
});

test("Leveler rolls discrete values and skips live samples", async ({ page }) => {
  await page.goto("./components/leveler-readout/");
  const recall = page.getByRole("button", { name: "Recall gain" });
  await recall.scrollIntoViewIfNeeded();
  const run = await roll(recall, ':scope [data-reading="preset"]');
  expect(run).toMatchObject({ direction: "down", text: "−2.5 dB", shift: [0, 0, 0] });
  await page.getByRole("button", { name: "Replay dropout" }).click();
  await expect(page.getByRole("region", { name: "Playground" }).locator("[data-roll]")).toHaveCount(0);
});
