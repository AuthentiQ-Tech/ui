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
  const saved = page.getByText(/^Last commit/);
  await low.press("End");
  await body.focus();
  await expect(body).toHaveAttribute("data-selected", "true");
  await expect(saved).toHaveText("Last commit · -4.0 dB");
  await low.focus();
  await expect(saved).toHaveText("Last commit · 12.0 dB");
  await page.getByRole("switch", { name: "Quarter speed" }).click();
  await low.press("ArrowDown");
  await expect(stage.locator(".aq-reading-slot")).toHaveText("11.0 dB");
  await expect(stage.locator('[data-roll="down"]')).toHaveCount(1);
  await stage.getByRole("button").click();
  await body.focus();
  await expect(saved).toHaveText("Last commit · 4.0 dB");
});

test("the EQ stroke stays within each neighboring pair of gains", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./components/eq-editor/");
  const stage = page.locator(".paper-scene");
  await stage.getByLabel("Low", { exact: true }).press("End");
  await stage.getByLabel("Body", { exact: true }).press("Home");
  const result = await stage.evaluate(el => {
    const canvas = el.querySelector("canvas")!;
    const { width, height } = canvas;
    const pixels = canvas.getContext("2d")!.getImageData(0, 0, width, height).data;
    const box = canvas.getBoundingClientRect();
    const handles = [...el.querySelectorAll('[role="slider"]')].map(handle => {
      const r = handle.getBoundingClientRect();
      return [(r.x + r.width / 2 - box.x) * width / box.width, (r.y + r.height / 2 - box.y) * height / box.height];
    });
    const points = [[0, height / 2], ...handles, [width, height / 2]];
    let overshoot = 0;
    let ink = 0;
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1]!;
      const [x2, y2] = points[i]!;
      for (let x = Math.ceil(x1!); x < x2!; x++) {
        for (let y = 0; y < height; y++) {
          if (pixels[4 * (y * width + x) + 3]! < 128) continue;
          ink++;
          overshoot = Math.max(overshoot, Math.min(y1!, y2!) - (y + 0.5), y + 0.5 - Math.max(y1!, y2!));
        }
      }
    }
    return { ink, width, overshoot };
  });
  expect(result.ink).toBeGreaterThan(result.width);
  expect(result.overshoot).toBeLessThanOrEqual(2);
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
