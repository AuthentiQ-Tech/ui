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
  await page.getByText("Disable Music").click();
  await expect(button("Music")).toBeDisabled();
  await button("Welcome").press("Space");
  await expect(status).toContainText('"action":"recall","name":"Welcome"');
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
  await expect(status).toContainText('"action":"store","name":"Encore"');
  await button("Confirm").click();
  await expect(button("Encore")).toHaveAttribute("aria-pressed","false");
  await button("Welcome").click();
  await button("Encore").click();
  await button("Confirm").click();
  await expect(button("Encore")).toHaveAttribute("aria-pressed","true");
  await button("Base").click();
  await expect(status).toContainText('"action":"clear"');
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
  const target = live.getByRole("button",{name:"Welcome"});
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
  await expect(live.getByText(/Reset for the service/)).toBeInViewport();
});
