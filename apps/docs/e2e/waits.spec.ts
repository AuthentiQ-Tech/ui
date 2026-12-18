import { expect, test } from "@playwright/test";

for (const slug of ["progress", "loading-indicator"]) {
  test(slug + " stops on completion even while hidden and respects reduced motion", async ({page})=>{
    await page.setViewportSize({width:320,height:740});
    await page.goto("./components/"+slug+"/");
    const study = page.getByRole("region",{name:"Playground"});
    const button = (name:string)=>study.getByRole("button",{name,exact:true});
    const replay = button("Replay wait");
    await replay.press("Space");
    await expect(replay).toBeFocused();
    const mark = study.locator(".aq-progress-slide,.aq-progress-spin");
    await expect(mark).toHaveCSS("animation-name", /aq-progress-/);
    if(slug==="progress"){
      await expect(study.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
      const gaps = await mark.evaluate(el=>{
        const loop = el.getAnimations()[0]!;
        loop.pause();
        loop.currentTime = Number(loop.effect!.getTiming().duration) / 2;
        const [left,right] = el.querySelectorAll("span");
        const active = el.getBoundingClientRect();
        return [active.left-left!.getBoundingClientRect().right,right!.getBoundingClientRect().left-active.right];
      });
      for(const gap of gaps) expect(gap).toBeCloseTo(4,0);
      await button("circular").click();
      await button("large").click();
      await expect(mark).toHaveCSS("width","48px");
    } else {
      const arc = await mark.elementHandle();
      await study.getByText("Contained").click();
      await expect(mark).toHaveCSS("width","40px");
      expect(await arc?.evaluate(el=>el.isConnected)).toBe(true);
    }
    const scene = study.locator(".paper-scene");
    await scene.evaluate(el=>el.style.display="none");
    await button("Complete").press("Enter");
    await scene.evaluate(el=>el.style.removeProperty("display"));
    await expect(mark).toHaveCount(0);
    if(slug==="progress") await expect(study.getByRole("progressbar")).toHaveAttribute("aria-valuenow","100");
    else await expect(study.getByText("Preview ready")).toBeVisible();
    await page.emulateMedia({reducedMotion:"reduce"});
    await replay.click();
    await expect(mark).toHaveCSS("animation-name","none");
    await study.getByText("Compact").click();
    await study.getByText("Right to left").click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  });
}

test("wave follows the available width and timeline fractions remain independent",async({page})=>{
  await page.goto("./components/progress/");
  const study = page.getByRole("region",{name:"Playground"});
  const bar = study.getByRole("progressbar");
  await study.getByRole("button",{name:"Complete"}).click();
  const fullWidth = (await bar.boundingBox())?.width;
  await expect.poll(async () => (await bar.locator("svg").boundingBox())?.width).toBe(fullWidth);
  await study.getByText("Right to left").click();
  await study.getByRole("button",{name:"38%"}).click();
  const wave = await bar.locator("svg").boundingBox();
  const track = await bar.boundingBox();
  expect(wave && track && wave.x+wave.width).toBeCloseTo((track?.x??0)+(track?.width??0),0);
  const analysis = page.getByRole("progressbar",{name:"Analysis",exact:true});
  await page.getByText("Finish overview").click();
  await expect(analysis).toHaveAttribute("aria-valuenow","38");
  await page.getByText("Analysis 0.725").click();
  await expect(analysis).toHaveAttribute("aria-valuenow","73");
  await expect(page.getByRole("progressbar",{name:"Overview"})).toHaveAttribute("aria-valuenow","100");
});

test("ABX cancellation clears the wait and permits another render",async({page})=>{
  await page.goto("./components/loading-indicator/");
  const start = page.getByRole("button",{name:"Start",exact:true});
  const mark = page.getByRole("status",{name:"Rendering",exact:true});
  await start.press("Enter");
  await expect(mark).toBeVisible();
  await expect(start).toBeDisabled();
  await expect(page.getByText(/"action":"start"/)).toContainText('"a":{"tap":"stream"},"b":{"tap":"radio"},"trials":16');
  await page.getByText("Cancel",{exact:true}).press("Space");
  await expect(mark).toHaveCount(0);
  await expect(page.getByText(/"action":"cancel"/)).toBeVisible();
  await expect(page.getByText("No test")).toBeVisible();
  await start.click();
  await page.getByText("Receive trial").click();
  await expect(page.getByText("Trial 1 of 16")).toBeVisible();
  await expect(mark).toHaveCount(0);
});

for (const shape of ["linear", "circular"]) {
  test(shape + " wave travels within the fill and reverses from the painted value", async ({page}) => {
    await page.goto("./components/progress/");
    const study = page.getByRole("region", {name:"Playground"});
    const bar = study.getByRole("progressbar");
    const choose = (name:string) => study.getByRole("button", {name, exact:true}).click();
    await choose(shape);
    const crest = bar.locator(".aq-progress-flow, .aq-progress-ripple");
    const frame = (time:number) => crest.evaluate((el, ms) => {
      const wave = el.getAnimations()[0]!;
      wave.pause();
      wave.currentTime = ms;
      return getComputedStyle(el).transform;
    }, time);
    const first = await frame(0);
    expect(await frame(250)).not.toBe(first);
    await expect(bar).toHaveAttribute("aria-valuenow","62");

    // Seek inside the transition without depending on the browser's frame rate.
    const middle = await study.evaluate(el => {
      const mark = el.querySelector<HTMLElement>('[role="progressbar"]')!;
      const read = () => Number(getComputedStyle(mark).getPropertyValue("--aq-progress-value"));
      const press = (label:string) => Array.from(el.querySelectorAll("button")).find(b => b.textContent === label)!.click();
      press("38%");
      return new Promise<number[]>(resolve => requestAnimationFrame(() => {
        const transition = mark.getAnimations()[0]!;
        transition.pause();
        transition.currentTime = Number(transition.effect!.getTiming().duration) / 4;
        const before = read();
        const reported = Number(mark.getAttribute("aria-valuenow"));
        press("62%");
        requestAnimationFrame(() => {
          const reverse = mark.getAnimations()[0]!;
          reverse.currentTime = 0;
          resolve([before, reported, read()]);
        });
      }));
    });
    expect(middle[0]).toBeGreaterThan(38);
    expect(middle[0]).toBeLessThan(62);
    expect(middle[1]).toBe(38);
    expect(middle[2]).toBeCloseTo(middle[0]!, 0);
    await expect(bar).toHaveCSS("--aq-progress-value","62");
    await choose("Complete");
    await expect(crest).toHaveCSS("animation-play-state","paused");
    await page.emulateMedia({ reducedMotion:"reduce" });
    await choose("38%");
    await expect(bar).toHaveCSS("--aq-progress-value","38");
    await expect(crest).toHaveCSS("animation-name","none");
    expect(await bar.evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0);
  });
}
