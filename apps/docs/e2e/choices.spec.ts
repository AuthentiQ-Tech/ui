import { expect, test } from "@playwright/test";

test("mixed track selection, touch feedback and channel confirmation", async ({page}) => {
  await page.goto("./components/checkbox/");
  const stage = page.getByRole("region",{name:"Playground"});
  const all = stage.getByRole("checkbox",{name:"All tracks"});
  const first = stage.locator(".aq-choice").first();
  await expect(all).toBeChecked({indeterminate:true});
  await expect(first.locator(".aq-choice-dash")).toHaveCSS("opacity","1");
  await all.focus();
  await page.keyboard.down("Space");
  const wave = first.locator(".aq-ripple-wave");
  await expect(wave).toHaveCount(1);
  expect(await wave.evaluate(el=>el.getAnimations()[0]?.playbackRate)).toBe(.25);
  await page.keyboard.up("Space");
  await expect(all).toBeChecked();
  await expect(first.locator(".aq-choice-check")).toHaveCSS("opacity","1");
  await expect(first.locator(".aq-choice-dash")).toHaveCSS("opacity","0");
  await expect(stage.getByRole("checkbox",{name:"Room"})).toBeChecked();
  await stage.getByText("Piano",{exact:true}).click();
  await expect(all).toBeChecked({indeterminate:true});
  await stage.getByRole("button",{name:/Touch/}).click();
  await stage.getByRole("switch",{name:"Compact"}).press("Space");
  await expect(all).toHaveCSS("width","44px");
  await expect(first.locator(".aq-choice-box")).toHaveCSS("width","18px");
  await stage.getByRole("switch",{name:"Error"}).press("Space");
  await expect(all).toHaveAttribute("aria-invalid","true");
  const lab = page.getByRole("region",{name:"Confirm roles"});
  const next = lab.getByRole("button",{name:"Next"});
  await expect(next).toBeDisabled();
  for (const index of [1,2,3]) await lab.getByRole("checkbox",{name:"Confirm "+index}).click();
  await expect(next).toBeEnabled();
  await next.click();
  await expect(lab.getByRole("status")).toHaveText("Roles confirmed");
});

test("radio selection follows enabled options and Done applies the preset", async ({page})=>{
  await page.goto("./components/radio-group/");
  const stage = page.getByRole("region",{name:"Playground"});
  const group = stage.getByRole("radiogroup",{name:"Output format"});
  await stage.getByRole("button",{name:"Horizontal"}).click();
  await stage.getByRole("switch",{name:"Disable Stereo"}).press("Space");
  await expect(group).toHaveAttribute("aria-orientation","horizontal");
  const mono = group.getByRole("radio",{name:"Mono"});
  await mono.click();
  await mono.press("ArrowRight");
  await expect(group.getByRole("radio",{name:"Surround"})).toBeChecked();
  await expect(group.getByRole("radio",{name:"Stereo"})).toBeDisabled();
  await expect(group.locator(".aq-choice-dot").last()).toHaveCSS("opacity","1");
  await stage.getByRole("switch",{name:"Disable all"}).press("Space");
  await expect(mono).toBeDisabled();
  const setup = page.getByRole("region",{name:"Setup"});
  await expect(setup.getByRole("radio",{name:"Worship-led Sunday"})).toBeChecked();
  await setup.getByRole("radio",{name:"Choir service"}).click();
  await expect(setup.getByRole("status")).toHaveText("No preset applied");
  await setup.getByRole("button",{name:"Done"}).click();
  await expect(setup.getByRole("status")).toHaveText("Applied · choir-service");
});

for (const slug of ["checkbox","radio-group"]) {
  test(slug+" wraps long labels and respects reduced motion",async ({page})=>{
    await page.setViewportSize({width:375,height:760});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/"+slug+"/?mode=dark&contrast=high");
    const stage = page.getByRole("region",{name:"Playground"});
    await stage.getByRole("switch",{name:"Long label"}).press("Space");
    await stage.getByRole("button",{name:/Touch/}).click();
    if (slug === "radio-group") await stage.getByRole("button",{name:"Horizontal"}).click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
    const glyph = stage.locator(".aq-choice-dot, .aq-choice-check").first();
    expect(await glyph.evaluate(el=>getComputedStyle(el).transitionDuration.split(",").every(t=>parseFloat(t)===0))).toBe(true);
    await stage.locator(".aq-choice input").first().click();
    await expect(stage.locator(".aq-ripple-wave")).toHaveCount(0);
  });
}
