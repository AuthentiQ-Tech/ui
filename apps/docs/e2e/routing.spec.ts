import { expect, test } from "@playwright/test";

test("keep both headings and the next action through a compact route change", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./components/routing-matrix/?contrast=high");
  for (const name of ["Touch", "Compact"])
    await page.getByRole("switch", { name, exact: true }).press("Space");
  const grid = page.getByRole("group", { name: "Routes", exact: true });
  const cell = grid.getByRole("checkbox", { name: "Audience microphones to Lobby" });
  const restore = page.getByRole("button", { name: "Restore" });
  for (const width of [320, 639, 640, 679, 680]) {
    await page.setViewportSize({ width, height: 300 });
    await page.getByRole("switch", { name: "RTL" }).press("Space");
    await grid.getByRole("checkbox", { name: "Audience microphones to Recording booth" }).focus();
    if (browserName === "webkit") await cell.focus();
    else await page.keyboard.press("Tab");
    await expect(cell).toBeFocused();
    const gap = await cell.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const source = el.closest("tr")!.firstElementChild!.getBoundingClientRect();
      const host = el.closest('[role="group"]')!.getBoundingClientRect();
      return (
        Math.min(
          rect.left - host.left,
          host.right - rect.right,
          Math.max(rect.left - source.right, source.left - rect.right),
        ) - 5
      );
    });
    expect(gap).toBeGreaterThanOrEqual(0);
    await expect(page.getByRole("columnheader", { name: "Lobby" })).toBeInViewport({ ratio: 1 });
    const before = await restore.boundingBox();
    await page.keyboard.press("Space");
    await expect(cell).toBeChecked();
    expect(await restore.boundingBox()).toEqual(before);
    await restore.press("Space");
    await expect(cell).not.toBeChecked();
  }
});

test("interrupt recall during a held route, then reject and retry", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("./showcase/?mode=dark");
  const action = (name: string) => page.getByRole("button", { name, exact: true });
  const cell = page.getByRole("radio", { name: "Radio R to 6" });
  await action("Choir").press("Space");
  await action("Message").press("Space");
  await cell.press("Space");
  await expect(cell).toBeChecked();
  await expect(page.getByText("Saved · Stream 1/2 · Radio 3/6")).toBeInViewport();
  const free = page.getByRole("radio", { name: "Radio R to 5" });
  await free.focus();
  await page.keyboard.down("Space");
  await page.keyboard.press("l");
  await expect(free).toBeDisabled();
  await expect(page.getByRole("group", { name: "Interface" })).toBeFocused();
  await page.keyboard.press("l");
  await page.keyboard.up("Space");
  await expect(cell).toBeChecked();
  await expect(action("Accept")).toBeDisabled();
  await expect(action("Welcome")).toHaveAttribute("aria-pressed", "true");
  await expect(action("Choir")).toHaveAttribute("aria-current", "true");
  await free.press("Space");
  await expect(free).toBeChecked();
  for (const reply of ["Reject", "Accept"]) {
    await action("Message").press("Space");
    await action(reply).press("Space");
    await expect(action("Message")).toHaveAttribute("aria-pressed", String(reply === "Accept"));
    await expect(free).toBeChecked();
  }
});

test("restoring a device cannot steal Radio's output", async ({ page }) => {
  await page.goto("./showcase/");
  const stream = page.getByRole("switch", { name: "Stream device" });
  const radio = page.getByRole("radio", { name: "Radio L to 1" });
  await expect(radio).toBeDisabled();
  await stream.press("Space");
  await radio.press("Space");
  await stream.press("Space");
  await expect(radio).toBeChecked();
  await expect(page.getByRole("radio", { name: "Stream L to 1" })).toBeDisabled();
  await expect(page.getByText("Saved · Stream 3/2 · Radio 1/4")).toBeVisible();
});

test("a held scene cannot cross a connection change on either side of the wrap", async ({ page }) => {
  await page.goto("./showcase/");
  const message = page.getByRole("button", { name: "Message", exact: true });
  const reject = page.getByRole("button", { name: "Reject", exact: true });
  const position = () =>
    page
      .getByRole("group", { name: "Take" })
      .evaluate((el) => el.getBoundingClientRect().top - el.closest("section")!.getBoundingClientRect().top);
  await page.evaluate(() => document.fonts.ready);
  for (const width of [392, 393, 440, 441]) {
    await page.setViewportSize({ width, height: 300 });
    const before = await position();
    await message.hover();
    await page.mouse.down();
    await page.keyboard.press("l");
    await page.keyboard.press("l");
    await page.mouse.up();
    await expect(reject).toBeDisabled();
    await message.press("Space");
    await expect(reject).toBeEnabled();
    await reject.press("Space");
    expect(await position()).toBe(before);
  }
});

