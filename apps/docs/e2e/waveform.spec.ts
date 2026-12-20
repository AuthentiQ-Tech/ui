import { expect, test } from "@playwright/test";

test.use({hasTouch:true});
test("touch zoom and seek share a scale with keyboard and numeric loop edits",async ({page})=>{
  await page.setViewportSize({width:320,height:640});
  await page.goto("./components/timeline/");
  await page.evaluate(()=>document.fonts.ready);
  const section = page.getByRole("region",{name:"Waveform"});
  const slider = section.getByRole("slider");
  const start = section.getByLabel(/Loop start/);
  const toggle = section.getByText("Missing peaks");
  await slider.scrollIntoViewIfNeeded();
  await slider.tap();
  await expect(slider).toHaveAttribute("aria-valuenow","10000");
  await section.getByText("Zoom in").tap();
  await expect(section.getByText("0:05.0",{exact:true})).toBeVisible();
  await slider.press("Shift+ArrowRight");
  await expect(start).toHaveValue("10");
  await start.fill("9.35");
  await start.press("Enter");
  await expect(start).toHaveValue("9.35");
  await start.fill("12");
  await start.press("Tab");
  await expect(start).toHaveValue("9.35");
  await toggle.tap();
  await expect(section.getByText(/Peaks unavailable/)).toBeVisible();
  await toggle.tap();
  await expect(start).toHaveValue("9.35");
  expect(await section.evaluate(el=>el.scrollWidth-el.clientWidth)).toBe(0);
});

test("invalid blur preserves the first press on the following action", async ({page}) => {
  await page.goto("./components/timeline/#waveform");
  const section = page.getByRole("region", {name:"Waveform"});
  await section.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const lock = section.getByRole("switch",{name:"Lock take"});
  for (const width of [1440,320]) {
    await page.setViewportSize({width,height:900});
    await section.evaluate(el=>el.scrollIntoView({block:"center"}));
    const start = section.getByLabel(/Loop start/);
    await start.fill("200");
    const box = (await lock.boundingBox())!;
    await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
    await expect(lock).toBeChecked();
    expect((await lock.boundingBox())!.y).toBe(box.y);
    await lock.click();
    await expect(start).toHaveValue("3.2");
  }
});

test("move, trim, cancel and reach both handles on a short loop", async ({page}) => {
  await page.setViewportSize({width:1200,height:850});
  await page.goto("./components/timeline/#waveform");
  const wave = page.locator("#waveform");
  await wave.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const ruler = wave.getByRole("slider");
  const start = wave.getByLabel("Loop start");
  const end = wave.getByLabel("Loop end");
  async function drag(part:string, delta:number, cancel = false) {
    const hit = (await wave.locator('[data-loop-part="'+part+'"]').last().boundingBox())!;
    const x = hit.x+hit.width/2, y = hit.y+hit.height/2;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x+delta,y,{steps:5});
    if (cancel) await page.keyboard.press("Escape");
    await page.mouse.up();
  }
  await drag("move", 45);
  const moved = Number(await start.inputValue());
  expect(moved).toBeGreaterThan(4);
  expect(Number(await end.inputValue())-moved).toBeCloseTo(6.2,3);
  await drag("start", 25);
  const trimmed = Number(await start.inputValue());
  expect(trimmed).toBeGreaterThan(moved);
  expect(Number(await end.inputValue())).toBeCloseTo(moved+6.2,3);
  await drag("end",-35,true);
  expect(Number(await end.inputValue())).toBeCloseTo(moved+6.2,3);
  await wave.getByText("Zoom in").click();
  await drag("end",-30);
  expect(Number(await start.inputValue())).toBe(trimmed);
  expect(Number(await end.inputValue())).toBeLessThan(moved+6.2);
  await ruler.press(",");
  expect(Number(await start.inputValue())).toBeCloseTo(trimmed-0.01,3);
  await page.setViewportSize({width:320,height:800});
  await wave.evaluate(el=>el.scrollIntoView({block:"center"}));
  await drag("end",-280);
  expect(Number(await end.inputValue())-Number(await start.inputValue())).toBeCloseTo(0.001,4);
  await drag("move",35);
  expect(Number(await start.inputValue())).toBeGreaterThan(trimmed);
  await drag("start",-50);
  expect(Number(await end.inputValue())-Number(await start.inputValue())).toBeGreaterThan(1);
  await expect(ruler).toHaveAttribute("aria-valuenow","5250");
});

test("a touch moves the loop and trims each end without seeking", async ({page, browserName})=>{
  test.skip(browserName !== "chromium", "Native touch dispatch uses the Chromium protocol.");
  await page.setViewportSize({width:390,height:800});
  await page.goto("./components/timeline/#waveform");
  const wave = page.locator("#waveform");
  await wave.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const cdp = await page.context().newCDPSession(page);
  async function swipe(part:string, dx:number) {
    const b = (await wave.locator('[data-loop-part="'+part+'"]').last().boundingBox())!;
    const x=b.x+b.width/2, y=b.y+b.height/2;
    await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
    for (let i=1;i<=5;i++) await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:x+dx*i/5,y}]});
    await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
  }
  const start=wave.getByLabel("Loop start"),end=wave.getByLabel("Loop end");
  await swipe("move",48);
  const from=Number(await start.inputValue()), to=Number(await end.inputValue());
  expect(from).toBeGreaterThan(3.2);
  expect(to-from).toBeCloseTo(6.2,3);
  await swipe("start",-26);
  expect(Number(await start.inputValue())).toBeLessThan(from);
  await swipe("end",26);
  expect(Number(await end.inputValue())).toBeGreaterThan(to);
  await expect(wave.getByRole("slider")).toHaveAttribute("aria-valuenow","5250");
});

test("system colors preserve peaks, playhead and loop grips", async ({page}) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("./components/timeline/#waveform");
  const slider = page.locator("#waveform").getByRole("slider");
  test.skip(!await page.evaluate(() => matchMedia("(forced-colors: active)").matches), "Requires forced colors");
  const scale = slider.locator(":scope > span").first();
  const ink = await scale.evaluate(el => {
    const color = (node: Element) => getComputedStyle(node).backgroundColor;
    const grip = el.querySelector('[data-loop-part="start"] > span')!;
    return {
      paper: color(el.parentElement!),
      peak: color(el.firstElementChild!.firstElementChild!),
      cursor: color(el.children[2]!),
      handle: color(grip),
      mark: color(grip.firstElementChild!),
    };
  });
  expect(ink.peak).not.toBe(ink.paper);
  expect(ink.cursor).not.toBe(ink.paper);
  expect(ink.handle).not.toBe(ink.paper);
  expect(ink.mark).not.toBe(ink.handle);
});
