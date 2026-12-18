import { expect, test } from "@playwright/test";

test("settings keeps a rejected draft until a reply succeeds", async ({page}) => {
  await page.goto("./components/dialog/");
  const opener = page.getByRole("button",{name:"Open settings"});
  await opener.press("Space");
  const panel = page.locator("dialog[open]");
  await expect(panel.getByRole("button",{name:"Close",exact:true})).toBeFocused();
  const toggle = panel.getByRole("switch");
  await toggle.press("Space");
  const save = panel.getByRole("button",{name:"Save"});
  await save.click();
  await expect(save).toBeDisabled();
  await panel.getByText("Fail reply").click();
  await expect(panel.getByRole("alert")).toBeVisible();
  await expect(toggle).toBeChecked();
  await expect(page.locator("output")).toContainText("Off");
  await save.click();
  await panel.getByText("Accept reply").click();
  await expect(page.locator("output")).toContainText("On");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(toggle).toBeChecked();
  await page.mouse.click(5,5);
  await expect(opener).toBeFocused();
});

test("commands skip disabled rows, cancel a query and dispatch one ID", async ({page}) => {
  await page.goto("./components/command-palette/");
  const opener = page.getByRole("button",{name:"Open commands"});
  await expect(page.locator(".modal-sample").first()).toHaveAttribute("data-ready","true");
  expect(await page.evaluate(()=>scrollY)).toBe(0);
  await opener.press("Space");
  const input = page.locator("dialog[open] input");
  await expect(input).toBeFocused();
  await input.fill("zzzz");
  await expect(page.locator("dialog[open]").getByText("No matches")).toBeVisible();
  await input.press("Enter");
  await input.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(input).toHaveValue("");
  await expect(page.locator("dialog[open] [aria-selected=true]")).toHaveText("Settings");
  await input.press("ArrowDown");
  await expect(page.locator("dialog[open] [aria-selected=true]")).toHaveText("Versions");
  await input.press("Enter");
  await expect(page.locator("output")).toContainText("versions");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(page.locator("dialog[open] [aria-selected=true]")).toHaveText("Settings");
  await input.fill("settings");
  await input.press("Enter");
  await expect(page.locator("output")).toContainText("settings");
});

for (const slug of ["dialog","command-palette"]) {
  test(slug+" fits a narrow compact RTL surface with motion off", async ({page})=>{
    await page.setViewportSize({width:320,height:480});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/"+slug+"/?mode=dark&contrast=high");
    for (const name of [/Compact/,/Right to left/,/Long/]) await page.getByRole("switch",{name}).press("Space");
    await page.getByRole("button",{name:/^Open /}).press("Space");
    const panel=page.locator("dialog[open]");
    await expect(panel).toBeVisible();
    expect(await panel.evaluate(el=>el.getBoundingClientRect().left)).toBeCloseTo(16);
    expect(await panel.evaluate(el=>[el.scrollWidth<=el.clientWidth,el.getAnimations().length,getComputedStyle(el).direction,getComputedStyle(el).boxShadow])).toEqual([true,0,"rtl","none"]);
    await panel.getByRole("button",{name:"Close",exact:true}).click();
    await expect(panel).toHaveCount(0);
  });
}

test("lift can reverse while the native dialog returns focus",async ({page})=>{
  await page.goto("./components/dialog/");
  const opener = page.getByRole("button",{name:"Open settings"});
  await opener.press("Space");
  const panel = page.locator("main dialog").first();
  await expect(panel).toHaveAttribute("open","");
  const frame = await panel.evaluate(el=>{
    const lift = el.getAnimations().find(a=>(a as CSSTransition).transitionProperty==="translate");
    if (!lift?.effect) return null;
    lift.pause();
    lift.currentTime = Number(lift.effect.getComputedTiming().duration)*0.2;
    return [parseFloat(getComputedStyle(el).translate.split(" ")[1]??"0"),el.contains(document.activeElement)];
  });
  expect(frame?.[0]).toBeGreaterThan(0);
  expect(frame?.[0]).toBeLessThan(8);
  expect(frame?.[1]).toBe(true);
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(panel.getByRole("button",{name:"Close",exact:true})).toBeFocused();
  await expect.poll(()=>panel.evaluate(el=>getComputedStyle(el).translate)).toMatch(/^0px( 0px)?$/);
});
