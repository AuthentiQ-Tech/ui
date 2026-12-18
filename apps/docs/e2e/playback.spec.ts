import { expect, test } from "@playwright/test";

test("live take keeps focus and the confirmed state through rejection and stop", async ({ page, browserName }) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/record-controls/");
  const stage = page.getByRole("region", {name:"Playground"});
  const take = stage.getByRole("group", {name:"Take"});
  const action = take.getByRole("button");
  const next = stage.getByRole("switch", {name:"Live input"});
  await stage.getByRole("button", {name:"Play"}).press("Space");
  if (browserName === "webkit") await action.focus();
  else await page.keyboard.press("Tab");
  await expect(action).toBeFocused();
  await expect(action).toHaveCSS("transition-property","border-radius");
  const y = () => next.evaluate(el => el.getBoundingClientRect().top - document.querySelector("main")!.getBoundingClientRect().top);
  const before = await y();
  for (const [result, active] of [["Rejected · Try again",false],["service · 24-bit",true],["2 channels armed",false]] as const) {
    await page.keyboard.press("Space");
    await expect(action).toHaveAttribute("aria-disabled","true");
    await page.keyboard.press("Space");
    await expect(stage.getByText(result)).toBeInViewport({ratio:1});
    await expect(action).toBeFocused();
    await expect(action).toHaveAttribute("aria-pressed",String(active));
    await expect(stage.getByRole("button",{name:"Pause"})).toHaveCount(1);
    expect(await y()).toBe(before);
  }
  await next.click();
  await expect(stage.getByText("Select live input")).toBeVisible();
  await expect(action).toBeDisabled();
  await next.click();
  await expect(action).toBeEnabled();
});

test("file cues clamp, reverse and wrap without moving the next row", async ({ page }) => {
  await page.goto("./components/transport/");
  const group = page.getByRole("group",{name:"Session transport"});
  const press = (name:string) => group.getByRole("button",{name,exact:true}).press("Space");
  for (const compact of [false,true]) {
    if (compact) await page.getByRole("switch",{name:"Compact"}).click();
    const width = compact ? 280 : 300;
    for (const w of [width-1,width,width+1]) {
      await page.setViewportSize({width:w+112,height:600});
      const size = await group.boundingBox();
      expect(size?.height).toBe(w < width ? compact ? 88 : 92 : 40);
      await press("Play");
      await expect(group.getByRole("button",{name:"Pause"})).toHaveCSS("transition-property","border-radius");
      await press("Pause");
      expect((await group.boundingBox())?.height).toBe(size?.height);
    }
  }
  await press("Skip start");
  await press("Seek back");
  await expect(page.getByText("Paused · 0 / 20 s")).toBeVisible();
  for(let i=0;i<5;i++) await press("Seek forward");
  await expect(page.getByText("Paused · 20 / 20 s")).toBeVisible();
  await press("Loop");
  await expect(group.getByRole("button",{name:"Loop"})).toHaveAttribute("aria-pressed","true");
  await press("Stop");
  await expect(page.getByText("Paused · 0 / 20 s")).toBeVisible();
  await page.getByRole("switch",{name:"Live input"}).click();
  await expect(group.getByRole("button")).toHaveCount(1);
  await page.getByRole("switch",{name:"Offline"}).click();
  await expect(group.getByRole("button")).toBeDisabled();
});

test("showcase preserves the channel bank through independent playback and take changes", async ({page}) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./showcase/");
  const take = page.getByRole("group",{name:"Take"});
  await expect(take).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const bankTop = () => take.evaluate(el => el.parentElement!.nextElementSibling!.getBoundingClientRect().top - el.getBoundingClientRect().top);
  const before = await bankTop();
  for (const name of ["Play","Record","Pause","Stop recording"]) {
    await page.getByRole("button",{name,exact:true}).press("Space");
    expect(await bankTop()).toBe(before);
  }
});
