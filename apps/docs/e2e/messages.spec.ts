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
