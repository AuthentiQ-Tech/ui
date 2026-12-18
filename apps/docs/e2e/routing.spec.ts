import { expect, test } from "@playwright/test";

test("keep both headings and the next action through a compact route change", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./components/routing-matrix/?contrast=high");
  for (const name of ["Touch", "Compact"]) await page.getByRole("switch", { name, exact: true }).press("Space");
  const cell = page.getByRole("checkbox").last();
  const restore = page.getByRole("button", { name: "Restore" });
  for (const width of [320, 639, 640, 679, 680]) {
    await page.setViewportSize({ width, height: 300 });
    await page.getByRole("switch", { name: "RTL" }).press("Space");
    await page.getByRole("checkbox").nth(13).focus();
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
  const cell = page.getByRole("checkbox", { name: "Radio R to 6" });
  await action("Choir").press("Space");
  await action("Message").press("Space");
  await cell.press("Space");
  await expect(cell).toBeChecked();
  await expect(page.getByText("Saved · Stream 1/2 · Radio 3/6")).toBeInViewport();
  const free = page.getByRole("checkbox", { name: "Radio R to 5" });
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
  const radio = page.getByRole("checkbox", { name: "Radio L to 1" });
  await expect(radio).toBeDisabled();
  await stream.press("Space");
  await radio.press("Space");
  await stream.press("Space");
  await expect(radio).toBeChecked();
  await expect(page.getByRole("checkbox", { name: "Stream L to 1" })).toBeDisabled();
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
  for (const width of [392, 393]) {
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
