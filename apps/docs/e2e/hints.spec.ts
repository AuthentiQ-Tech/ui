import { expect, test } from "@playwright/test";

test("tips follow focus, hover and Escape, and actionable help returns focus", async ({page})=>{
  await page.goto("./components/tooltip/");
  const stage = page.getByRole("region",{name:"Playground"});
  const trigger = stage.getByRole("button",{name:"Markers",exact:true});
  const tip = page.getByRole("tooltip");
  await expect(tip).toHaveAttribute("data-side","top");
  await page.keyboard.press("Escape");
  await expect(tip).toHaveCount(0);
  await trigger.hover();
  await expect(tip).toHaveAttribute("data-state","delayed-open");
  await page.keyboard.press("Escape");
  await expect(tip).toHaveCount(0);
  await trigger.focus();
  await expect(tip).toHaveAttribute("data-state","instant-open");
  await stage.getByRole("button",{name:/^rich$/i}).click();
  await expect(tip).toContainText("Recording markers");
  await stage.getByRole("button",{name:"Bottom"}).click();
  await expect(tip).toHaveAttribute("data-side","bottom");
  await stage.getByRole("button",{name:"With action"}).click();
  const help = stage.getByRole("button",{name:"Marker help"});
  await help.press("Enter");
  await expect(page.getByRole("dialog",{name:"Recording markers"})).toHaveAccessibleDescription(/Open the marker list/);
  await expect(page.getByRole("button",{name:"Got it"})).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(help).toBeFocused();
  await stage.getByRole("switch",{name:"Disabled trigger"}).click();
  await expect(help).toBeDisabled();
  await page.getByRole("button",{name:"Show hint"}).click();
  await expect(tip).toHaveText("Switch A/B");
  await page.getByRole("button",{name:"Hide hint"}).click();
  await expect(tip).toHaveCount(0);
});

test("keycap moves on press and stays still with reduced motion",async ({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto("./components/kbd/");
  const hold = page.getByRole("button",{name:"Hold to preview"});
  const key = page.locator("kbd").filter({hasText:"Space"}).first();
  await hold.focus();
  await page.keyboard.down("Space");
  await expect(key).toHaveCSS("translate","0px 2px");
  await page.keyboard.up("Space");
  await expect(key).toHaveCSS("translate","none");
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.keyboard.down("Space");
  await expect(key).toHaveAttribute("data-pressed","");
  await expect(key).toHaveCSS("translate","none");
  await page.keyboard.up("Space");
  const guide = page.getByRole("region",{name:"Mix Lab shortcuts"});
  await expect(guide).toContainText("Selected group");
  await guide.getByRole("button",{name:"File"}).click();
  await expect(guide).toContainText("Worship");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
});

test("compact rich hints fit phones with motion disabled",async ({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("./components/tooltip/");
  const stage = page.getByRole("region",{name:"Playground"});
  // Scrolling deliberately dismisses Radix Tooltip. Bring all controls into view first.
  await stage.evaluate(el=>el.scrollIntoView({block:"start"}));
  for (const name of ["Rich","Compact","Right"]) await stage.getByRole("button",{name:new RegExp("^"+name+"$","i")}).click();
  const tip = page.getByRole("tooltip");
  await expect(tip).toHaveCSS("padding","12px");
  await expect(tip).toHaveCSS("animation-name","none");
  await expect(tip).toBeInViewport({ratio:1});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
});

test("console hints round positions and omit missing readings",async ({page})=>{
  await page.goto("./components/tooltip/");
  const channels = page.getByRole("region",{name:"Console faders"});
  await channels.scrollIntoViewIfNeeded();
  for(const [index,value] of [["01","0"],["02","74"],["03","100"]]){
    await channels.getByRole("button",{name:index}).focus();
    await expect(page.getByRole("tooltip",{name:"Console fader "+value+"%"})).toBeVisible();
  }
  await channels.getByRole("button",{name:"04"}).focus();
  await expect(page.getByRole("tooltip")).toHaveCount(0);
});
