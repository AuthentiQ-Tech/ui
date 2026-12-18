import { expect, test } from "@playwright/test";

const cases = [
  ["fader", "Maximum", ".gain-channel [data-cap]", "bottom"],
  ["knob", "Maximum", ".gain-channel [data-needle]", "transform"],
  ["slider", "Recall mix", '[aria-label="Motion"] .aq-handle', "left"],
  ["pan", "Recall pan", '[role="slider"] > span[style]', "left"],
  ["value-scrub-field", "Recall threshold", '[role="slider"] > span', "opacity"],
  ["eq-editor", "Invert gains", '[aria-label="Low"]', "top"],
  ["dynamics-editor", "Recall dynamics", '[aria-label="Threshold"]', "left"],
] as const;

for (const [slug, name, selector, property] of cases) {
  test(slug + " paints a recall without delaying its value or moving the next action", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("./components/" + slug + "/");
    const button = page.getByRole("button", { name, exact: true });
    await button.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const capture = () => button.evaluate(async (node, [selector, property]) => {
      const mark = document.querySelector<HTMLElement>(selector!)!;
      const slider = mark.closest('[role="slider"]')!;
      const read = () => mark.style.getPropertyValue(property!);
      const start = read();
      const initial = slider.getAttribute("aria-valuenow");
      const y = node.getBoundingClientRect().top;
      node.click();
      const frames: string[] = [];
      const values = new Set<string | null>();
      const until = performance.now() + 500;
      do {
        await new Promise(requestAnimationFrame);
        frames.push(read());
        values.add(slider.getAttribute("aria-valuenow"));
      } while (performance.now() < until);
      return { start, initial, frames, values: [...values], shift: node.getBoundingClientRect().top - y };
    }, [selector, property]);
    const run = await capture();
    expect(run.shift).toBe(0);
    expect(run.values).toHaveLength(1);
    expect(run.values[0]).not.toBe(run.initial);
    expect(new Set(run.frames).size).toBeGreaterThan(2);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload();
    await button.scrollIntoViewIfNeeded();
    const still = await capture();
    expect(still.values[0]).not.toBe(still.initial);
    expect(still.frames.at(-1)).toBe(run.frames.at(-1));
    expect(new Set(still.frames).size).toBe(1);
  });
}

test("a dial recall reverses in place and keyboard takeover stops the spring", async ({ page }) => {
  await page.goto("./components/knob/");
  await page.getByRole("switch", { name: "Slow recall" }).click();
  const channel = page.getByRole("group", { name: "Channel", exact: true });
  const dial = channel.getByRole("slider");
  const poses = await channel.evaluate(async host => {
    const buttons = [...document.querySelectorAll("button")];
    const click = (label: string) => buttons.find(button => button.innerText === label)!.click();
    const read = () => parseFloat(host.querySelector("[data-sweep]")?.getAttribute("stroke-dasharray") ?? "0");
    const first = read();
    click("Maximum");
    await new Promise(resolve => setTimeout(resolve, 150));
    const before = read();
    click("Minimum");
    await new Promise(requestAnimationFrame);
    return [first, before, read()] as const;
  });
  expect(poses[1]).toBeGreaterThan(poses[0]);
  expect(poses[1]).toBeLessThan(1);
  expect(Math.abs(poses[2] - poses[1])).toBeLessThan(0.15);
  await expect(channel).toContainText("Commits · 0");
  await dial.press("End");
  await expect(dial.locator("[data-sweep]")).toHaveAttribute("stroke-dasharray", "1 1");
  await expect(channel).toContainText("Commits · 1");
});

test("both range handles move together during recall", async ({ page }) => {
  // Drive the frame clock so a busy WebKit worker cannot skip the entire spring.
  const now = new Date("2026-01-01T12:00:00Z");
  await page.clock.install({ time: now });
  await page.goto("./components/slider/");
  await page.getByText("range", { exact: true }).first().click();
  const recall = page.getByRole("button", { name: "Recall window" });
  await expect(recall).toBeVisible();
  await page.clock.pauseAt(new Date(now.getTime() + 60_000));
  const handles = page.locator('[aria-label="Playground"] .aq-handle');
  const read = () => handles.evaluateAll(nodes => nodes.map(node => parseFloat((node as HTMLElement).style.left)));
  const positions = [await read()];
  await recall.evaluate(node => node.click());
  for (const step of [32, 48, 64, 96, 160]) {
    await page.clock.runFor(step);
    positions.push(await read());
  }
  expect(positions[0]).toEqual([20, 80]);
  expect(positions.at(-1)).toEqual([40, 95]);
  expect(positions.some(([a]) => a! > 20 && a! < 40)).toBe(true);
  for (const [a, b] of positions) expect((a! - 20) / 20).toBeCloseTo((b! - 80) / 15, 3);
});

test("pan focus clears the direction labels and following action", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto("./components/pan/");
  const pan = page.getByRole("slider", { name: "Pan" });
  await pan.press("ArrowRight");
  const bottom = await pan.evaluate(node => {
    const css = getComputedStyle(node);
    return node.getBoundingClientRect().bottom + parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
  });
  const left = (await page.getByText("L", { exact: true }).boundingBox())!;
  const action = (await page.getByRole("button", { name: "Recall pan" }).boundingBox())!;
  expect(left.y).toBeGreaterThan(bottom);
  expect(action.y).toBeGreaterThan(left.y + left.height);
});
