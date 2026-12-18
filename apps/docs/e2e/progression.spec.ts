import { expect, test } from "@playwright/test";

test("slider endpoints, orientation, live feedback and reset", async ({page}) => {
  await page.goto("./components/slider/");
  const stage = page.getByRole("region", {name:"Playground"});
  await stage.getByText("range", {exact:true}).click();
  const low = stage.getByRole("slider", {name:/minimum/});
  const high = stage.getByRole("slider", {name:/maximum/});
  await low.press("ArrowRight");
  await page.keyboard.press("Tab");
  await expect(high).toBeFocused();
  await high.press("Home");
  await expect(high).toHaveAttribute("aria-valuenow","25");
  await high.press("End");
  await stage.getByText("vertical", {exact:true}).click();
  await expect(high).toHaveAttribute("aria-orientation","vertical");
  await expect(high).toHaveCSS("width","44px");
  const monitor = page.getByRole("slider",{name:"Monitor level"});
  await monitor.press("ArrowRight");
  await expect(page.getByText("Live -19.5 dB · Committed -19.5 dB")).toBeVisible();
  await monitor.hover();
  await page.mouse.down();
  await expect(monitor).toHaveAttribute("data-dragging","true");
  await expect(page.getByText("Live -24 dB · Committed -19.5 dB")).toBeVisible();
  await page.mouse.up();
  await expect(page.getByText("Live -24 dB · Committed -24 dB")).toBeVisible();
  await monitor.click({modifiers:["Alt"]});
  await expect(monitor).toHaveAttribute("aria-valuenow","-20");
  await page.getByText("Replay press").click();
  await expect(monitor.locator(".aq-value")).toHaveCSS("opacity","1");
});

test("stepper skips locked steps and keeps current on replay", async ({page}) => {
  await page.goto("./components/stepper/");
  const setup = page.getByRole("group",{name:"Setup",exact:true});
  await page.getByText("Disable Roles").click();
  await expect(setup.getByText("Roles").locator("..")).toBeDisabled();
  await setup.getByRole("button",{name:"Device"}).press("Space");
  await expect(setup.locator("[aria-current]")).toHaveText(/Device/);
  await page.getByText("Replay transition").click();
  await expect(setup.locator("[aria-current]")).toHaveText(/Name/);
  await page.getByText("Next",{exact:true}).click();
  await expect(page.getByText("Target · 6 of 8")).toBeVisible();
});

for (const slug of ["slider","stepper"]) test(slug + " direct load and compact layout", async ({page}, info) => {
  await page.goto("./components/" + slug + "/");
  await expect(page.locator("h1")).toHaveText(new RegExp(slug,"i"));
  if (info.project.name === "chromium") {
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
    await page.screenshot({path:info.outputPath(slug+".png"), fullPage:true, animations:"disabled"});
  }
  await page.setViewportSize({width:320,height:800});
  await page.emulateMedia({reducedMotion:"reduce"});
  for (const label of ["Dark","High contrast","Herald Mix theme","compact",slug === "slider" ? "vertical" : "Long labels"])
    await page.getByText(label,{exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await expect(page.locator(".aq-disc, .aq-handle").first()).toHaveCSS("transition-duration",/^0s(, 0s)*$/);
});