test("single assignments skip reserved channels and keep the source in view", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("./components/routing-matrix/");
  const group = page.getByRole("group", { name: "Monitor outputs" });
  const [first, blocked, last] = await group.getByRole("radio").all();
  await expect(first!).toBeChecked();
  await expect(blocked!).toBeDisabled();
  await first!.press("ArrowRight");
  await expect(last!).toBeChecked();
  await expect(last!).toBeFocused();
  await expect(first!).not.toBeChecked();
  await expect(group.getByRole("rowheader")).toBeInViewport({ ratio: 1 });
  await expect(page.getByText("Headphones · Channel 3")).toBeInViewport({ ratio: 1 });
  await last!.press("Space");
  await expect(last!).toBeChecked();
  await last!.press("ArrowLeft");
  await expect(first!).toBeChecked();
});

test("a moving viewport preserves full headings and the focused route", async ({ page }) => {
  await page.goto("./components/routing-matrix/");
  const grid = page.getByRole("group", { name: "Routes", exact: true });
  const input = grid.getByRole("checkbox", { name: "Choir to Lobby" });
  await input.focus();
  for (const width of [679, 320, 375, 376, 455, 456, 535, 536, 615, 616, 640]) {
    await page.setViewportSize({ width, height: 780 });
    await expect
      .poll(() =>
        input.evaluate((el) => {
          const viewport = el.closest('[role="group"]')!.getBoundingClientRect();
          const source = el.closest("tr")!.firstElementChild!.getBoundingClientRect();
          const cell = el.closest("td")!.getBoundingClientRect();
          return cell.left >= source.right && cell.right <= viewport.right;
        }),
      )
      .toBe(true);
    await expect(input).toBeFocused();
  }
});

test("both devices recover without stealing a reassigned channel", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("./showcase/");
  const device = page.getByRole("switch", { name: "Radio device" });
  await device.press("Space");
  await page.getByRole("radio", { name: "Stream R to 4" }).press("Space");
  await device.press("Space");
  await expect(device).toBeFocused();
  await expect(page.getByText("Channels 3/2")).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("radio", { name: "Stream R to 4" })).toBeChecked();
  await expect(page.getByRole("radio", { name: "Radio R to 2" })).toBeChecked();
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(4);
});

test("a rejected recall keeps the requested scene focused and its outcome visible", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("./showcase/");
  const message = page.getByRole("button", { name: "Message", exact: true });
  await message.press("Space");
  await page.getByRole("button", { name: "Reject" }).press("Space");
  await expect(message).toBeFocused();
  await expect(message).toBeInViewport({ ratio: 1 });
  await expect(page.getByText("Rejected · Welcome · Pulpit")).toBeInViewport({ ratio: 1 });
  await message.press("Space");
  await page.getByRole("button", { name: "Accept" }).press("Space");
  await expect(message).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Accepted · Message · Pulpit")).toBeInViewport({ ratio: 1 });
});

test.describe("direct route activation", () => {
  test.use({ hasTouch: true });
  for (const gesture of ["tap", "click"] as const) {
    test(gesture + " assigns the visible target on first contact without moving it", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 300 });
      await page.goto("./showcase/?mode=dark");
      await page.getByRole("switch", { name: "Radio device" }).click();
      const target = page.getByRole("radio", { name: "Stream L to 3" });
      await target.scrollIntoViewIfNeeded();
      const before = (await target.boundingBox())!;
      const x = before.x + before.width / 2;
      const y = before.y + before.height / 2;
      if (gesture === "tap") await page.touchscreen.tap(x, y);
      else {
        await page.mouse.move(x, y);
        await page.mouse.down();
        expect(await target.boundingBox()).toEqual(before);
        await page.mouse.up();
      }
      await expect(target).toBeChecked();
      expect(await target.boundingBox()).toEqual(before);
      await expect(page.getByText("Saved · Stream 3/2 · Radio off")).toHaveCount(1);
    });
  }
});
