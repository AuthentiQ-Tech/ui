import { expect, test } from "@playwright/test";

test("ListItem keeps its check slot and switches line count and density", async ({page})=>{
  await page.goto("./components/list/");
  const stage = page.getByRole("region",{name:"Playground"});
  const lead = stage.getByRole("button",{name:/Lead vocal/});
  const room = stage.getByRole("button",{name:/Room/});
  const level = lead.getByText("-3.0 dB");
  const before = await level.boundingBox();
  await expect(lead).toHaveCSS("height","72px");
  await lead.press("Space");
  await expect(lead).toHaveAttribute("aria-current","true");
  await expect(lead.locator(".aq-current-mark")).toHaveCSS("opacity","1");
  expect((await level.boundingBox())?.x).toBe(before?.x);
  await stage.getByText("one line",{exact:true}).click();
  await expect(lead).toHaveCSS("height","56px");
  await stage.getByText("compact",{exact:true}).click();
  await expect(lead).toHaveCSS("height","44px");
  await stage.getByText("two lines",{exact:true}).click();
  await expect(lead).toHaveCSS("height","60px");
  await stage.getByText("Disable Room").click();
  await expect(room).toBeDisabled();
  await stage.getByText("Leading icon").click();
  await expect(lead.locator(".aq-current-mark")).toHaveCount(1);
  await page.getByText("Replay selection").click();
  await expect(page.getByRole("region",{name:"Motion"}).getByRole("button",{name:/Guitar/})).toHaveAttribute("aria-current","true");
});

test("marker seeking closes the list and respects the live input lock", async ({page})=>{
  await page.goto("./components/list/");
  const note = page.getByRole("button",{name:/Note Guitar entrance/});
  await page.getByText("Live input",{exact:true}).click();
  await expect(note).toBeDisabled();
  await page.getByText("Live input",{exact:true}).click();
  await note.press("Enter");
  await expect(page.getByText("Seek · frame 780000")).toBeVisible();
  await expect(note).toHaveCount(0);
  await page.getByText("Show markers").click();
  await expect(note).toBeVisible();
});

test("DataTable keeps channel identity through sorting and locks only headings", async ({page})=>{
  await page.goto("./components/data-table/");
  const stage = page.getByRole("region",{name:"Playground"});
  const table = stage.getByRole("table");
  const trim = table.getByRole("button",{name:"Trim"});
  await trim.press("Enter");
  await expect(trim).toBeFocused();
  await expect(table.getByRole("columnheader",{name:"Trim"})).toHaveAttribute("aria-sort","ascending");
  await expect(table.getByRole("row").nth(1)).toContainText("Room");
  await expect(table.getByRole("row",{selected:true})).toContainText("Guitar");
  await trim.press("Space");
  await expect(table.getByRole("row").nth(1)).toContainText("Guitar");
  await stage.getByText("locked",{exact:true}).click();
  await expect(trim).toBeDisabled();
  await table.getByRole("row",{name:/Room/}).press("Enter");
  await expect(table.getByRole("row",{selected:true})).toContainText("Room");
  await stage.getByText("static",{exact:true}).click();
  await expect(table.getByRole("button")).toHaveCount(0);
  await stage.getByText("Row selection").click();
  await expect(table.locator("tbody [tabindex]")).toHaveCount(0);
  await stage.getByText("Empty",{exact:true}).click();
  await expect(table.getByText("No tracks to display.")).toBeVisible();
  await page.getByText("Replay sort").click();
  await expect(page.getByRole("table",{name:"Sort preview"}).getByRole("columnheader",{name:"Trim"})).toHaveAttribute("aria-sort","descending");
});

test("channel cells preview trim before committing it", async ({page})=>{
  await page.goto("./components/data-table/");
  const channels = page.getByRole("region",{name:"Channels"});
  const slider = channels.getByRole("slider",{name:"Trim for channel 1"});
  await slider.hover();
  await page.mouse.down();
  await expect(slider).toHaveAttribute("data-dragging","true");
  // Pointer coordinates round to device pixels. The committed tenth must equal the visible draft.
  const preview = Number(await slider.getAttribute("aria-valuenow"));
  expect(Math.abs(preview + 24)).toBeLessThan(0.2);
  await expect(channels.getByText(/No trim committed/)).toBeVisible();
  await page.mouse.up();
  await expect(channels.getByText("Selected 01 · Channel 01 · "+preview.toFixed(1)+" dB")).toBeVisible();
  await slider.press("ArrowUp");
  await expect(channels.getByText("Selected 01 · Channel 01 · "+(preview+0.1).toFixed(1)+" dB")).toBeVisible();
});

for (const slug of ["list","data-table"]) test(slug+" keeps compact RTL layouts and reduced motion on phones", async ({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("./components/"+slug+"/");
  const stage = page.getByRole("region",{name:"Playground"});
  await stage.getByText("Right to left").click();
  await stage.getByText("compact",{exact:true}).click();
  if (slug==="list") {
    await stage.getByText("Long label").click();
    const first = stage.getByRole("button",{name:/Main auditorium/});
    expect(await first.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    await expect(first).toHaveCSS("display","grid");
    const copy = await first.locator(".aq-list-copy").boundingBox();
    const details = await first.locator(".aq-list-end").boundingBox();
    expect(details!.y).toBeGreaterThanOrEqual(copy!.y + copy!.height - 1);
    await expect(first.locator(".aq-current-mark")).toHaveCSS("transition-duration",/^0s(, 0s)*$/);
  } else {
    expect(await stage.locator(".aq-table").evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    await expect(stage.getByText("-3.0 dB")).toHaveCSS("direction","ltr");
    await expect(stage.locator(".aq-order svg").first()).toHaveCSS("transition-duration",/^0s(, 0s)*$/);
  }
  await stage.screenshot({path:test.info().outputPath(slug+"-phone.png")});
  await page.getByText("Dark",{exact:true}).click();
  await page.getByText("High contrast",{exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
