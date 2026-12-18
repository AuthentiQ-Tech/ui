import { expect, test, type Locator } from "@playwright/test";

async function sample(target: Locator, property: string) {
  return target.evaluate((element, name) => {
    const transition = element.getAnimations().find(a => (a as CSSTransition).transitionProperty === name);
    if (!transition?.effect) throw new Error("Missing " + name);
    transition.pause();
    const {duration, delay} = transition.effect.getComputedTiming();
    return [0, .15, .9, .15].map(fraction => {
      transition.currentTime = delay + Number(duration) * fraction;
      return getComputedStyle(element).getPropertyValue(name);
    });
  }, property);
}

test("scene requests preserve the confirmed mix through rejection and storage", async ({page})=>{
  await page.goto("./components/scene-bar/");
  const live = page.locator("[data-bar-live]");
  const button = (name:string)=>live.getByRole("button",{name,exact:true});
  const status = live.getByRole("status");
  const payload = live.locator("details code");
  await page.getByText("Disable Music").click();
  await expect(button("Music")).toBeDisabled();
  await button("Welcome").press("Space");
  await expect(payload).toContainText('"action":"recall","name":"Welcome"');
  await expect(button("Base")).toHaveAttribute("aria-pressed","true");
  await button("Reject").click();
  await expect(button("Base")).toHaveAttribute("aria-pressed","true");
  const field = live.getByLabel("Scene name");
  await field.fill("   ");
  await field.press("Enter");
  await expect(button("Confirm")).toBeDisabled();
  await field.fill("a".repeat(65));
  await field.press("Enter");
  await button("Confirm").click();
  await expect(status).toContainText("Store rejected");
  await field.fill("  Encore  ");
  await field.press("Enter");
  await expect(field).toHaveValue("");
  await expect(payload).toContainText('"action":"store","name":"Encore"');
  await button("Confirm").click();
  await expect(button("Encore")).toHaveAttribute("aria-pressed","false");
  await button("Welcome").click();
  await button("Encore").click();
  await button("Confirm").click();
  await expect(button("Encore")).toHaveAttribute("aria-pressed","true");
  await button("Base").click();
  await expect(payload).toContainText('"action":"clear"');
  await button("Confirm").click();
  await expect(button("Base")).toHaveAttribute("aria-pressed","true");
  await live.getByLabel("Scene crossfade ms").press("ArrowUp");
  await expect(status).toContainText("2100 ms");
  const fade = live.getByLabel("Scene crossfade ms");
  await fade.fill("10000");
  await fade.press("ArrowUp");
  await expect(fade).toHaveValue("10000");
  await fade.fill("0");
  await fade.press("ArrowDown");
  await expect(fade).toHaveValue("0");
});

