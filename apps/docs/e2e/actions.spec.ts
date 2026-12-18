import { expect, test } from "@playwright/test";

for (const slug of ["button", "icon-button"]) {
  test(`${slug} geometry, motion, toggle and keyboard`, async ({ page }) => {
    await page.goto(`./components/${slug}/`);
    const playground = page.getByRole("region", { name: "Playground" });
    const target = playground.getByRole("button", { name: "Favorite" });
    const sheet = playground.locator(".aq-paper");
    await expect(sheet).toHaveCSS("border-top-width", "0px");
    await expect(page.locator("[data-frame]")).toHaveCount(8);
    const variants = page.getByRole("region", { name: "Variants" }).getByRole("button");
    await expect(variants).toHaveCount(slug === "button" ? 5 : 4);
    const sizes = page.getByRole("region", { name: "Sizes" }).getByRole("button");
    for (const [i, height] of [32, 40, 56, 96, 136].entries()) {
      await expect(sizes.nth(i)).toHaveCSS("height", height + "px");
      await expect(sizes.nth(i)).toHaveCSS("border-top-left-radius", height / 2 + "px");
    }
    await playground.getByRole("button", { name: "Filled" }).click();
    const width = (await target.boundingBox())?.width;
    await playground.getByRole("button", { name: "Outlined" }).click();
    expect((await target.boundingBox())?.width).toBe(width);
    await playground.getByRole("button", { name: "Filled" }).click();
    await target.hover();
    await page.mouse.down();
    await expect(target.locator('[data-slot="ripple"] > span')).toHaveCount(1);
    await expect(target).toHaveCSS("border-top-left-radius", "12px");
    await page.mouse.up();
    await expect(target).toHaveCSS("border-top-left-radius", "28px");
    await playground.getByRole("switch", { name: "Toggle" }).press("Space");
    await expect(target).toHaveAttribute("aria-pressed", "false");
    await target.press("Space");
    await expect(target).toHaveAttribute("aria-pressed", "true");
    await expect(target).toHaveCSS("border-top-left-radius", "16px");
    await expect(target).toHaveCSS("outline-style", "solid");
    await expect.poll(() => target.evaluate(el => getComputedStyle(el).backgroundColor ===
      getComputedStyle(document.querySelector('[data-frame="Enabled"] button')!).backgroundColor)).toBe(true);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(target).toHaveCSS("transition-duration", /^0m?s(, 0m?s)*$/);
    await playground.getByRole("switch", { name: "Disabled" }).press("Space");
    await expect(target).toBeDisabled();
    await expect(target).toHaveCSS("background-color", await page.locator('[data-frame="Disabled"] button').evaluate(el => getComputedStyle(el).backgroundColor));
    await page.setViewportSize({ width: 375, height: 812 });
    await playground.getByRole("button", { name: "XL" }).click();
    await expect(target).toHaveCSS("height", "136px");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
}
