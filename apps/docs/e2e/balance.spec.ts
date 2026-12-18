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
