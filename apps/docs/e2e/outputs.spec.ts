import { expect, test } from "@playwright/test";

test.use({viewport:{width:320, height:800}, reducedMotion:"reduce"});

test("one-frame overload survives Stream loss until reset", async ({page}) => {
  await page.goto("./components/bus-section/");
  const stage = page.locator(".paper-scene");
  const stream = stage.getByRole("meter", {name:"Stream"});
  const radio = stage.getByRole("meter", {name:"Radio"});
  const reset = stage.getByRole("button", {name:"Reset clip"});
  await stage.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  const top = async () => reset.evaluate(el => el.getBoundingClientRect().top);
  const y = await top();
  await stage.getByRole("button",{name:"Clip",exact:true}).press("Space");
  await expect(stream).toHaveAttribute("aria-valuetext", /clip latched/);
  await stream.click();
  // Wait for any click-driven canvas repaint before checking the latch.
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  expect(await stream.getAttribute("aria-valuetext")).toContain("clip latched");
  await stage.getByRole("switch",{name:"Loss"}).click();
  await expect(stream).toHaveAttribute("aria-valuetext","No signal, clip latched");
  await expect(radio).toHaveAttribute("aria-valuetext","-24 dBFS");
  expect(await top()).toBe(y);
  await reset.press("Enter");
  await expect(stream).toHaveAttribute("aria-valuetext","No signal");
  await stage.getByRole("switch",{name:"Loss"}).click();
  await expect(stream).toHaveAttribute("aria-valuetext","-18 dBFS");
  expect(await top()).toBe(y);
});

test("loss during preview preserves the tap, focus and saved level", async ({page}) => {
  await page.goto("./components/monitor-controls/");
  await page.getByRole("switch",{name:"Compact"}).click();
  const stage = page.locator(".paper-scene");
  const radio = stage.getByRole("button",{name:"Radio"});
  const field = stage.getByRole("slider");
  const loss = stage.getByRole("switch",{name:"Loss"});
  const calibrate = stage.getByRole("button",{name:"Calibrate"});
  await stage.scrollIntoViewIfNeeded();
  await stage.getByRole("switch",{name:"Live"}).click();
  await radio.press("Space");
  await page.keyboard.press("Tab");
  const box = (await field.boundingBox())!;
  const y = (await calibrate.boundingBox())!.y;
  await page.mouse.move(box.x+30,box.y+20);
  await page.mouse.down();
  await page.mouse.move(box.x+95,box.y+20);
  await expect(field).not.toHaveAttribute("aria-valuenow","-20");
  // A second input interrupts telemetry while the pointer remains captured.
  await loss.evaluate(el => (el as HTMLElement).click());
  await expect(stage.getByText("No signal")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await loss.evaluate(el => (el as HTMLElement).click());
  await expect(stage.getByText("No signal")).toHaveCount(0);
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute("aria-valuenow","-20");
  await expect(radio).toHaveAttribute("aria-pressed","true");
  await expect(stage.getByText("Saved -20.0 dB")).toBeVisible();
  expect((await calibrate.boundingBox())!.y).toBe(y);
  await field.press("ArrowRight");
  await expect(stage.getByText("Saved -19.5 dB")).toBeVisible();
  await field.press("End");
  await expect(stage.getByText("Saved 12.0 dB")).toBeVisible();
  await calibrate.press("Enter");
  await expect(page.getByRole("dialog")).toContainText("desktop connection");
  await page.keyboard.press("Escape");
  await expect(calibrate).toBeFocused();
});

test("calibration wraps independently of mute and numeric width", async ({page}) => {
  await page.goto("./components/monitor-controls/");
  const group = page.getByRole("group",{name:"Headphones"});
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 480]) {
    await page.setViewportSize({width,height:800});
    const height = async () => group.evaluate(el => el.clientHeight);
    const before = await height();
    expect(before > 44).toBe(width === 320);
    await group.getByRole("slider").press("Home");
    await group.getByRole("button",{name:"Mute monitor",exact:true}).press("Space");
    await expect(group.getByRole("button",{name:"Mute monitor",exact:true,pressed:true})).toBeFocused();
    expect(await height()).toBe(before);
    await page.keyboard.press("Space");
    await group.getByRole("slider").press("End");
    expect(await height()).toBe(before);
  }
});

test("a keyboard commit reveals the saved reading in a short monitor bar", async ({page}) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/monitor-controls/");
  const stage = page.locator(".paper-scene");
  await stage.getByRole("button",{name:"Radio"}).press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("End");
  await expect(stage.getByText("Saved 12.0 dB")).toBeInViewport({ratio:1});
  await expect(stage.getByRole("slider")).toBeFocused();
  await expect(stage.getByRole("button",{name:"Radio"})).toHaveAttribute("aria-pressed","true");
});

test("a second input cannot scroll a captured monitor edit away", async ({page}) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/monitor-controls/");
  const stage = page.locator(".paper-scene");
  const field = stage.getByRole("slider");
  await stage.getByRole("button",{name:"Radio"}).press("Space");
  await page.keyboard.press("Tab");
  const box = (await field.boundingBox())!;
  await page.mouse.move(box.x+20,box.y+20);
  await page.mouse.down();
  await page.mouse.move(box.x+60,box.y+20);
  await expect(field).toHaveAttribute("data-dragging", /./);
  const loss = stage.getByRole("switch",{name:"Loss"});
  for (const missing of [true,false]) {
    await loss.evaluate(el => (el as HTMLElement).click());
    await expect(stage.getByText("No signal")).toHaveCount(missing ? 1 : 0);
    await expect(field).toBeFocused();
    await expect(field).toBeInViewport({ratio:1,timeout:1000});
  }
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(field).toHaveAttribute("aria-valuenow","-20");
});