test("selection reverses in its slot and follows narrow RTL layout",async ({page})=>{
  await page.goto("./components/scene-bar/");
  await page.getByText("Quarter speed").click();
  const live = page.locator("[data-bar-live]");
  const target = live.getByRole("button",{name:"Welcome", exact:true});
  const replay = live.getByText("Replay selection");
  const label = target.locator("span[dir]");
  const before = await label.boundingBox();
  await replay.click();
  const frames = await sample(target.locator("svg"),"transform");
  expect(frames[1]).not.toEqual(frames[0]);
  expect(frames[1]).not.toEqual(frames[2]);
  expect(await label.boundingBox()).toEqual(before);
  await replay.click();
  await expect(target).toHaveAttribute("aria-pressed","false");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(target.locator("svg")).toHaveCSS("opacity","0");
  await page.getByText("Right to left").click();
  await page.getByText("Long labels").click();
  await live.getByText("Message",{exact:true}).click();
  await live.getByText("Confirm",{exact:true}).click();
  await page.setViewportSize({width:320,height:500});
  await page.getByText("Compact",{exact:true}).click();
  const last = live.getByRole("button",{name:"Message"});
  await expect.poll(()=>last.evaluate(el=>{
    const host = el.parentElement!.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    return Math.min(box.left-host.left,host.right-box.right);
  })).toBeGreaterThanOrEqual(3);
  await expect(last.locator("svg")).toHaveCSS("opacity","1");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("sticky header keeps playback focused through scroll and locks offline",async ({page})=>{
  await page.goto("./components/top-app-bar/");
  await page.getByText("Quarter speed").click();
  const live = page.locator("[data-bar-live]");
  const header = live.locator("header");
  const action = header.getByRole("button",{name:"Play"});
  await action.press("Space");
  const pause = header.getByRole("button",{name:"Pause"});
  await expect(pause).toBeFocused();
  const start = await header.boundingBox();
  const notes = live.getByRole("region");
  await notes.evaluate(el=>el.scrollTop=100);
  await expect(header).toHaveAttribute("data-scrolled","true");
  const frames = await sample(header,"background-color");
  expect(frames[0]).not.toBe(frames[1]);
  expect(frames[1]).not.toBe(frames[2]);
  expect(await header.boundingBox()).toEqual(start);
  await expect(pause).toBeFocused();
  await notes.evaluate(el=>el.scrollTop=0);
  await expect(header).not.toHaveAttribute("data-scrolled");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(header).toHaveCSS("box-shadow","none");
  await live.getByText("Replay scroll").click();
  await expect(header).toHaveCSS("transition-duration","0s");
  await page.getByText("Offline",{exact:true}).click();
  await expect(pause).toBeDisabled();
  await page.setViewportSize({width:320,height:480});
  for (const name of ["Compact","Right to left","Long labels"]) await page.getByText(name,{exact:true}).click();
  expect(await notes.evaluate(el=>el.scrollWidth-el.clientWidth)).toBe(0);
  await notes.press("End");
  await expect.poll(() => notes.evaluate(el => el.scrollHeight - el.clientHeight - el.scrollTop)).toBeLessThan(1);
  await expect(live.getByText(/Reset for the service/)).toBeInViewport();
});

test("playback keeps its bounds across the wrap threshold and morphs in one slot", async ({page}) => {
  await page.goto("./components/top-app-bar/");
  const header = page.locator("[data-bar-live] header");
  const action = header.getByRole("button", {name:/^(Play|Pause)$/});
  const glyph = action.locator("svg[data-morph]");
  const path = await glyph.elementHandle();
  await page.getByText("Long labels").click();
  for (const width of [400, 320]) {
    await page.setViewportSize({width, height:640});
    const before = [await header.boundingBox(), await action.boundingBox(), await glyph.boundingBox()];
    expect(before[0]!.height === 64).toBe(width === 400);
    await action.press("Space");
    await expect(action).toBeFocused();
    const room = await action.evaluate(el => {
      const parent = el.closest("header")!.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return Math.min(box.left - parent.left, parent.right - box.right)
        - parseFloat(style.outlineWidth) - parseFloat(style.outlineOffset);
    });
    expect(room).toBeGreaterThanOrEqual(0);
    await expect(action).toHaveAccessibleName(width === 400 ? "Pause" : "Play");
    expect(await glyph.evaluate((svg, original) => svg === original, path)).toBe(true);
    expect([await header.boundingBox(), await action.boundingBox(), await glyph.boundingBox()]).toEqual(before);
  }
  await expect(header).toHaveCSS("gap", "8px");
  await page.getByRole("switch", {name:"Compact"}).check();
  await expect(header).toHaveCSS("gap", "4px");
  await page.getByRole("switch", {name:"High contrast"}).check();
  await page.getByText("Replay scroll").click();
  await expect(header).toHaveAttribute("data-scrolled", "true");
  await expect(header).toHaveCSS("box-shadow", "none");
});

for (const rtl of [false, true]) {
  test("Scene focus stays visible before and after a delayed reply, RTL " + rtl, async ({page, browserName}) => {
    await page.setViewportSize({width:320,height:620});
    await page.goto("./components/scene-bar/");
    await page.getByRole("switch", {name:"Long labels"}).check();
    if (rtl) await page.getByRole("switch", {name:"Right to left"}).check();
    const live = page.locator("[data-bar-live]");
    const base = live.getByRole("button", {name:"Base"});
    const music = live.getByRole("button", {name:/Music/});
    const inset = () => music.evaluate(el => {
      const box = el.getBoundingClientRect();
      const bounds = el.parentElement!.getBoundingClientRect();
      return Math.min(box.left - bounds.left, bounds.right - box.right);
    });
    await expect(music).toHaveCSS("padding-inline-start","28px");
    await page.getByRole("switch", {name:"Compact"}).check();
    await expect(music).toHaveCSS("padding-inline-start","24px");
    expect(await music.evaluate(el => {
      const button = el.getBoundingClientRect();
      const label = el.querySelector("span[dir]")!.getBoundingClientRect();
      return Math.abs(button.left + button.right - label.left - label.right);
    })).toBeLessThan(1);
    expect(await music.evaluate(el => el.parentElement!.clientWidth - el.clientWidth)).toBeGreaterThan(32);
    await base.press("Space");
    const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
    await page.keyboard.press(tab);
    await page.keyboard.press("Space");
    await page.keyboard.press(tab);
    await expect(music).toBeFocused();
    expect(await inset()).toBeGreaterThanOrEqual(3);
    await expect(live.getByRole("status")).toContainText("Recall Welcome?");
    // Simulate an external change while the operator is reading a different button.
    await live.getByText("Confirm", {exact:true}).evaluate(el => el.click());
    await expect(live.getByRole("button", {name:"Welcome", exact:true})).toHaveAttribute("aria-pressed","true");
    await expect(music).toBeFocused();
    expect(await inset()).toBeGreaterThanOrEqual(3);
    await music.press("Space");
    await expect(live.getByRole("status")).toContainText("Recall Music?");
    await expect(music).toHaveAttribute("aria-pressed", "false");
  });
}
