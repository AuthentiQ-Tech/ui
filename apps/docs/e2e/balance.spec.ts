import { expect, test } from "@playwright/test";

for (const pan of [true, false]) {
  const slug = pan ? "pan" : "value-scrub-field";
  test(slug + " resets once and ignores disabled input", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const stage = page.locator(".paper-scene");
    const slider = stage.getByRole("slider");
    await (pan ? slider.locator("[data-cap]") : slider).dblclick();
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
    await expect(stage.getByText("Commits · 1")).toBeVisible();
    await page.getByRole("switch", { name: "Disabled" }).click();
    await expect(slider).toHaveAttribute("tabindex", "-1");
    await slider.dispatchEvent("keydown", { key: "ArrowLeft" });
    await expect(stage.getByText("Commits · 1")).toBeVisible();
  });

  test(slug + " keeps the saved value and tenth commit on one stable line", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 840 });
    await page.goto("./components/" + slug + "/");
    await page.getByText("Long label").click();
    const stage = page.locator(".paper-scene");
    const slider = stage.getByRole("slider");
    const counter = stage.getByText(/^Commits · /);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (let i = 0; i < 9; i++) await slider.press(i % 2 ? "End" : "Home");
    await expect(counter).toHaveText("Commits · 9");
    const before = (await counter.boundingBox())!;
    await slider.press("End");
    await expect(counter).toHaveText("Commits · 10");
    expect(await counter.boundingBox()).toEqual(before);
    expect((await stage.locator("[data-value-host] bdi").boundingBox())!.y).toBe(before.y);
  });

  test(slug + " separates fine preview, cancellation, recall and keyboard commit", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 840 });
    await page.goto("./components/" + slug + "/");
    const stage = page.locator(".paper-scene");
    const slider = stage.getByRole("slider");
    await page.getByText("Load missing value").click();
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
    await slider.hover();
    const box = (await slider.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.keyboard.down("Shift");
    await page.mouse.down();
    await page.mouse.move(x - box.width / 2, y);
    await page.keyboard.up("Shift");
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuenow", pan ? "-0.1" : "-3");
    await expect(stage.getByText("Commits · 1")).toBeVisible();
    await slider.hover();
    await page.mouse.down();
    await page.mouse.move(x + box.width / 3, y);
    expect(Number(await slider.getAttribute("aria-valuenow"))).toBeGreaterThanOrEqual(0);
    await page.keyboard.press("Escape");
    expect(await slider.locator("[data-roll]").count()).toBe(0);
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuenow", pan ? "-0.1" : "-3");
    await expect(stage.getByText("Commits · 1")).toBeVisible();
    await page.getByText("Quarter speed").click();
    const recall = page.getByRole("button", { name: pan ? "Recall pan" : "Recall threshold" });
    await recall.click();
    await recall.click();
    await slider.press("ArrowRight");
    await expect(slider).toHaveAttribute("aria-valuenow", pan ? "-0.74" : "-5.9");
    await expect(stage.getByText("Commits · 2")).toBeVisible();
    if (pan) expect(await slider.locator("[data-cap]").evaluate(el => parseFloat(el.style.left))).toBeCloseTo(13);
    await slider.click({ modifiers: ["Alt"] });
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
    await expect(stage.getByText("Commits · 3")).toBeVisible();
  });
}

test("one step either side of center preserves Pan clearance and precision", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./components/pan/");
  const stage = page.locator(".paper-scene");
  const slider = stage.getByRole("slider");
  await page.getByRole("button", { name: "Center", exact: true }).click();
  for (const [key, display] of [["ArrowRight", "+0.01"], ["ArrowLeft", "0.00"], ["ArrowLeft", "−0.01"]] as const) {
    await slider.press(key);
    await expect(stage.locator(".aq-reading-slot")).toHaveText(display);
    const gaps = await slider.evaluate(el => {
      const handle = el.querySelector(".aq-handle")!.getBoundingClientRect();
      const center = handle.x + handle.width / 2;
      return [...el.querySelectorAll(".aq-track")].map(track => track.getBoundingClientRect())
        .filter(rect => rect.width > 0)
        .map(rect => Math.max(rect.left - center, center - rect.right));
    });
    expect(gaps).toHaveLength(2);
    for (const gap of gaps) expect(gap).toBeCloseTo(8, 1);
  }
});

test("a double press that started on the Pan rail seeks without a second reset edit", async ({ page }) => {
  await page.goto("./components/pan/");
  const stage = page.locator(".paper-scene");
  const slider = stage.getByRole("slider");
  await slider.dblclick({ position: { x: 30, y: 22 } });
  await expect(stage.getByText("Commits · 1")).toBeVisible();
  expect(Number(await slider.getAttribute("aria-valuenow"))).toBeLessThan(0);
});

for (const slug of ["pan", "value-scrub-field"]) {
  test(slug + " reverses on the first move back from a captured limit", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("./components/" + slug + "/");
    const stage = page.locator(".paper-scene");
    const slider = stage.getByRole("slider");
    await slider.press("End");
    const target = slug === "pan" ? slider.locator("[data-cap]") : slider;
    await target.hover();
    const box = (await target.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.down();
    await page.mouse.move(x + 50, y);
    await page.mouse.move(x + 40, y);
    expect(Number(await slider.getAttribute("aria-valuenow"))).toBeLessThan(slug === "pan" ? 1 : 0);
    await page.keyboard.press("Escape");
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "pan" ? "1" : "0");
    await expect(stage.locator("[data-roll]")).toHaveCount(0);
    await expect(stage.getByText("Commits · 1")).toBeVisible();
  });
}

for (const slug of ["pan", "value-scrub-field"]) {
  test(slug + " sends exact steps and ignores extra keys at a limit", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const stage = page.locator(".paper-scene");
    const slider = stage.getByRole("slider");
    await slider.press("End");
    await slider.press("ArrowLeft");
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "pan" ? "0.99" : "-0.1");
    for (const key of ["ArrowRight", "ArrowRight", "PageUp", "End"]) await slider.press(key);
    await expect(stage.getByText("Commits · 3")).toBeVisible();
    for (const key of ["Home", "Home", "ArrowLeft", "PageDown"]) await slider.press(key);
    await expect(stage.getByText("Commits · 4")).toBeVisible();
  });
}
