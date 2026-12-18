import { expect, test } from "@playwright/test";

test.use({viewport:{width:375,height:800}});

test("Badge keeps exact diagnostics separate from capped counts", async ({page})=>{
  await page.goto("./components/badge/");
  const stage = page.getByRole("region",{name:"Playground"});
  const badge = stage.locator(".aq-badge");
  await stage.getByRole("button",{name:"1250"}).click();
  await expect(badge).toHaveText("999+");
  await expect(badge).toHaveAccessibleName("1250 unread");
  await stage.getByRole("switch",{name:"Visible"}).press("Space");
  await expect(badge).toHaveCSS("opacity","0");
  await stage.getByRole("switch",{name:"Visible"}).press("Space");
  await stage.getByRole("button",{name:"Dot"}).click();
  await expect(badge).toHaveCSS("width","6px");
  await stage.getByRole("button",{name:"Label"}).click();
  await expect(badge).toHaveCSS("height","20px");
  await page.getByRole("button",{name:"Simulate faults"}).click();
  await expect(page.getByText("1250 underruns")).toHaveAttribute("data-still","");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("StatusIndicator keeps monitoring signals independent and respects reduced motion",async ({page})=>{
  await page.goto("./components/status-indicator/");
  const stage = page.getByRole("region",{name:"Playground"});
  await stage.getByRole("button",{name:"Warning"}).click();
  await expect(stage.locator(".aq-status-change")).toHaveCSS("animation-name","aq-lamp-change");
  await page.emulateMedia({reducedMotion:"reduce"});
  await stage.getByRole("switch",{name:"Lamp only"}).click();
  await expect(stage.getByRole("img",{name:"Unstable"})).toBeVisible();
  await stage.getByRole("button",{name:"Large"}).click();
  await expect(stage.locator(".aq-status-lamp")).toHaveCSS("width","12px");
  await expect(stage.locator(".aq-status-change")).toHaveCSS("animation-name","none");
  const lab = page.getByRole("region",{name:"Connections",exact:true});
  await lab.getByRole("switch",{name:"Engine"}).click();
  await lab.getByRole("switch",{name:"Speech"}).click();
  for(const label of ["Offline","Console down","Speech active"]) await expect(lab.getByText(label)).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});
