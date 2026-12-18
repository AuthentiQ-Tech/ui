import { expect, test } from "@playwright/test";

test("connected corners, quarter-speed ripple and independent button sizes", async ({page, browserName}) => {
  await page.goto("./components/button-group/");
  const stage = page.getByRole("region", {name: "Playground"});
  const group = stage.getByRole("group", {name: "Tracks"});
  await expect(group).toHaveCSS("column-gap", "2px");
  const first = group.getByRole("button", {name: "Voice"});
  await expect(first).toHaveCSS("border-top-left-radius", "20px");
  await expect(first).toHaveCSS("border-top-right-radius", "8px");
  await first.hover();
  await page.mouse.down();
  await expect(first).toHaveCSS("border-top-right-radius", "4px");
  await expect(first).toHaveCSS("border-top-left-radius", "20px");
  const wave = first.locator(".aq-ripple-wave");
  expect(await wave.evaluate(el => el.getAnimations()[0]?.playbackRate)).toBe(.25);
  await page.mouse.up();
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await expect(first).toHaveCSS("border-top-right-radius", "20px");
  await stage.getByRole("button", {name: /^standard$/i}).click();
  await expect(group).toHaveCSS("column-gap", "12px");
  const rows = page.getByRole("region", {name: "Sizes"}).getByRole("group");
  await expect(rows).toHaveCount(5);
  for (const [i, height] of [32,40,56,96,136].entries()) {
    await expect(rows.nth(i)).toHaveCSS("height", height + "px");
  }
  await page.emulateMedia({reducedMotion: "reduce"});
  await expect(group).toHaveCSS("transition-duration", "0s");
  await stage.getByRole("switch", {name: "Disable middle"}).press("Space");
  await expect(group.getByRole("button", {name: "Music"})).toBeDisabled();
  await first.focus();
  // WebKit on macOS uses Option+Tab to include buttons with default keyboard settings.
  await page.keyboard.press(browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab");
  await expect(group.getByRole("button", {name: "Room"})).toBeFocused();
});

test("segmented selection stays aligned and preserves the lab monitor targets", async ({page}) => {
  await page.goto("./components/segmented-button/");
  const stage = page.getByRole("region", {name: "Playground"});
  const scope = stage.getByRole("radiogroup");
  const input = scope.getByRole("radio", {name: "Input"});
  const output = scope.getByRole("radio", {name: "Output"});
  await expect(scope).toHaveCSS("height", "40px");
  await stage.getByRole("switch", {name: "Icons"}).press("Space");
  await stage.getByRole("switch", {name: "Disable middle"}).press("Space");
  const start = await output.boundingBox();
  await input.focus();
  await page.keyboard.press("ArrowRight");
  await expect(output).toBeChecked();
  await expect(output).toBeFocused();
  await expect.poll(() => scope.evaluate(el => getComputedStyle(el, "::before").translate)).toBe("200%");
  expect(await output.boundingBox()).toEqual(start);
  await stage.getByRole("button", {name: "Multiple"}).click();
  const multi = stage.getByRole("group", {name: "Scope"});
  await multi.getByRole("button", {name: "Input"}).focus();
  await page.keyboard.press("ArrowRight");
  await expect(multi.getByRole("button", {name: "Output"})).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Space");
  await expect(multi.getByRole("button", {name: "Output"})).toHaveAttribute("aria-pressed", "false");
  const taps = page.getByRole("radiogroup", {name: "Monitor tap"});
  await expect(taps.getByRole("radio")).toHaveCount(6);
  await taps.getByRole("radio", {name: "Group"}).click();
  await expect(page.getByText('onTarget("group", "speech")')).toBeVisible();
  await taps.getByRole("radio", {name: "Channel"}).click();
  await expect(page.getByText('onTarget("channel", undefined, 1)')).toBeVisible();
});

for (const slug of ["button-group", "segmented-button"]) {
  test(slug + " confines wide groups to their scroll area", async ({page}) => {
    await page.setViewportSize({width: 375, height: 812});
    await page.goto("./components/" + slug + "/");
    await expect(page.getByRole("region", {name: "Playground"})).toBeVisible();
    if (slug === "button-group") await page.getByRole("button", {name: "XL", exact: true}).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
}
