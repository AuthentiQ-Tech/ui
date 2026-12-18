import { expect, test } from "@playwright/test";

// Headless Chromium normally hides classic bars, masking layout shifts on lock.
test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

test.beforeEach(async ({ page }) => {
  await page.goto("./components/scroll-view/");
});

test("End, dialog scroll lock and independent scrolling preserve layout and position", async ({ page }) => {
  const view = page.locator("[data-scroll-study] .aq-scroll-viewport");
  const geometry = () => view.evaluate(n => {
    const { x, width } = n.getBoundingClientRect();
    return [x, width, n.clientWidth, n.scrollTop];
  });
  await view.press("End");
  await expect.poll(() => view.evaluate(n => n.scrollHeight - n.clientHeight - n.scrollTop)).toBeLessThan(1);
  const before = await geometry();
  expect(before[1]).toBe(before[2]);
  expect(before[3]).toBeGreaterThan(0);
  await page.getByText("Open dialog").click();
  const inside = page.getByRole("region", { name: "Dialog tracks" });
  await expect(inside).toBeVisible();
  await inside.press("End");
  await expect.poll(() => inside.evaluate(n => n.scrollTop)).toBeGreaterThan(0);
  expect(await geometry()).toEqual(before);
  await page.keyboard.press("Escape");
  await expect(inside).toBeHidden();
  expect(await geometry()).toEqual(before);
  await view.press("Home");
  await expect.poll(() => view.evaluate(n => n.scrollTop)).toBe(0);
});

test("a shell without a document scrollbar keeps the entire viewport", async ({page}) => {
  await page.setViewportSize({ width: 960, height: 2400 });
  const width = () => page.evaluate(() => document.documentElement.getBoundingClientRect().width);
  expect(await width()).toBe(960);
  await page.getByText("Open dialog").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await width()).toBe(960);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await width()).toBe(960);
});

test("drag moves the thumb without reflow, including compact and motion preferences", async ({page}) => {
  const live = page.locator("[data-scroll-study]");
  const pane = live.getByRole("region");
  const thumb = live.locator(".aq-scroll-thumb");
  const width = () => thumb.evaluate(n => getComputedStyle(n, "::before").width);
  await expect.poll(width).toBe("6px");
  const initial = await pane.boundingBox();
  await page.getByText("Compact", {exact:true}).first().click();
  await expect.poll(width).toBe("4px");
  await thumb.hover();
  await expect.poll(width).toBe("8px");
  const box = (await thumb.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(box.x + 10, box.y + box.height / 2 + 60, {steps:5});
  await expect(live.locator("[data-dragging]")).toHaveCount(1);
  expect(await pane.evaluate(n => n.scrollTop)).toBeGreaterThan(40);
  await page.mouse.up();
  await expect(live.locator("[data-dragging]")).toHaveCount(0);
  expect((await pane.boundingBox())?.width).toBe(initial?.width);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => thumb.evaluate(n=>getComputedStyle(n,"::before").transitionDuration)).toBe("0s");
});

test("bars disappear when content fits and disabled preserves the viewport", async ({page}) => {
  const live = page.locator("[data-scroll-study]");
  const thumb = live.locator(".aq-scroll-thumb");
  const pane = live.getByRole("region");
  await expect(thumb).toBeVisible();
  const width = () => pane.evaluate(n => n.clientWidth);
  const original = await width();
  await page.getByText("One track").click();
  await expect(thumb).toHaveCount(0);
  expect(await width()).toBe(original);
  await page.getByText("One track").click();
  await page.getByRole("button", {name:"hidden",exact:true}).click();
  await expect(thumb).toBeHidden();
  await pane.press("End");
  await expect.poll(() => pane.evaluate(n=>n.scrollTop+n.clientHeight===n.scrollHeight)).toBe(true);
  const offset = await pane.evaluate(n=>n.scrollTop);
  await page.getByRole("switch",{name:"Disabled"}).click();
  await expect(pane).toHaveAttribute("tabindex","-1");
  await expect(pane).toHaveCSS("overflow-y","hidden");
  await page.getByRole("switch",{name:"Disabled"}).click();
  expect(await pane.evaluate(n=>n.scrollTop)).toBe(offset);
  expect(await width()).toBe(original);
});

test("two-axis RTL keeps its rails inside a narrow host", async ({page}) => {
  await page.setViewportSize({width:320,height:680});
  const live = page.locator("[data-scroll-study]");
  await page.getByText("Right to left").click();
  await page.getByRole("button",{name:"both",exact:true}).click();
  const pane = live.getByRole("region");
  const rail = live.locator('[data-orientation="vertical"]');
  await expect(live.locator(".aq-scroll-thumb")).toHaveCount(2);
  expect((await rail.boundingBox())?.x).toBe((await pane.boundingBox())?.x);
  await pane.press("ArrowLeft");
  await expect.poll(()=>pane.evaluate(n=>n.scrollLeft)).toBeLessThan(0);
  await page.getByRole("button",{name:"horizontal",exact:true}).click();
  await expect(rail).toHaveCount(0);
  await expect(pane).toHaveCSS("overflow-y","hidden");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
