import { expect, test } from "@playwright/test";

test("split actions keep independent targets and five trailing widths", async ({page}) => {
  await page.goto("./components/split-button/");
  const stage = page.getByRole("region", {name:"Playground"});
  const main = stage.getByRole("button", {name:"Save", exact:true});
  const trigger = stage.getByRole("button", {name:"Save menu"});
  await main.click();
  await expect(stage.getByRole("status")).toHaveText("onClick() · Save");
  await expect(trigger).toHaveCSS("border-top-left-radius", "4px");
  await trigger.press("ArrowDown");
  await expect(page.getByRole("menuitem", {name:"Save a copy"})).toBeFocused();
  await expect(trigger.locator(".aq-chevron")).toHaveCSS("rotate", "180deg");
  await expect(trigger).toHaveCSS("border-top-left-radius", "20px");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", {name:"Download"})).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(stage.getByRole("status")).toHaveText('onSelect("download")');
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await stage.getByRole("switch", {name:"Disable primary"}).press("Space");
  await expect(main).toBeDisabled();
  await expect(trigger).toBeEnabled();
  const rows = page.getByRole("region", {name:"Sizes"}).getByRole("button", {name:"Save menu"});
  for (const [index, width] of [48,48,56,96,136].entries()) {
    await expect(rows.nth(index)).toHaveCSS("width", width + "px");
  }
});

test("a narrow themed menu fits, dismisses, and respects marker permissions", async ({page}) => {
  await page.setViewportSize({width:375,height:740});
  await page.goto("./components/menu/?mode=dark");
  const stage = page.getByRole("region", {name:"Playground"});
  await stage.getByRole("button", {name:"Icon trigger"}).click();
  const trigger = stage.getByRole("button", {name:"Actions"});
  await trigger.click();
  const popup = page.getByRole("menu");
  await expect(popup).toBeVisible();
  await expect(popup).toHaveCSS("animation-name", "aq-menu-enter");
  expect(await popup.evaluate(el => el.closest("[data-mode]")?.getAttribute("data-mode"))).toBe("dark");
  await expect(page.getByRole("menuitem", {name:"Archive"})).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(popup).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.emulateMedia({reducedMotion:"reduce"});
  const add = page.getByRole("button", {name:"Add marker"});
  await add.click();
  await expect(popup).toHaveCSS("animation-duration", "0s");
  await expect(page.getByRole("menuitem", {name:"Lead"})).toBeDisabled();
  await expect(page.getByRole("menuitem", {name:"Good"})).toBeEnabled();
  await page.mouse.move(3,3, {steps: 4});
  await page.mouse.click(3,3);
  await expect(popup).toHaveCount(0);
  await page.getByRole("switch", {name:"Recording"}).press("Space");
  await add.click();
  await expect(page.locator('[role="menuitem"]:disabled')).toHaveCount(8);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});
