import { expect, test } from "@playwright/test";

test("switch changes diameter without leaving the track and respects recording locks",async ({page})=>{
  await page.goto("./components/switch/");
  const stage = page.getByRole("region",{name:"Playground"});
  const input = stage.getByRole("switch",{name:"Show meters"});
  const thumb = stage.locator(".aq-switch-thumb").first();
  const slide = stage.locator(".aq-switch-slide").first();
  await expect(input).toBeChecked();
  await expect(thumb).toHaveCSS("width","24px");
  await expect(slide).toHaveCSS("left","20px");
  await input.focus();
  await page.keyboard.down("Space");
  await expect(thumb).toHaveCSS("width","28px");
  expect(await stage.locator(".aq-ripple-wave").first().evaluate(el=>el.getAnimations()[0]?.playbackRate)).toBe(.25);
  await page.keyboard.up("Space");
  await expect(thumb).toHaveCSS("width","16px");
  await expect(slide).toHaveCSS("left","0px");
  await stage.getByRole("switch",{name:"Right to left"}).press("Space");
  await expect(slide).toHaveCSS("left","20px");
  await stage.getByRole("button",{name:"Small"}).click();
  await stage.getByRole("switch",{name:"Touch target"}).press("Space");
  await expect(input).toHaveCSS("height","44px");
  await expect(input).toHaveCSS("width","40px");
  await expect(thumb).toHaveCSS("width","12px");
  await input.click();
  await expect(slide).toHaveCSS("left","0px");
  const lab = page.getByRole("region",{name:"Recording settings"});
  const stems = lab.getByRole("switch",{name:"Record stream and radio stems"});
  const float = lab.getByRole("switch",{name:"Record 32-bit float"});
  await expect(stems).toBeChecked();
  await expect(float).not.toBeChecked();
  await float.click();
  await expect(lab.getByRole("status")).toContainText("float32");
  for (const name of ["recording","stopping"]) {
    await lab.getByRole("button",{name}).click();
    await expect(stems).toBeDisabled();
    await expect(float).toBeDisabled();
  }
  await lab.getByRole("button",{name:"armed"}).click();
  await expect(float).toBeEnabled();
  await expect(float).toBeChecked();
});

test("chip keeps filter width, removes by keyboard and supports multiple role filters",async ({page})=>{
  await page.goto("./components/chip/");
  const stage = page.getByRole("region",{name:"Playground"});
  const chip = stage.locator(".aq-chip");
  await stage.getByRole("switch",{name:"Leading icon"}).press("Space");
  const width = await chip.evaluate(el=>el.offsetWidth);
  await chip.press("Space");
  await expect(chip).toHaveAttribute("aria-pressed","false");
  await expect(chip.locator(".aq-chip-check")).toHaveCSS("opacity","0");
  expect(await chip.evaluate(el=>el.offsetWidth)).toBe(width);
  await stage.getByRole("switch",{name:"Touch size"}).press("Space");
  await expect(chip).toHaveCSS("height","44px");
  await stage.getByRole("button",{name:/^input$/i}).click();
  await expect(stage.getByRole("switch",{name:"Elevated"})).toBeDisabled();
  await chip.press("Delete");
  const restore = stage.getByRole("button",{name:"Restore input"});
  await expect(restore).toBeFocused();
  await restore.press("Enter");
  await expect(chip).toBeFocused();
  const lab = page.getByRole("region",{name:"Role filters"});
  await expect(lab.getByRole("listitem")).toHaveCount(2);
  await lab.getByRole("button",{name:"Keys"}).click();
  await expect(lab.getByRole("listitem")).toHaveCount(3);
  await lab.getByRole("button",{name:"Vocal"}).click();
  await expect(lab.getByRole("listitem")).toHaveCount(1);
  await lab.getByRole("button",{name:"Keys"}).click();
  await expect(lab.getByRole("listitem")).toHaveCount(4);
});

for (const slug of ["switch","chip"]) {
  test(slug+" fits a narrow viewport with long labels and reduced motion",async ({page})=>{
    await page.setViewportSize({width:375,height:750});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/"+slug+"/?mode=dark&contrast=high");
    const stage = page.getByRole("region",{name:"Playground"});
    await stage.getByRole("switch",{name:"Long label"}).press("Space");
    const mark = stage.locator(slug==="switch"?".aq-switch-slide":".aq-chip").first();
    expect(await mark.evaluate(el=>getComputedStyle(el).transitionDuration.split(",").every(d=>parseFloat(d)===0))).toBe(true);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
    await stage.locator(slug==="switch"?"input":".aq-chip").first().click();
    await expect(stage.locator(".aq-ripple-wave")).toHaveCount(0);
  });
}
