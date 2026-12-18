import { expect, test } from "@playwright/test";

test("loss clears only Stream's current measurements and never rewrites its history", async ({page}) => {
  await page.setViewportSize({width:320, height:740});
  await page.goto("./components/bus-section/");
  const study = page.getByRole("region", {name:"Broadcast telemetry"});
  const stream = study.getByRole("region", {name:"Stream", exact:true});
  const radio = study.getByRole("region", {name:"Radio", exact:true});
  const drop = study.getByRole("switch", {name:"Drop Stream"});
  const run = study.getByRole("switch", {name:"Run Stream"});
  const trace = stream.getByRole("img").locator("path");
  await page.evaluate(() => document.fonts.ready);
  await drop.evaluate(el => el.scrollIntoView({block:"end"}));
  await expect(stream.getByText(/dBTP/)).not.toBeInViewport();
  await drop.press("Space");
  await expect(drop).toBeFocused();
  await expect(drop).toBeInViewport({ratio:1});
  await expect(stream.getByText("No signal")).toBeInViewport({ratio:1});
  await expect(stream.getByText("100 ms")).toBeVisible();
  await expect(stream.getByText(/dBTP/)).toHaveCount(0);
  await expect(radio.getByText(/dBTP/)).toHaveCount(1);
  const before = await trace.getAttribute("d");
  const y = () => radio.evaluate(el => el.getBoundingClientRect().top - el.closest("section[aria-label='Broadcast telemetry']")!.getBoundingClientRect().top);
  const top = await y();
  await drop.press("Space");
  await expect(stream.getByText(/dBTP/)).toHaveCount(1);
  expect(await trace.getAttribute("d")).toBe(before);
  await run.press("Space");
  await expect.poll(() => trace.getAttribute("d")).not.toBe(before);
  await drop.press("Space");
  await expect(stream.getByText("No signal")).toBeVisible();
  expect(await y()).toBe(top);
  await expect(radio.getByText("2000 ms")).toBeVisible();
});

test("monitor mute reverses without moving the calibration action or switching sources", async ({page}) => {
  await page.goto("./components/monitor-controls/");
  const stage = page.locator(".paper-scene");
  const mute = stage.getByRole("button",{name:"Mute monitor",exact:true});
  const action = stage.getByRole("button",{name:"Calibrate"});
  const radio = stage.getByRole("button",{name:"Radio",exact:true});
  await page.evaluate(() => document.fonts.ready);
  await radio.press("Space");
  for (const compact of [false,true]) {
    if (compact) await page.getByRole("switch",{name:"Compact"}).click();
    const wrap = compact ? 371 : 379;
    for (const width of [wrap-1,wrap,320]) {
      await page.setViewportSize({width,height:900});
      await stage.scrollIntoViewIfNeeded();
      const before = await action.boundingBox();
      const glyph = mute.locator("svg").first();
      const origin = await glyph.boundingBox();
      const wave = mute.locator('[data-part="near"]');
      const rest = await wave.getAttribute("d");
      await mute.press("Space");
      await expect(mute).toHaveAttribute("aria-pressed","true");
      await expect(wave).not.toHaveAttribute("d",rest!);
      await mute.press("Space");
      await expect(wave).toHaveAttribute("d",rest!);
      await expect(mute).toBeFocused();
      await expect(radio).toHaveAttribute("aria-pressed","true");
      expect(await action.boundingBox()).toEqual(before);
      expect(await glyph.boundingBox()).toEqual(origin);
    }
  }
});

test("the monitor card previews locally, cancels and commits on release", async ({page}) => {
  await page.setViewportSize({width:320, height:300});
  await page.goto("./components/monitor-controls/");
  const field = page.getByRole("group",{name:"Card level"}).getByRole("slider");
  const saved = page.getByText(/^Card saved/);
  await field.evaluate(el => el.scrollIntoView({block:"center"}));
  const box = (await field.boundingBox())!;
  const before = await saved.boundingBox();
  for (const cancel of [true,false]) {
    await page.mouse.move(box.x+25,box.y+20);
    await page.mouse.down();
    await page.mouse.move(box.x+51,box.y+20);
    await expect(field).not.toHaveAttribute("aria-valuenow","-20");
    const next = Number(await field.getAttribute("aria-valuenow"));
    await expect(saved).toHaveText("Card saved -20.0 dB");
    if (cancel) await page.keyboard.press("Escape");
    await page.mouse.up();
    await expect(field).toHaveAttribute("aria-valuenow",cancel ? "-20" : String(next));
    await expect(saved).toHaveText("Card saved " + (cancel ? "-20.0" : next.toFixed(1)) + " dB");
    expect(await saved.boundingBox()).toEqual(before);
  }
});
