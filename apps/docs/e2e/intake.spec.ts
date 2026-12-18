import { expect, test } from "@playwright/test";

test("EmptyState preserves keyboard focus and supports still artwork", async ({page})=>{
  await page.goto("./components/empty-state/");
  const stage = page.getByRole("region",{name:"Playground"});
  const arm = stage.getByRole("button",{name:"Arm channel"});
  await arm.press("Space");
  await expect(arm).toBeFocused();
  await expect(arm).toHaveAttribute("aria-pressed","true");
  await stage.getByText("compact",{exact:true}).click();
  await expect(stage.locator(".aq-illustration")).toHaveCSS("width","96px");
  await stage.getByText("Disabled",{exact:true}).click();
  await expect(arm).toBeDisabled();
  await page.getByText("Reduced motion").click();
  await page.getByText("Replay entry").click();
  await expect(page.locator('[aria-label="Motion"] .aq-illustration')).not.toHaveAttribute("data-animate","enter");
});

test("FileDrop exposes focus and accepts retry, rejects wrong format and releases drag", async ({page})=>{
  await page.goto("./components/file-drop/");
  const target = page.locator(".paper-scene .aq-drop");
  const input = target.locator("input");
  await input.focus();
  await expect(target).toHaveCSS("outline-style","solid");
  const picker = page.waitForEvent("filechooser");
  await input.press("Enter");
  await (await picker).setFiles({name:"take.wav",mimeType:"audio/wav",buffer:Buffer.from("a")});
  await expect(target.getByRole("status")).toHaveText("take.wav");
  const dataTransfer = await page.evaluateHandle(()=>{
    const data = new DataTransfer();
    data.items.add(new File(["x"],"take.txt"));
    return data;
  });
  const rest = await target.evaluate(el=>getComputedStyle(el).backgroundColor);
  await target.dispatchEvent("dragenter",{dataTransfer});
  await expect(target).toHaveAttribute("data-dragging","true");
  await expect(target).not.toHaveCSS("background-color",rest);
  await target.dispatchEvent("drop",{dataTransfer});
  await expect(target.getByRole("alert")).toBeVisible();
  await expect(target).toHaveCSS("background-color",rest);
  await input.setInputFiles({name:"take.wav",mimeType:"audio/wav",buffer:Buffer.from("a")});
  await expect(target.getByRole("alert")).toHaveCount(0);
  await page.getByText("Replay drag").click();
  await page.getByText("Release",{exact:true}).click();
  await expect(page.locator('[aria-label="Motion"] .aq-drop')).not.toHaveAttribute("data-dragging","true");
});

for(const slug of ["empty-state","file-drop"]) test(slug+" wraps on phones in both themes",async({page})=>{
  await page.setViewportSize({width:320,height:760});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("./components/"+slug+"/?theme=herald-mix");
  const stage = page.getByRole("region",{name:"Playground"});
  for(const text of ["Long label","Right to left","compact"]) await stage.getByText(text,{exact:true}).click();
  await expect(stage.locator(slug==="file-drop"?".aq-drop-hint":".paper-scene p").last()).toHaveCSS("direction","ltr");
  await expect(stage.locator(slug==="file-drop"?".aq-drop-icon":".aq-illustration")).toHaveCSS("transition-duration",/^0s(, 0s)*$/);
  for(const text of ["Dark","High contrast"]){
    await page.getByText(text,{exact:true}).click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await stage.screenshot({path:test.info().outputPath(slug+text+".png")});
  }
});
