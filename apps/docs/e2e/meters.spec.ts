import { expect, test, type Locator } from "@playwright/test";

// Sample fractions of the backing store, including at non-unit pixel ratios.
function ink(meter: Locator, x: number, y: number) {
  return meter
    .locator("canvas")
    .evaluate(
      (canvas: HTMLCanvasElement, [u, v]: [number, number]) =>
        Array.from(
          canvas.getContext("2d")!.getImageData(Math.floor(canvas.width * u), Math.floor(canvas.height * v), 1, 1)
            .data,
        ),
      [x, y] as [number, number],
    );
}

test("a sub-frame clip survives silence on only 03 and expires independently of reset", async ({ page }) => {
  await page.goto("./components/level-meter/");
  const lane = page.getByRole("meter", { name: "Strip 03" });
  const peer = page.getByRole("meter", { name: "Strip 02" });
  const gr = page.getByRole("meter", { name: "Strip compressor" });
  const replay = page.getByRole("button", { name: "Replay clip" });
  await replay.focus();
  await expect.poll(async () => (await ink(peer, 0.5, 0.5))[3]).toBe(255);
  const before = await ink(peer, 0.5, 0.5);
  await replay.press("Space");
  await expect(lane).toHaveAttribute("aria-valuetext", "-60 dBFS, clip latched");
  const track = await ink(lane, 0.5, 0.5);
  const cap = await ink(lane, 0.3, 0.018);
  expect(await ink(lane, 0.7, 0.018)).toEqual(cap);
  expect(cap).not.toEqual(track);
  expect(await ink(lane, 0.7, 0.005)).not.toEqual(track);
  expect(await ink(lane, 0.7, 0.005)).not.toEqual(cap);
  expect(await ink(peer, 0.5, 0.5)).toEqual(before);
  await expect(gr).toHaveAttribute("aria-valuenow", "6");
  await expect.poll(() => ink(lane, 0.7, 0.005)).toEqual(cap);
  expect(await ink(lane, 0.3, 0.005)).toEqual(cap);
  await page.getByRole("button", { name: "Reset 03" }).click();
  await expect(lane).toHaveAttribute("aria-valuetext", "-60 dBFS");
  await expect.poll(() => ink(lane, 0.3, 0.005)).toEqual(track);
  await expect(gr).toHaveAttribute("aria-valuenow", "6");
  await page.getByRole("button", { name: "12 dB" }).click();
  await expect(gr).toHaveAttribute("aria-valuenow", "12");
  expect(await ink(gr, 0.5, 0.49)).not.toEqual(track);
  expect(await ink(gr, 0.5, 0.51)).toEqual(track);
  await page.getByRole("button", { name: "Release" }).click();
  await expect(gr).toHaveAttribute("aria-valuenow", "0");
});

for (const gr of [false, true])
  test((gr ? "Reduction" : "RMS") + " follows samples through resize and missing input", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./components/" + (gr ? "gain-reduction-meter" : "level-meter") + "/");
    const meter = page.getByRole("meter", { name: "Lead vocal" });
    const choose = (name: string) => page.getByRole("button", { name: new RegExp("^" + name + "$", "i") }).click();
    await expect(meter).toHaveAttribute("aria-valuenow", gr ? "6" : "-18");
    await expect.poll(async () => (await ink(meter, 0.5, 0.25))[3]).toBe(255);
    const track = await ink(meter, gr ? 0.74 : 0.71, 0.25);
    expect(await ink(meter, gr ? 0.76 : 0.69, 0.25)).not.toEqual(track);
    const box = await meter.boundingBox();
    await choose("Loud");
    await expect(meter).toHaveAttribute("aria-valuenow", gr ? "12" : "-9");
    expect(await meter.boundingBox()).toEqual(box);
    await choose("Vertical");
    await page.setViewportSize({ width: 320, height: 740 });
    await expect
      .poll(() =>
        meter
          .locator("canvas")
          .evaluate(
            (c) =>
              c.clientHeight > c.clientWidth && (c as HTMLCanvasElement).height > (c as HTMLCanvasElement).width,
          ),
      )
      .toBe(true);
    await expect.poll(() => ink(meter, 0.25, gr ? 0.51 : 0.14)).toEqual(track);
    expect(await ink(meter, 0.25, gr ? 0.49 : 0.16)).not.toEqual(track);
    const positions = () => page.locator(".paper-scene canvas").evaluateAll((nodes) =>
      nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        const scene = node.closest(".paper-scene")!.getBoundingClientRect();
        return [rect.x - scene.x, rect.y - scene.y, rect.width, rect.height];
      }),
    );
    const anchored = await positions();
    await choose("Missing");
    await expect(meter).toHaveAttribute("aria-valuetext", "No signal");
    expect(await positions()).toEqual(anchored);
    await expect(meter).toHaveAttribute("aria-valuenow", gr ? "0" : "-60");
    await expect.poll(() => ink(meter, 0.25, 0.6)).toEqual(track);
    await choose("Silence");
    await expect(meter).toHaveAttribute("aria-valuetext", gr ? "0 dB reduction" : "-60 dBFS");
    expect(await positions()).toEqual(anchored);
  });

