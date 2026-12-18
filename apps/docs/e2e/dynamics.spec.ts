import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 320, height: 800 }, reducedMotion: "reduce" });

test("threshold limits, ratio reversal, cancellation and recovery", async ({page}) => {
  await page.goto("./components/dynamics-editor/");
  const stage = page.locator(".paper-scene");
  const knee = stage.getByRole("slider", {name:"Threshold"});
  const ratio = stage.getByRole("slider", {name:"Ratio"});
  const recall = stage.getByRole("button");
  await page.evaluate(() => document.fonts.ready);
  await stage.scrollIntoViewIfNeeded();
  const top = async () => (await recall.boundingBox())!.y;
  const y = await top();
  for (const key of ["Home", "ArrowRight", "End", "ArrowLeft"]) {
    await knee.press(key);
    await expect(knee).toBeFocused();
    const box = (await knee.boundingBox())!;
    const plot = (await stage.locator("svg").first().boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(plot.x - 24);
    expect(box.x + box.width).toBeLessThanOrEqual(plot.x + plot.width + 24);
    expect(await top()).toBe(y);
  }
  await expect(knee).toHaveAttribute("aria-valuenow", "-0.1");
  const thumb = ratio.locator(".aq-handle");
  expect(await thumb.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe("rgba(0, 0, 0, 0)");
  await thumb.hover();
  const box = (await thumb.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(box.x + 170, box.y + 20);
  await expect(ratio).toHaveAttribute("aria-valuenow", "20");
  await page.mouse.move(box.x + 140, box.y + 20);
  await expect(ratio).not.toHaveAttribute("aria-valuenow", "20");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(ratio).toHaveAttribute("aria-valuenow", "4");
  await expect(stage).toContainText("Saved -0.1 dB · 4.0:1");
  await ratio.press("ArrowUp");
  await expect(stage).toContainText("Saved -0.1 dB · 4.1:1");
  expect(await top()).toBe(y);
});

test("lost frame clears speech, depth and ride in place", async ({page}) => {
  await page.goto("./components/decision-readout/");
  const status = page.getByRole("status", {name:"Decisions"});
  const restore = page.getByRole("button", {name:"Restore speech"});
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 360, 680]) {
    await page.setViewportSize({width,height:800});
    const relativeTop = () => restore.evaluate(el => el.getBoundingClientRect().top - el.closest(".paper-scene")!.getBoundingClientRect().top);
    const y = await relativeTop();
    for (const [name, text] of [["Boost","+2.4 dB"],["Missing","No data"],["Idle","0.0 dB"]] as const) {
      const button = page.getByRole("button", {name,exact:true});
      await button.press("Space");
      await expect(button).toBeFocused();
      await expect(status).toContainText(text);
      if (name === "Missing") await expect(status.getByText("No data")).toHaveCount(3);
      expect(await relativeTop()).toBe(y);
    }
    await restore.click();
    await expect(status).toContainText("-3.2 dB");
  }
});

for (const editor of [true, false]) {
  test((editor ? "recall" : "frame selection") + " reveals the result without moving focus", async ({page}) => {
    await page.setViewportSize({width:320,height:editor ? 640 : 300});
    await page.goto(editor ? "./components/dynamics-editor/" : "./components/decision-readout/");
    const stage = page.locator(".paper-scene");
    const result = editor ? stage.getByRole("slider").first() : stage.getByRole("status");
    const trigger = stage.getByRole("button",{name:editor ? "Recall dynamics" : "Missing"});
    await trigger.evaluate(el => el.scrollIntoView({block:"start"}));
    await expect(result).not.toBeInViewport();
    await trigger.press("Space");
    await expect(trigger).toBeFocused();
    await expect(result).toBeInViewport({ratio:0.99});
    await expect(trigger).toBeInViewport({ratio:0.99});
  });
}

test("short editor leaves room for the Recall focus ring", async ({page}) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/dynamics-editor/");
  const recall = page.getByRole("button", {name:"Recall dynamics"});
  await recall.evaluate(el => el.scrollIntoView({block:"start"}));
  await recall.press("Space");
  await expect(recall).toBeFocused();
  await expect.poll(() => recall.evaluate(el => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(295);
});
