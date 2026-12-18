import { expect, test } from "@playwright/test";

test("console dismissal removes only the selected failure", async ({page}) => {
  await page.goto("./components/banner/");
  const alerts = page.getByRole("region", {name:"Lab alerts"});
  const dismiss = alerts.getByRole("button", {name:"Dismiss"});
  await dismiss.last().press("Enter");
  await expect(dismiss).toHaveCount(1);
  await expect(alerts).toContainText("License settings");
  await alerts.getByText("Replay failures").click();
  await expect(dismiss).toHaveCount(2);
});

test("a queued export survives the full wait for Undo", async ({page}) => {
  await page.clock.install();
  await page.goto("./components/snackbar/");
  const status = page.getByRole("status");
  await expect(status).toContainText("Take saved.");
  await page.getByText("Queue export").click();
  await page.clock.fastForward(5000);
  await status.getByRole("button").press("Enter");
  await expect(status).toHaveText("Export finished.");
  await status.hover();
  await page.clock.fastForward(5000);
  await expect(status).toHaveText("Export finished.");
  await page.mouse.move(0,0);
  await page.clock.fastForward(4100);
  await expect(status).toHaveText("Save undone.");
});

for (const slug of ["banner","snackbar"]) {
  test(slug+" wraps on a narrow RTL screen without motion", async ({page}) => {
    await page.setViewportSize({width:320,height:720});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/"+slug+"/?mode=dark&contrast=high");
    const demo = page.getByRole("region",{name:"Playground"});
    for (const label of ["Long message","RTL","compact","Replay entry"]) await demo.getByText(label,{exact:true}).click();
    const status = demo.getByRole("status");
    await expect(status).toContainText("folder");
    expect(await status.evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}

test("console rolls off the oldest ID and keeps keyboard dismissal local", async ({page}) => {
  await page.goto("./components/banner/");
  const alerts = page.getByRole("region", {name:"Lab alerts"});
  for (let i = 0; i < 4; i++) await alerts.getByRole("button", {name:"Add failure"}).click();
  await expect(alerts.getByRole("status")).toHaveCount(5);
  await expect(alerts).not.toContainText("License settings");
  await alerts.getByRole("button", {name:"Dismiss alert 3"}).press("Enter");
  await expect(alerts.getByRole("button", {name:"Dismiss alert 4"})).toBeFocused();
  await expect(alerts).toContainText("Calibration could not");
  await expect(alerts).not.toContainText("Presets could not");
});

test("a focused action can change tone without moving the mark or losing focus", async ({page}) => {
  await page.goto("./components/banner/");
  const demo = page.getByRole("region", {name:"Playground"});
  const action = demo.getByRole("status").getByRole("button");
  const mark = demo.locator(".aq-banner-mark");
  const before = await mark.boundingBox();
  await action.press("Space");
  await expect(action).toHaveText("Turn off");
  await expect(action).toBeFocused();
  expect(await mark.boundingBox()).toEqual(before);
  await action.press("Space");
  await expect(action).toHaveText("Enable");
});

test("the next message stays under the pointer and a new timed action waits for both releases", async ({page}) => {
  await page.clock.install();
  await page.goto("./components/snackbar/");
  const demo = page.getByRole("region", {name:"Playground"});
  const status = demo.getByRole("status");
  await demo.getByText("Queue export").click();
  await status.getByRole("button").click();
  await page.clock.fastForward(5000);
  await expect(status).toHaveText("Export finished.");
  await demo.getByText("Timed", {exact:true}).click();
  const undo = status.getByRole("button");
  await undo.focus();
  await undo.hover();
  await page.mouse.move(0, 0);
  await page.clock.fastForward(5000);
  await expect(undo).toBeFocused();
  await undo.press("Tab");
  await page.clock.fastForward(4100);
  await expect(status).toBeEmpty();
});
