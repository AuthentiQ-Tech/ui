import { expect, test } from "@playwright/test";

test("bounded ripple follows contact, keyboard, cancellation and motion preference", async ({page}) => {
  await page.goto("./components/ripple/");
  const target = page.getByRole("button", {name: "Press anywhere"});
  const wave = target.locator(".aq-ripple-wave");
  await expect(page.getByRole("switch", {name: "Slow ripple"})).toBeChecked();
  await page.getByRole("button", {name: "From left edge"}).click();
  await expect(wave).toHaveCount(1);
  const origin = () => wave.evaluate(el => {
    const {left, width} = getComputedStyle(el);
    return (parseFloat(left) + parseFloat(width) / 2) / el.parentElement!.clientWidth;
  });
  expect(await origin()).toBeCloseTo(.12, 2);
  expect(await wave.evaluate(el => el.getAnimations()[0]?.playbackRate)).toBe(.25);
  await expect(wave).toHaveCount(0);
  await target.focus();
  await page.keyboard.down("Space");
  await expect(wave).toHaveCount(1);
  expect(await origin()).toBeCloseTo(.5, 2);
  await page.keyboard.up("Space");
  await expect(wave).toHaveCount(0);
  await target.hover();
  await page.mouse.down();
  await expect(wave).toHaveCount(1);
  await page.mouse.move(0, 0);
  await expect(wave).toHaveCount(0);
  await page.mouse.up();
  await page.getByRole("button", {name: "Replay ripple"}).click();
  await expect(wave).toHaveCount(1);
  await page.emulateMedia({reducedMotion: "reduce"});
  await expect(wave).toHaveCount(0);
  await target.press("Enter");
  await expect(wave).toHaveCount(0);
});

test("FAB matrix, lift, size, disabled and reduced motion", async ({page}) => {
  await page.goto("./components/fab/");
  const matrix = page.getByRole("region", {name: "All FAB combinations"}).getByRole("button");
  await expect(matrix).toHaveCount(12);
  for (const [i, [side, glyph]] of [[40,24], [56,24], [80,28], [96,36]].entries()) {
    await expect(matrix.nth(i)).toHaveCSS("width", side + "px");
    await expect(matrix.nth(i).locator("svg")).toHaveCSS("width", glyph + "px");
  }
  const target = page.getByRole("button", {name: "Add track"});
  await target.hover();
  await expect(target).toHaveCSS("translate", "0px -2px");
  await page.mouse.down();
  await expect(target.locator(".aq-ripple-wave")).toHaveCount(1);
  await page.mouse.up();
  await matrix.last().click();
  await expect(target).toHaveCSS("width", "96px");
  await page.emulateMedia({reducedMotion: "reduce"});
  await target.hover();
  await expect(target).toHaveCSS("translate", "none");
  await page.getByRole("switch", {name: "Disabled"}).press("Space");
  await expect(target).toBeDisabled();
  await expect(target).toHaveCSS("box-shadow", "none");
  await expect(page.getByRole("button", {name: "Replay ripple"})).toBeDisabled();
});

for (const slug of ["fab", "ripple"]) {
  test(slug + " fits a phone", async ({ page }) => {
    await page.setViewportSize({width: 375, height: 812});
    await page.goto("./components/" + slug + "/");
    await expect(page.getByRole("region", {name: "Playground"})).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
}
