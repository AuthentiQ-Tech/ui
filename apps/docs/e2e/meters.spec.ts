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
  const cap = await ink(lane, 0.3, 0.005);
  expect(cap).not.toEqual(track);
  expect(await ink(lane, 0.7, 0.005)).not.toEqual(track);
  expect(await ink(lane, 0.7, 0.005)).not.toEqual(cap);
  expect(await ink(peer, 0.5, 0.5)).toEqual(before);
  await expect(gr).toHaveAttribute("aria-valuenow", "6");
  await expect.poll(() => ink(lane, 0.7, 0.005)).toEqual(track);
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
    await choose("Missing");
    await expect(meter).toHaveAttribute("aria-valuenow", gr ? "0" : "-60");
    await expect.poll(() => ink(meter, 0.25, 0.6)).toEqual(track);
  });
