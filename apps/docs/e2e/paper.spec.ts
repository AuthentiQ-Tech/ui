import { expect, test } from "@playwright/test";

test("paper responds to keyboard, contrast and reduced motion", async ({ page }) => {
  await page.goto("./foundations/paper/?motion=standard");
  const sheet = page.locator(".aq-paper");
  await expect(sheet).toHaveCSS("backdrop-filter", "blur(18px)");
  await page.getByRole("radio", { name: "Paper" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(sheet).toHaveCSS("backdrop-filter", "none");
  await page.keyboard.press("ArrowLeft");
  await expect(sheet).toHaveCSS("backdrop-filter", "blur(18px)");
  const contrast = page.getByRole("switch", { name: "High contrast" });
  await contrast.press("Space");
  await expect(contrast).toBeChecked();
  await expect(sheet).toHaveCSS("backdrop-filter", "none");
  await expect(sheet).toHaveCSS("box-shadow", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(sheet).toHaveCSS("transition-duration", /^0m?s(, 0m?s)*$/);
  await page.getByRole("button", { name: "Lower" }).click();
  await expect(sheet).toHaveCSS("transform", "none");
  await page.setViewportSize({width: 375, height: 812});
  await page.getByRole("button", { name: "Select" }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("the visual reference opens at the live examples", async ({page})=>{
  await page.goto("./foundations/paper/#visual-reference");
  const reference = page.locator("#visual-reference");
  await expect(reference.getByRole("heading", {name:"Visual reference"})).toBeInViewport();
  await reference.getByText("Arm track").click();
  await expect(reference.getByRole("checkbox", {name:"Arm track"})).not.toBeChecked();
  await reference.getByRole("radio", {name:"Mono"}).click();
  await expect(reference.getByRole("radio", {name:"Mono"})).toBeChecked();
});
