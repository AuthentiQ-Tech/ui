import { expect, test } from "@playwright/test";

for (const slug of ["fader", "knob"]) {
  test(slug + " previews, cancels, recovers and commits one edit", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const host = page.getByRole("group", { name: "Channel", exact: true });
    const slider = host.getByRole("slider");
    const initial = slug === "fader" ? "-6" : "3.2";
    await expect(slider).toHaveAttribute("aria-valuenow", initial);
    await slider.hover();
    await page.keyboard.down("Shift");
    await page.mouse.down();
    const box = (await slider.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 - 32);
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "-5" : "5");
    await page.keyboard.press("Escape");
    await page.mouse.up();
    await page.keyboard.up("Shift");
    await expect(slider).toHaveAttribute("aria-valuenow", initial);
    await expect(host).toContainText("Commits · 0");
    await slider.hover();
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y - 50);
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuetext", "24 dB");
    await expect(host).toContainText("Commits · 1");
    await slider.press("ArrowDown");
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "23.5" : "23.9");
    await page.getByRole("button", { name: "Missing value" }).click();
    await expect(slider).toHaveAttribute("aria-valuenow", "0");
    await slider.hover();
    await page.keyboard.down("Shift");
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 - 32);
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "1" : "1.8");
    await page.keyboard.up("Shift");
    await page.mouse.up();
    await expect(slider).toHaveAttribute("aria-valuenow", slug === "fader" ? "1" : "1.8");
    await expect(host).toContainText("Commits · 1");
    await page.getByRole("switch", { name: "Disabled" }).click();
    await expect(slider).toHaveAttribute("aria-disabled", "true");
  });
}

test("the strip cap stays inside its target without moving Pan", async ({ page }) => {
  await page.goto("./components/channel-strip/");
  const fader = page.getByRole("slider", { name: "Pulpit fader" });
  const pan = page.getByRole("slider", { name: "Pulpit pan" });
  await fader.focus();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const unitEdge = () => page.locator(".paper-scene [data-gain-reading] .aq-number")
    .evaluate(el => el.getBoundingClientRect().right);
  const right = await unitEdge();
  const before = await pan.boundingBox();
  for (const key of ["Home", "End"]) {
    await fader.press(key);
    const rail = (await fader.boundingBox())!;
    const cap = (await fader.locator("[data-cap]").boundingBox())!;
    expect(cap.y - rail.y).toBeCloseTo(key === "Home" ? rail.height - cap.height : 0);
    expect(await pan.boundingBox()).toEqual(before);
    expect(await unitEdge()).toBeCloseTo(right, 1);
  }
});

for (const slug of ["fader", "knob"]) {
  test(slug + " compares sizes and tapers without shifting adjacent values", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto("./components/" + slug + "/");
    const sizes = page.getByRole("region", { name: "Size comparison" });
    const targets = sizes.getByRole("slider");
    await expect(targets).toHaveCount(slug === "fader" ? 2 : 3);
    await page.evaluate(() => document.fonts.ready);
    expect(await targets.evaluateAll(items => items.map(el => [el.clientWidth, el.clientHeight])))
      .toEqual(slug === "fader" ? [[44, 192], [56, 256]] : [[48, 48], [64, 64], [80, 80]]);
    const travel = page.getByRole("region", { name: "Taper comparison" });
    const send = travel.getByRole("slider", { name: "Send" });
    const frequency = travel.getByRole("slider", { name: "Frequency" });
    await frequency.focus();
    await travel.scrollIntoViewIfNeeded();
    const before = (await send.boundingBox())!;
    expect((await frequency.boundingBox())!.y).toBeCloseTo(before.y);
    if (slug === "fader") {
      const cap = (await send.locator("[data-cap]").boundingBox())!;
      expect(cap.y - before.y).toBeCloseTo((before.height - cap.height) / 4);
    } else {
      await expect(send.locator("[data-sweep]")).toHaveAttribute("stroke-dasharray", "0.75 1");
      await expect(send.locator("[data-needle]")).toHaveAttribute("style", /rotate\(67.5deg\)/);
    }
    for (const [key, expected] of [["End", "20000"], ["Home", "20"]] as const) {
      await frequency.press(key);
      await expect(frequency).toHaveAttribute("aria-valuenow", expected);
      expect(await send.boundingBox()).toEqual(before);
    }
    await frequency.dblclick();
    await expect(frequency).toHaveAttribute("aria-valuenow", "1000");
  });

  test(slug + " replays feedback in place and respects reduced motion", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const motion = page.getByRole("region", { name: "Gesture replay" });
    const speed = motion.getByRole("switch");
    const feedback = motion.locator(".aq-dial-face, .aq-fader-grip");
    const duration = () => feedback.evaluate(el => parseFloat(getComputedStyle(el).transitionDuration));
    const normal = await duration();
    expect(normal).toBeGreaterThan(0);
    await speed.click();
    expect(await duration()).toBeCloseTo(4 * normal);
    await speed.click();
    const button = motion.getByRole("button");
    await button.hover();
    // Record each state at the mutation. Polling can skip a short pose on WebKit.
    const poses = await motion.evaluate(root => {
      const frame = root.querySelector("[data-frame]")!;
      const toggle = root.querySelector('[role="switch"]')!;
      const position = () => {
        const { x, y, width, height } = toggle.getBoundingClientRect();
        return [x, y, width, height];
      };
      const initial = position();
      const states: string[] = [];
      return new Promise<string[]>((resolve, reject) => {
        const observer = new MutationObserver(() => {
          const pose = frame.getAttribute("data-frame")!;
          states.push(pose);
          if (position().some((v, i) => v !== initial[i])) reject(new Error("Switch moved at " + pose));
          if (pose === "Rest") {
            observer.disconnect();
            resolve(states);
          }
        });
        observer.observe(frame, { attributes: true, attributeFilter: ["data-frame"] });
        root.querySelector("button")!.click();
      });
    });
    expect(poses).toEqual(["Hover", "Press", "Drag", "Release", "Rest"]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(duration).toBe(0);
  });
}
