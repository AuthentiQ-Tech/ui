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
    const mark = second.locator(".aq-nav-mark");
    const scale = await second.evaluate(async button=>{
      button.click();
      await Promise.resolve();
      const cue = button.querySelector(".aq-nav-mark")!;
      const motion = cue.getAnimations()[0]!;
      motion.pause();
      motion.currentTime = Number(motion.effect!.getComputedTiming().duration)*0.1;
      return new DOMMatrix(getComputedStyle(cue).transform).a;
    });
    expect(scale).toBeGreaterThan(0);
    expect(scale).toBeLessThan(1);
    expect(await second.boundingBox()).toEqual(start);
    await buttons.first().evaluate(el=>el.click());
    await expect.poll(()=>mark.evaluate(el=>el.getBoundingClientRect().width)).toBe(0);
    await page.emulateMedia({reducedMotion:"reduce"});
    await second.click();
    expect(await mark.evaluate(el=>el.getAnimations().length)).toBe(0);
    expect(await mark.evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThan(0);
  });
}
