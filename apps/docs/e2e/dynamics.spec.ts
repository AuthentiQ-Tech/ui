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
    const plot = (await stage.locator("[data-value-host] svg").boundingBox())!;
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

for (const slug of ["dynamics-editor", "decision-readout"]) {
  test(slug + " keeps the live trigger and its output together across interruption and recovery", async ({page}) => {
    await page.setViewportSize({ width: 320, height: 300 });
    await page.goto("./components/" + slug + "/");
    const live = page.getByRole("switch", { name: "Live frames" });
    const loss = page.getByRole("switch", { name: "Signal loss" });
    const stage = page.locator(".paper-scene");
    const editor = slug === "dynamics-editor";
    const result = editor ? stage.locator("[data-value-host] svg") : stage.getByRole("status");
    const marker = stage.locator("[data-operating-point]");
    const next = stage.getByRole("button", { name: editor ? "Recall dynamics" : "Restore speech" });
    await page.evaluate(() => document.fonts.ready);
    await live.evaluate(el => el.scrollIntoView({ block: "end" }));
    await expect(result).not.toBeInViewport();
    await live.press("Space");
    await expect(live).toBeFocused();
    await expect(live).toBeInViewport({ ratio: 1 });
    await expect(result).toBeInViewport({ ratio: 1 });
    const y = (await next.boundingBox())!.y;
    if (!editor) await expect(result).toHaveAttribute("aria-live", "off");
    const reading = () => editor ? marker.evaluate(el => el.style.left) : result.textContent();
    const first = await reading();
    await expect.poll(reading).not.toBe(first);
    await loss.press("Space");
    await expect(loss).toBeFocused();
    await expect(loss).toBeInViewport({ ratio: 1 });
    await expect(result).toBeInViewport({ ratio: 1 });
    if (editor) await expect(marker).toBeHidden();
    else {
      await expect(result.getByText("No data")).toHaveCount(3);
      await expect(page.getByRole("status", {name:"Monitor bar"}).getByText("No data")).toHaveCount(3);
    }
    expect((await next.boundingBox())!.y).toBe(y);
    await loss.press("Space");
    if (editor) await expect(marker).toBeVisible();
    else await expect(result.getByText("No data")).toHaveCount(0);
    expect((await next.boundingBox())!.y).toBe(y);
    await live.press("Space");
    if (editor) await expect(marker).toBeHidden();
    else await expect(result).toContainText("-3.2 dB");
  });
}

test("soft knee passes through the threshold marker and rolls only discrete readings", async ({page}) => {
  await page.goto("./components/dynamics-editor/");
  const stage = page.locator(".paper-scene");
  const width = page.getByLabel("Knee width");
  await width.fill("24");
  await width.press("Enter");
  const threshold = stage.getByRole("slider", { name: "Threshold" });
  const svg = (await stage.locator("[data-value-host] svg").boundingBox())!;
  const handle = (await threshold.boundingBox())!;
  // Lab at -18 dB, 4:1, 24 dB knee produces -20.25 dB.
  expect(handle.y + 22 - svg.y).toBeCloseTo(20.25 / 60 * svg.height, 1);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByRole("switch", { name: "Quarter speed" }).click();
  await stage.getByRole("button", { name: "Recall dynamics" }).click();
  await expect(stage.locator('[data-roll="down"]')).toHaveCount(1);
  await expect(stage.locator('[data-roll="up"]')).toHaveCount(1);
  await threshold.press("ArrowRight");
  await expect(threshold).toHaveAttribute("aria-valuenow", "-35.9");
});

test("compact switch focus clears the first letter in either direction", async ({page}) => {
  await page.goto("./components/dynamics-editor/");
  await page.getByRole("switch", {name: "Compact"}).click();
  for (const dir of ["ltr", "rtl"]) {
    await page.locator(".paper-scene").evaluate((el, direction) => { el.setAttribute("dir", direction); }, dir);
    for (const name of ["Live frames", "Signal loss"]) {
      const control = page.getByRole("switch", {name});
      await control.press("Space");
      const result = await control.evaluate(el => {
        const label = el.closest("label")!;
        const track = label.querySelector(".aq-switch-track")!;
        const style = getComputedStyle(track);
        const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
        const box = track.getBoundingClientRect();
        const text = label.lastElementChild!.getBoundingClientRect();
        return { ring, clearance: Math.max(box.left - text.right, text.left - box.right) - ring };
      });
      expect(result.ring).toBeGreaterThan(0);
      expect(result.clearance).toBeGreaterThanOrEqual(3);
      if (name === "Signal loss") await control.press("Space");
    }
    await page.getByRole("switch", {name:"Live frames"}).press("Space");
  }
});
