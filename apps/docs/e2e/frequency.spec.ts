import { expect, test } from "@playwright/test";

test("locked EQ covers the trace even at the center of the handle", async ({ page }) => {
  await page.goto("./components/eq-editor/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cap = page.locator('[data-eq-frame="Locked"] .aq-eq-band > span');
  // Sample the composite. The canvas alone should still contain the line.
  for (const mode of ["Light", "Dark", "High contrast"]) {
    if (mode !== "Light") await page.getByRole("switch", { name: mode }).click();
    const png = await cap.screenshot({ scale: "css" });
    const colors = await page.evaluate(async data => {
      const image = new Image();
      image.src = "data:image/png;base64," + data;
      await image.decode();
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.drawImage(image, 0, 0);
      return [6, 9, 10, 14].map(y => ctx.getImageData(10, y, 1, 1).data.join(","));
    }, png.toString("base64"));
    expect(new Set(colors).size).toBe(1);
  }
});

test("EQ keeps the current band, readout and stored value together", async ({ page }) => {
  await page.goto("./components/eq-editor/");
  const stage = page.locator(".paper-scene");
  const low = stage.getByRole("slider", { name: "Low" });
  const body = stage.getByRole("slider", { name: "Body" });
  const saved = page.getByText(/^Saved gain/);
  await low.press("End");
  await body.focus();
  await expect(body).toHaveAttribute("data-selected", "true");
  await expect(saved).toHaveText("Saved gain · -4.0 dB");
  await low.focus();
  await expect(saved).toHaveText("Saved gain · 12.0 dB");
  await page.getByRole("switch", { name: "Quarter speed" }).click();
  await low.press("ArrowDown");
  await expect(stage.getByLabel("Gain", { exact: true })).toHaveValue("11");
  await expect(saved.locator('[data-roll="down"]')).toHaveCount(1);
  await stage.getByRole("button", { name: "Invert gains" }).click();
  await body.focus();
  await expect(saved).toHaveText("Saved gain · 4.0 dB");
});

test("the EQ trace follows the Lab cascade at both ends and inside overlapping peaks", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./components/eq-editor/");
  await page.getByRole("switch", { name: "High-pass" }).click();
  const canvas = page.locator(".paper-scene canvas");
  const distances = await canvas.evaluate((el: HTMLCanvasElement) => {
    const box = el.getBoundingClientRect();
    const scale = el.width / box.width;
    const ctx = el.getContext("2d")!;
    return [[20,-23.433], [60,-3.269], [320,-3.791], [1000,-0.14], [4000,4.988], [20000,0.007]].map(([hz, db]) => {
      const x = (46 + Math.log10(hz! / 20) / 3 * (box.width - 68)) * scale;
      const y = (22 + (18 - db!) / 42 * (box.height - 44)) * scale;
      const data = ctx.getImageData(hz === 20000 ? Math.ceil(x) - 1 : Math.floor(x), 0, 1, el.height).data;
      let nearest = Infinity;
      for (let i = 0; i < el.height; i++) {
        if (data[i * 4 + 3]! > 100) nearest = Math.min(nearest, Math.abs(y - i - 0.5));
      }
      return nearest / scale;
    });
  });
  expect(Math.max(...distances)).toBeLessThan(3);
});

test("EQ edits both axes, cancels Q, and keeps fields aligned through removal", async ({ page }) => {
  await page.goto("./components/eq-editor/");
  const stage = page.locator(".paper-scene");
  const low = stage.getByRole("slider", { name: "Low" });
  const q = stage.getByLabel("Q", { exact: true });
  const frequency = stage.getByLabel("Frequency", { exact: true });
  const gain = stage.getByLabel("Gain", { exact: true });
  await low.hover();
  const box = (await low.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(box.x + 62, box.y + 42);
  await page.mouse.up();
  expect(Number(await frequency.inputValue())).toBeGreaterThan(60);
  expect(Number(await gain.inputValue())).toBeLessThan(0);
  await low.hover();
  const moved = (await low.boundingBox())!;
  await page.keyboard.down("Alt");
  await page.mouse.down();
  await page.mouse.move(moved.x + 22, moved.y - 58);
  await expect(q).toHaveValue("1.4");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await page.keyboard.up("Alt");
  await expect(q).toHaveValue("0.7");
  await low.hover();
  await page.mouse.wheel(0, -10);
  await expect(q).toHaveValue("0.77");
  await frequency.fill("30000");
  await frequency.press("Enter");
  await expect(frequency).toHaveValue("20000");
  const remove = stage.getByRole("button", { name: "Remove band" });
  await remove.evaluate(node => node.scrollIntoView({ block: "center" }));
  const before = await remove.boundingBox();
  for (let i = 0; i < 3; i++) await remove.click();
  expect(await remove.boundingBox()).toEqual(before);
  await expect(q).toBeDisabled();
  await stage.getByRole("button", { name: "Add band" }).click();
  await expect(frequency).toHaveValue("1000");
  await expect(q).toHaveValue("1");
  await expect(gain).toHaveValue("0");
});

for (const slug of ["eq-editor", "spectrum-analyzer"]) {
  test(slug + " rests between changes and repaints on a theme change", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const canvas = page.locator(".paper-scene canvas");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const before = await canvas.evaluate(async (el: HTMLCanvasElement) => {
      const tick = () => new Promise(requestAnimationFrame);
      for (let i = 0; i < 5; i++) await tick();
      const ctx = el.getContext("2d")!;
      const clear = ctx.clearRect;
      let paints = 0;
      ctx.clearRect = (...args) => { paints++; clear.apply(ctx, args); };
      for (let i = 0; i < 5; i++) await tick();
      ctx.clearRect = clear;
      return { paints, image: el.toDataURL() };
    });
    expect(before.paints).toBe(0);
    await page.getByRole("switch", { name: "Dark", exact: true }).click();
    await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement, previous) =>
      el.toDataURL() !== previous, before.image)).toBe(true);
  });
}

test("EQ high-pass follows its own cutoff, restores it and leaves the peak untouched", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./components/eq-editor/");
  await page.getByRole("switch", { name: "High-pass" }).click();
  await page.setViewportSize({ width: 320, height: 800 });
  const square = page.getByRole("slider", { name: "High-pass cutoff" });
  await square.hover();
  const box = (await square.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(box.x + 92, box.y + 22);
  expect(Number(await square.getAttribute("aria-valuenow"))).toBeGreaterThan(80);
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(square).toHaveAttribute("aria-valuenow", "80");
  // At 320 px, 215 Hz is inside Body's visible cap. Re-grabbing the
  // focused cutoff must continue the same edit until another band is chosen.
  await square.hover();
  await page.mouse.down();
  await page.mouse.move(box.x + 42, box.y + 22);
  await page.mouse.up();
  const moved = (await square.boundingBox())!;
  const first = Number(await square.getAttribute("aria-valuenow"));
  await page.mouse.move(moved.x + 22, moved.y + 22);
  await page.mouse.down();
  await page.mouse.move(moved.x + 2, moved.y + 22);
  await page.mouse.up();
  expect(Number(await square.getAttribute("aria-valuenow"))).toBeLessThan(first);
  await expect(page.getByRole("slider", { name: "Body" })).toHaveAttribute("aria-description", /^320 Hz/);
  await square.press("End");
  await expect(page.getByLabel("Cutoff", { exact: true })).toHaveValue("2000");
  await expect(page.getByLabel("Frequency", { exact: true })).toHaveValue("60");
});
