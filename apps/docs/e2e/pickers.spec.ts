import { expect, test } from "@playwright/test";

test("Select previews options without committing, skips disabled rows and restores focus",async ({page})=>{
  await page.goto("./components/select/");
  const stage = page.getByRole("region",{name:"Playground"});
  const trigger = stage.getByRole("button",{name:/Audio source/});
  const popup = page.getByRole("listbox");
  await trigger.press("Enter");
  await expect(popup).toBeFocused();
  await expect(stage.locator(".aq-picker-chevron")).toHaveCSS("rotate","180deg");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option",{name:"Dante"})).toHaveAttribute("data-active","");
  await expect(trigger).toContainText("Microphone");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(popup).toHaveCount(0);
  await trigger.press("Space");
  await expect(popup).toBeFocused();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(trigger).toContainText("USB interface");
  await expect(trigger).toBeFocused();
  await trigger.press("m");
  await expect(trigger).toContainText("Microphone");
  const lab = page.getByRole("region",{name:"Mix Lab"});
  await lab.getByRole("button",{name:/Monitor group/}).click();
  await page.getByRole("option",{name:"Ambience"}).click();
  await expect(lab.getByRole("status")).toContainText('"group":"ambience"');
});

test("Combobox filters visible labels, cancels uncommitted queries and reports role IDs",async ({page})=>{
  await page.goto("./components/combobox/");
  const field = page.getByRole("combobox",{name:"Reverb preset"});
  await field.click();
  await expect(page.getByRole("option")).toHaveCount(5);
  const stage = page.getByRole("region",{name:"Playground"});
  await stage.getByRole("button",{name:"Close options"}).click();
  await expect(field).toHaveAttribute("aria-expanded","false");
  await stage.getByRole("button",{name:"Show options"}).click();
  await expect(field).toHaveAttribute("aria-expanded","true");
  await field.fill("zz");
  await expect(page.getByText("No matches",{exact:true})).toBeVisible();
  await field.press("Escape");
  await expect(field).toHaveValue("Concert hall");
  await field.fill("plate");
  await field.press("Enter");
  await expect(field).toHaveValue("plate");
  await field.press("Tab");
  await expect(field).toHaveValue("Concert hall");
  await field.click();
  await field.fill("room");
  await page.getByRole("option",{name:"Studio room"}).click();
  await expect(field).toHaveValue("Studio room");
  await expect(field).toBeFocused();
  await field.fill("spring");
  await page.getByRole("heading",{name:"Combobox",exact:true}).click();
  await expect(field).toHaveValue("Studio room");
  const lab = page.getByRole("region",{name:"Mix Lab"});
  const role = lab.getByRole("combobox");
  await role.fill("OVER");
  await role.press("Enter");
  await expect(lab.getByRole("status")).toContainText("drums_overhead");
});

for(const slug of ["select","combobox"]) test(slug+" supports compact, RTL, long and empty lists on phones",async ({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("./components/"+slug+"/");
  const stage = page.getByRole("region",{name:"Playground"});
  const trigger = stage.locator(".aq-select, input[role=combobox]");
  const list = page.getByRole("listbox");
  await stage.getByRole("button",{name:"compact",exact:true}).click();
  await stage.getByRole("switch",{name:"Right to left"}).click();
  await stage.getByRole("button",{name:"long",exact:true}).click();
  // Anchor the study at the Playground boundary before opening. Playwright
  // scrolls to reveal setup buttons and the selected label reflows at 320.
  await page.evaluate(async () => { await document.fonts.ready; });
  await stage.evaluate(el => el.scrollIntoView({block:"start"}));
  await expect(trigger).toBeInViewport({ratio:1});
  await trigger.click();
  await expect(list).toHaveAttribute("dir","rtl");
  await expect(list).toHaveCSS("animation-name","none");
  await expect(list).toBeInViewport({ratio:0.99});
  await expect(stage.locator(".aq-field-box")).toHaveCSS("height","44px");
  await expect(page.getByRole("option").first()).toHaveCSS("min-height","40px");
  const position = () => trigger.evaluate(el => ({
    scrollTop: el.closest(".aq-doc-page")!.scrollTop,
    triggerTop: el.getBoundingClientRect().top,
  }));
  const before = await position();
  expect(before.scrollTop).toBeGreaterThan(0);
  await page.keyboard.press("End");
  const last = page.getByRole("option").last();
  await expect(last).toBeInViewport({ratio:0.98});
  await expect.poll(() => list.locator(".aq-scroll-viewport").evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  expect(await position()).toEqual(before);
  for (const viewport of [{width:320,height:640}, {width:375,height:812}]) {
    await page.setViewportSize(viewport);
    // Let the popup's ResizeObserver reveal the last option after reflow.
    await page.evaluate(() => new Promise<void>(resolve =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await expect(last).toBeInViewport({ratio:0.98});
  }
  await expect.poll(position).toEqual(before);
  await page.keyboard.press("Escape");
  await stage.getByRole("button",{name:"empty",exact:true}).click();
  await trigger.click();
  await expect(list.getByRole("status")).toBeVisible();
  await page.keyboard.press("Escape");
  await stage.getByRole("button",{name:"disabled",exact:true}).click();
  await expect(trigger).toBeDisabled();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
});

for (const slug of ["select","combobox"]) test(slug+" keeps a paper popup inside the theme", async ({page},info)=>{
  await page.goto("./components/"+slug+"/?mode=dark");
  const stage = page.getByRole("region",{name:"Playground"});
  await stage.locator(".aq-select, input[role=combobox]").click();
  const popup = page.getByRole("listbox");
  await expect(popup).toBeVisible();
  await expect(popup.locator("xpath=ancestor::*[@data-mode='dark']")).toHaveCount(1);
  await expect(popup.getByRole("option",{selected:true})).toHaveCount(1);
  await expect(popup.getByRole("option",{disabled:true})).toHaveCount(1);
  await popup.evaluate(async el=>{ await Promise.all(el.getAnimations().map(a=>a.finished)); });
  await page.screenshot({path:`screenshots/${info.project.name}/dark-standard/components/${slug}-open.png`});
});