test("reset survives a stationary peak, a new orientation and reduction updates", async ({ page }) => {
  await page.goto("./components/level-meter/");
  const lane = page.getByRole("meter", { name: "Lead vocal" });
  const choose = (name: string) => page.getByRole("button", { name: new RegExp("^" + name + "$", "i") }).click();
  await choose("Clip");
  await expect(lane).toHaveAttribute("aria-valuetext", "-6 dBFS, clip latched");
  await choose("Reset clips");
  await expect(lane).toHaveAttribute("aria-valuetext", "-6 dBFS");
  await choose("Vertical");
  await page.getByText("Reduction", { exact: true }).click();
  await page.getByText("Stereo", { exact: true }).click();
  await choose("Peak");
  await expect(lane).toHaveAttribute("aria-valuetext", "0 dBFS");
  await choose("Mix");
  await choose("Clip");
  await expect(lane).toHaveAttribute("aria-valuetext", "0 dBFS, clip latched");
  await choose("Missing");
  await expect(lane).toHaveAttribute("aria-valuetext", "No signal, clip latched");
  await choose("Reset clips");
  await expect(lane).toHaveAttribute("aria-valuetext", "No signal");
});

test("touch stereo preserves the cap, held peak and shared reduction rail together", async ({ page }) => {
  await page.goto("./components/level-meter/");
  const lane = page.getByRole("meter", { name: "Lead vocal" });
  await page.getByRole("button", { name: /^vertical$/i }).click();
  await page.getByText("Stereo", { exact: true }).click();
  await page.getByText("Reduction", { exact: true }).click();
  await page.getByRole("button", { name: "Clip", exact: true }).click();
  await expect(lane).toHaveAttribute("aria-valuetext", "-6 dBFS, clip latched");
  await page.getByRole("button", { name: "Mix", exact: true }).click();
  await expect(lane).toHaveAttribute("aria-valuetext", "-18 dBFS, clip latched");
  // The left lane is 6 CSS pixels wide. Read all three marks in the same frame.
  const marks = await lane.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("2d")!;
    const pixel = (x: number, y: number) =>
      context.getImageData(Math.floor(x * canvas.width / 44), Math.floor(y * canvas.height / 256), 1, 1).data.join();
    return {
      cap: pixel(2, 3),
      held: pixel(3, 1),
      edge: pixel(18, 3),
      reduction: pixel(18, 18),
      track: pixel(4, 18),
      peak: pixel(4, 34),
    };
  });
  expect(marks.held).toEqual(marks.peak);
  expect(marks.edge).toEqual(marks.reduction);
  expect(new Set([marks.cap, marks.held, marks.edge, marks.track]).size).toBe(4);
});

test("search finds the complete export name from its peer", async ({ page }) => {
  await page.goto("./components/level-meter/");
  await page.getByRole("button", { name: "Search pages" }).click();
  const search = page.getByRole("combobox");
  await search.fill("GainReductionMeter");
  await expect(page.getByRole("option", { name: "Gain reduction meter" })).toBeVisible();
  await search.press("Enter");
  await expect(page.getByRole("heading", { name: "GainReductionMeter" })).toBeVisible();
});

test("one rounded 6 dB rail spans the final quarter below both RMS lanes", async ({ page }) => {
  await page.goto("./components/level-meter/");
  const pair = page.getByRole("meter", { name: "Stereo main bus" });
  await expect.poll(async () => (await ink(pair, 0.8, 30 / 32))[3]).toBe(255);
  const track = await ink(pair, 0.74, 30 / 32);
  expect(await ink(pair, 0.76, 30 / 32)).not.toEqual(track);
  for (const row of [11, 25]) expect(await ink(pair, 0.9, row / 32)).toEqual(track);
  expect((await ink(pair, 0.9, 27 / 32))[3]).toBe(0);
});

test("LUFS uses the measured half span, keeps zero averages and clears only the lost bus", async ({ page }) => {
  await page.goto("./components/loudness-meter/");
  const stream = page.getByRole("meter", { name: "Stream", exact: true });
  const radio = page.getByRole("meter", { name: "Radio" });
  const stage = page.getByRole("region", { name: "Playground" });
  await page.getByRole("button", { name: "Half" }).click();
  await expect(stream).toHaveAttribute("aria-valuetext", "-30.0 LUFS");
  await expect(stage.getByText("0.0 LUFS", { exact: true })).toHaveCount(2);
  const track = await ink(stream, 0.9, 0.5);
  expect(track[3]).toBe(255);
  await expect.poll(() => ink(stream, 0.51, 0.5)).toEqual(track);
  expect(await ink(stream, 0.49, 0.5)).not.toEqual(track);
  const peer = await ink(radio, 0.5, 0.5);
  const replay = page.getByRole("button", { name: "Replay dropout" });
  await replay.press("Space");
  await expect(replay).toBeFocused();
  await expect(stream).toHaveAttribute("aria-valuetext", "No signal");
  await expect(stage.getByText("No signal")).toHaveCount(3);
  await expect(page.getByText("+1.5 dB", { exact: true })).toBeVisible();
  await expect.poll(() => ink(stream, 0.1, 0.5)).toEqual(track);
  expect(await ink(radio, 0.5, 0.5)).toEqual(peer);
  await page.getByRole("button", { name: "Restore stream" }).click();
  await expect(stream).toHaveAttribute("aria-valuetext", "-15.4 LUFS");
  await expect(stage.getByText("−16.2 LUFS")).toBeVisible();
});

