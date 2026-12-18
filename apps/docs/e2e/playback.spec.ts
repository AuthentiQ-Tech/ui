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
    await expect(action).toHaveAccessibleName(active ? "Stop recording" : "Record");
    await expect(action).not.toHaveAttribute("aria-pressed");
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

test("stop rejection and disconnect keep a confirmed take until retry succeeds", async ({page}) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/record-controls/");
  const stage = page.getByRole("region",{name:"Playground"});
  const action = stage.getByRole("group",{name:"Take"}).getByRole("button");
  const toggle = (name:string) => stage.getByRole("switch",{name,exact:true}).press("Space");
  await toggle("Arm channels");
  await expect(action).toBeDisabled();
  await toggle("Arm channels");
  await toggle("Reject next request");
  await action.press("Space");
  await expect(action).toHaveAccessibleName("Stop recording");
  await toggle("Reject next request");
  await action.press("Space");
  await expect(stage.getByText("Stop failed · Retry")).toBeInViewport({ratio:1});
  await expect(action).toBeFocused();
  await expect(action).toHaveAccessibleName("Stop recording");
  await action.press("Space");
  await expect(action).toHaveAttribute("aria-disabled","true");
  await toggle("Offline");
  await expect(action).toBeDisabled();
  await toggle("Offline");
  // Wait past the original reply. A stale timer would silently end the take.
  await page.waitForTimeout(950);
  await expect(action).toHaveAccessibleName("Stop recording");
  await expect(stage.getByRole("group",{name:"Take"}).getByText("Recording",{exact:true}).filter({visible:true})).toBeVisible();
  await action.press("Space");
  await expect(action).toHaveAccessibleName("Record");
});

test("playback and cue groups wrap together and live input keeps the Play target",async ({page}) => {
  await page.goto("./components/transport/");
  await page.evaluate(() => document.fonts.ready);
  const stage = page.getByRole("region",{name:"Playground"});
  const play = stage.getByRole("button",{name:"Play",exact:true});
  const live = stage.getByRole("switch",{name:"Live input"});
  for (const compact of [false,true]) {
    if (compact) await stage.getByRole("switch",{name:"Compact"}).click();
    for (const width of [320,compact ? 391 : 411,compact ? 392 : 412]) {
      await page.setViewportSize({width,height:800});
      const coords = () => play.evaluate(el => {
        const box = el.getBoundingClientRect();
        return [box.left,box.top-document.querySelector("main")!.getBoundingClientRect().top];
      });
      const rows = await stage.getByRole("button").evaluateAll(nodes => nodes.map(n=>n.getBoundingClientRect().top));
      expect(rows.slice(0,3)).toEqual(Array(3).fill(rows[0]));
      expect(rows.slice(3)).toEqual(Array(3).fill(rows[3]));
      const before = await coords();
      await live.press("Space");
      expect(await coords()).toEqual(before);
      await live.press("Space");
      expect(await coords()).toEqual(before);
    }
  }
});

test("the file clock loops at the endpoint and stops at the end without Loop", async ({page}) => {
  await page.clock.install({time:new Date("2026-01-01T00:00:00Z")});
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  await page.goto("./components/transport/");
  const stage = page.getByRole("region",{name:"Playground"});
  const press = (name:string) => stage.getByRole("button",{name,exact:true}).press("Space");
  await press("Seek forward");
  await press("Seek forward");
  await press("Loop");
  await press("Play");
  for (const loop of [true,false]) {
    for (let i=16;i<=20;i++) {
      await page.clock.fastForward(1000);
      const expected = i < 20 ? "Playing · " + i : loop ? "Playing · 0" : "Paused · 20";
      await expect(stage.getByText(expected + " / 20 s",{exact:true})).toBeVisible();
    }
    if (loop) {
      await press("Loop");
      for (let i=0;i<3;i++) await press("Seek forward");
    }
  }
});

for (const slug of ["transport","record-controls"]) {
  test(slug + " confirms remote switches beside keyboard focus on a short screen", async ({page}) => {
    await page.setViewportSize({width:320,height:300});
    await page.goto("./components/"+slug+"/");
    const stage = page.getByRole("region",{name:"Playground"});
    const live = stage.getByRole("switch",{name:"Live input"});
    const offline = stage.getByRole("switch",{name:"Offline"});
    await stage.getByRole("switch",{name:"Compact"}).press("Space");
    await live.press("Space");
    await expect(live).toBeFocused();
    await expect(live).toBeInViewport({ratio:1});
    const summary = stage.getByText(slug==="transport" ? "Live · Playback only" : "File · Recording locked");
    await expect(summary).toBeInViewport({ratio:1});
    await offline.press("Space");
    await expect(offline).toBeFocused();
    await expect(offline).toBeInViewport({ratio:1});
    await expect(stage.getByText(/· Controls locked$/)).toBeInViewport({ratio:1});
    await offline.press("Space");
    await expect(summary).toBeInViewport({ratio:1});
  });
}
