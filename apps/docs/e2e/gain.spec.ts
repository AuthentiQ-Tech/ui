import { expect, test } from "@playwright/test";

for (const slug of ["fader", "knob"]) {
  test(slug + " previews, cancels, recovers and commits one edit", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const host = page.getByRole("group", { name: "Channel", exact: true });
    const slider = host.getByRole("slider");
    const initial = slug === "fader" ? "-6" : "3.2";
    await expect(slider).toHaveAttribute("aria-valuenow", initial);
    await slider.hover();
    await page.keyboard.down("Shift");
    await page.mouse.down();
    const box = (await slider.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 - 32);
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "-5" : "5");
    await page.keyboard.press("Escape");
    await page.mouse.up();
    await page.keyboard.up("Shift");
    await expect(slider).toHaveAttribute("aria-valuenow", initial);
    await expect(host).toContainText("Commits · 0");
    await slider.hover();
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y - 50);
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuetext", "24 dB");
    await expect(host).toContainText("Commits · 1");
    await slider.press("ArrowDown");
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "23.5" : "23.9");
    await page.getByRole("button", { name: "Missing value" }).click();
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
    await slider.hover();
    await page.keyboard.down("Shift");
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 - 32);
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "1" : "1.8");
    await page.keyboard.up("Shift");
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "1" : "1.8");
    await expect(host).toContainText("Commits · 1");
    await page.getByRole("switch", { name: "Disabled" }).click();
    await expect(slider).toHaveAttribute("aria-disabled", "true");
  });
}

test("the strip cap stays inside its target without moving Pan", async ({ page }) => {
  await page.goto("./components/channel-strip/");
  const fader = page.getByRole("slider", { name: "Pulpit fader" });
  const pan = page.getByRole("slider", { name: "Pulpit pan" });
  await fader.focus();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const before = await pan.boundingBox();
  for (const key of ["Home", "End"]) {
    await fader.press(key);
    const rail = (await fader.boundingBox())!;
    const cap = (await fader.locator("[data-cap]").boundingBox())!;
    expect(cap.y - rail.y).toBeCloseTo(key === "Home" ? rail.height - cap.height : 0);
    expect(await pan.boundingBox()).toEqual(before);
  }
});