test("signed gain keeps the same end through zero and a narrow label wrap", async ({ page }) => {
  await page.goto("./components/leveler-readout/");
  const stage = page.getByRole("region", { name: "Playground" });
  const value = stage.locator("bdi").first();
  const end = () => value.evaluate((el) => el.getBoundingClientRect().right);
  await expect(value).toHaveText("−3.2 dB");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const right = await end();
  for (const [name, text] of [["Neutral", "0.0 dB"], ["Missing", "No signal"], ["Boost", "+4.8 dB"], ["Mix", "−3.2 dB"]] as const) {
    await page.getByRole("button", { name, exact: true }).press("Enter");
    await expect(value).toHaveText(text);
    expect(await end()).toBe(right);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const name of ["Long label", "Compact", "Dark", "High contrast"]) {
    await page.getByText(name, { exact: true }).click();
  }
  for (const width of [680, 420, 320, 680]) {
    await page.setViewportSize({ width, height: 480 });
    expect(await end()).toBe(await stage.locator("bdi").last().evaluate((el) => el.getBoundingClientRect().right));
    expect(await stage.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});

test("LUFS saturates without inheriting a clip cap, reset or stale value", async ({ page }) => {
  await page.goto("./components/loudness-meter/");
  const stage = page.getByRole("region", { name: "Playground" });
  const meter = stage.getByRole("meter");
  const choose = (name: string) => stage.getByRole("button", { name: new RegExp("^" + name + "$", "i") }).click();
  await choose("Zero");
  await expect(meter).toHaveAttribute("aria-valuetext", "0.0 LUFS");
  const fill = await ink(meter, 0.5, 0.5);
  await expect.poll(() => ink(meter, 0.995, 0.5)).toEqual(fill);
  await choose("Above");
  await expect(meter).toHaveAttribute("aria-valuenow", "0");
  await expect(meter).toHaveAttribute("aria-valuetext", "1.2 LUFS");
  await expect(stage.getByText("1.2 LUFS", { exact: true })).toBeVisible();
  await choose("Missing");
  await expect(meter).toHaveAttribute("aria-valuetext", "No signal");
  await expect.poll(() => ink(meter, 0.5, 0.5)).not.toEqual(fill);
  const track = await ink(meter, 0.5, 0.5);
  expect(await ink(meter, 0.995, 0.5)).toEqual(track);
  await choose("Below");
  await expect(meter).toHaveAttribute("aria-valuetext", "-72.0 LUFS");
  await expect(meter).toHaveAttribute("aria-valuenow", "-60");
  await choose("Mix");
  await expect(meter).toHaveAttribute("aria-valuetext", "-15.4 LUFS");
  expect(await ink(meter, 0.995, 0.5)).toEqual(track);
  for (const name of ["Short-term", "Integrated", "Short-term"]) {
    await stage.getByRole("switch", { name }).click();
  }
  await expect(stage.getByText("−16.2 LUFS")).toBeVisible();
  await expect(stage.getByText("−16.0 LUFS")).toHaveCount(0);
});

test("signed gain cannot rewrap its label or move adjacent rows at the wrap threshold", async ({ page }) => {
  await page.goto("./components/leveler-readout/");
  await page.getByText("Long label", { exact: true }).click();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const stage = page.locator(".paper-scene");
  for (const width of [350, 362, 320]) {
    await page.setViewportSize({ width, height: 740 });
    const rows = () => stage.locator("bdi").evaluateAll(els =>
      els.map(el => el.getBoundingClientRect().top - el.closest(".paper-scene")!.getBoundingClientRect().top));
    const initial = await rows();
    for (const [name, text] of [["Neutral", "0.0 dB"], ["Near Zero", "0.0 dB"], ["Missing", "No signal"], ["Mix", "−3.2 dB"]] as const) {
      await page.getByRole("button", { name: new RegExp("^" + name + "$", "i") }).click();
      await expect(stage.locator("bdi").first()).toHaveText(text);
      expect(await rows()).toEqual(initial);
    }
  }
});

test("docs search finds both reading exports by their complete names", async ({ page }) => {
  await page.goto("./components/loudness-meter/");
  for (const name of ["LevelerReadout", "LoudnessMeter"]) {
    await page.getByRole("button", { name: "Search pages" }).click();
    const search = page.getByRole("combobox");
    await search.fill(name);
    await search.press("Enter");
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  }
});
