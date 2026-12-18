import { expect, test } from "@playwright/test";

test("Guide retains the last topic and scrolls only its tab strip", async ({page}) => {
  await page.setViewportSize({width:320,height:480});
  await page.goto("./components/tabs/");
  await page.getByRole("tab",{name:"Onboarding"}).click();
  await page.getByRole("switch",{name:"Disable second"}).check();
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Install");
  for (const name of ["Icons","Compact","Long label","Right to left"]) {
    await page.getByRole("switch",{name}).check();
  }
  const tab = (name:string) => page.getByRole("tab",{name,exact:true});
  await tab("Install").press("ArrowLeft");
  await expect(tab("Daily")).toBeFocused();
  await tab("Daily").press("End");
  await expect(tab("Troubleshooting")).toBeInViewport({ratio:0.99});
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Troubleshooting");
  await page.getByText("Close guide").click();
  await page.getByText("Reopen guide").click();
  await expect(tab("Troubleshooting")).toHaveAttribute("aria-selected","true");
  expect(await tab("Troubleshooting").evaluate(el=>{
    const strip = el.parentElement!.getBoundingClientRect();
    const target = el.getBoundingClientRect();
    return target.left >= strip.left - 1 && target.right <= strip.right + 1;
  })).toBe(true);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("Inventory skips the disabled route and preserves the selected destination",async ({page,browserName})=>{
  await page.setViewportSize({width:320,height:480});
  await page.goto("./components/navigation-rail/");
  const rail = page.getByRole("navigation",{name:"Inventory"});
  await rail.getByText("Foundations").click();
  await page.getByRole("switch",{name:"Disable second"}).check();
  await expect(rail.getByRole("button",{name:"Home"})).toHaveAttribute("aria-current","page");
  await rail.getByRole("button",{name:"Home"}).press(browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab");
  await page.keyboard.press("Enter");
  await expect(rail.getByRole("button",{name:"Components"})).toHaveAttribute("aria-current","page");
  await expect(page.getByRole("link",{name:"Open page"})).toHaveAttribute("href","/ui/components/button");
  for (const name of ["Filled selection","Search header","Compact","Long label","Right to left"]) {
    await page.getByRole("switch",{name}).click();
  }
  await expect(rail.getByRole("button",{name:"Design foundations"})).toBeDisabled();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

for (const slug of ["tabs","navigation-rail"]) {
  test(slug+" reverses selection without moving the target",async ({page})=>{
    await page.goto("./components/"+slug+"/");
    const live = page.locator("[data-nav-live]");
    const layers = await page.locator("[data-nav-frame]").evaluateAll(frames => frames.map(frame=>{
      const pill = frame.querySelector(".aq-rail-target");
      return Number(getComputedStyle(pill ?? frame.querySelector("button")!,pill ? "::after" : "::before").opacity);
    }));
    expect(layers[1]).toBeGreaterThan(layers[0]!);
    expect(layers[3]).toBeGreaterThan(layers[1]!);
    const buttons = live.locator("button");
    const second = buttons.nth(1);
    const start = await second.boundingBox();
    const rail = slug === "navigation-rail";
    const mark = rail ? second.locator(".aq-nav-mark") : live.locator(".aq-tab-line");
    const origin = (await mark.boundingBox())!;
    const progress = await second.evaluate(async button => {
      button.click();
      await Promise.resolve();
      const line = button.parentElement!.querySelector(".aq-tab-line");
      const cue = line ?? button.querySelector(".aq-nav-mark")!;
      for (const motion of cue.getAnimations()) {
        motion.pause();
        motion.currentTime = Number(motion.effect!.getComputedTiming().duration) * 0.1;
      }
      return line ? line.getBoundingClientRect().left : new DOMMatrix(getComputedStyle(cue).transform).a;
    });
    expect(progress).toBeGreaterThan(rail ? 0 : origin.x);
    expect(progress).toBeLessThan(rail ? 1 : start!.x);
    expect(await second.boundingBox()).toEqual(start);
    await buttons.first().evaluate(el=>el.click());
    await expect.poll(() => mark.boundingBox()).toEqual(origin);
    await page.emulateMedia({reducedMotion:"reduce"});
    await second.click();
    expect(await mark.evaluate(el=>el.getAnimations().length)).toBe(0);
    if (rail) {
      expect(await mark.evaluate(el=>el.getBoundingClientRect().width)).toBe(56);
    } else {
      expect((await mark.boundingBox())!.x).toBeCloseTo(start!.x, 0);
    }
  });
}

for (const rtl of [false, true]) {
  test("Tabs keep the last label and underline visible across resize, RTL " + rtl, async ({page}) => {
    await page.goto("./components/tabs/");
    if (rtl) await page.getByRole("switch", {name:"Right to left"}).check();
    const last = page.getByRole("tab", {name:"Troubleshooting"});
    await last.click();
    const strip = page.getByRole("tablist", {name:"Guide"});
    await page.setViewportSize({width:320, height:640});
    const aligned = () => last.evaluate(tab => {
      const strip = tab.parentElement!;
      const bounds = strip.getBoundingClientRect();
      const box = tab.getBoundingClientRect();
      const line = strip.querySelector(".aq-nav-mark")!.getBoundingClientRect();
      return box.left >= bounds.left - 1 && box.right <= bounds.right + 1 &&
        Math.abs(line.left + line.right - box.left - box.right) < 2 && line.height === 3;
    });
    await expect.poll(aligned).toBe(true);
    await page.getByRole("switch", {name:"Icons"}).check();
    await expect.poll(aligned).toBe(true);
    await page.getByRole("switch", {name:"Long label"}).check();
    const long = page.getByRole("tab", {name:"Set up your first recording session"});
    await long.click();
    expect(await long.evaluate(tab => tab.clientWidth < tab.parentElement!.clientWidth)).toBe(true);
    await strip.evaluate(el => { el.scrollLeft = 0; });
    await page.getByRole("switch", {name:"Quarter speed"}).check();
    expect(await strip.evaluate(el => el.scrollLeft)).toBe(0);
    // A slow preview must not create a new selection transition on reflow.
    await page.getByRole("switch", {name:"Compact"}).check();
    expect(await strip.locator(".aq-tab-line").evaluate(el => el.getAnimations().length)).toBe(0);
    expect(await long.evaluate(tab => {
      const box = tab.getBoundingClientRect();
      const mark = tab.parentElement!.querySelector(".aq-nav-mark")!.getBoundingClientRect();
      return Math.abs(mark.left + mark.right - box.left - box.right);
    })).toBeLessThan(2);
  });
}

test("Short rail keeps full targets and reveals the current page inside the rail", async ({page}) => {
  await page.goto("./components/navigation-rail/");
  const rail = page.getByRole("navigation", {name:"Inventory"});
  const last = rail.getByRole("button", {name:"Components"});
  await last.click();
  for (const name of ["Search header", "Short rail"]) await page.getByRole("switch", {name}).check();
  await expect(last).toBeInViewport({ratio:1});
  expect(await rail.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  expect(await rail.locator(".aq-rail-item").evaluateAll(items => items.map(item => item.clientHeight))).toEqual([64,64,64]);
  const glyphs = last.locator(".aq-rail-glyph svg");
  expect(await glyphs.first().boundingBox()).toEqual(await glyphs.last().boundingBox());
  await expect(last.locator(".aq-rail-glyph").last()).toHaveCSS("opacity","1");
  await page.getByRole("switch", {name:"Filled selection"}).uncheck();
  await expect(last.locator("svg")).toHaveCount(1);
  await page.getByRole("button", {name:"Replay selection"}).click();
  await expect(rail.getByRole("button", {name:"Home"})).toBeInViewport({ratio:1});
});

test("Filled rail glyphs crossfade in one slot and settle immediately with motion off", async ({page}) => {
  await page.goto("./components/navigation-rail/");
  const item = page.getByRole("navigation", {name:"Inventory"}).getByRole("button", {name:"Foundations"});
  const frame = await item.evaluate(async button => {
    button.click();
    await Promise.resolve();
    return Array.from(button.querySelectorAll(".aq-rail-glyph"), glyph => {
      const fade = glyph.getAnimations()[0]!;
      fade.pause();
      fade.currentTime = Number(fade.effect!.getComputedTiming().duration) * 0.15;
      const box = glyph.querySelector("svg")!.getBoundingClientRect();
      return {x:box.x, y:box.y, width:box.width, opacity:Number(getComputedStyle(glyph).opacity)};
    });
  });
  const [outline, fill] = frame;
  expect(outline!.opacity).toBeGreaterThan(0);
  expect(outline!.opacity).toBeLessThan(1);
  expect(outline!.opacity + fill!.opacity).toBeCloseTo(1);
  expect([outline!.x, outline!.y, outline!.width]).toEqual([fill!.x, fill!.y, 24]);
  await page.getByRole("switch", {name:"Reduced motion"}).check();
  await expect(item.locator(".aq-rail-glyph").last()).toHaveCSS("opacity", "1");
  await expect(item).toHaveAttribute("aria-current", "page");
});
