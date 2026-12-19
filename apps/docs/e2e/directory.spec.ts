import { expect, test } from "@playwright/test";
import { studies } from "../src/studyCatalog";

for (const width of [320, 768, 1280]) {
  test("directory search and recovery at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("./?mode=dark&density=compact&contrast=high");
    const group = page.getByRole("region", { name: "Component directory" });
    const input = group.getByRole("textbox");
    const links = group.getByRole("link");
    await expect(links).toHaveCount(Object.keys(studies).length);
    const host = page.getByRole("region", { name: "Documentation" });
    expect(await host.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
    await input.fill("gain");
    await expect(links).toHaveCount(1);
    await expect(links).toBeInViewport({ ratio: 1 });
    await expect(input).toBeFocused();
    await expect(group.getByRole("status")).toHaveText("1 result");
    await input.fill("no such control");
    await expect(group.getByRole("status")).toBeInViewport();
    await group.getByRole("button", { name: "Clear" }).click();
    await expect(input).toBeFocused();
    await expect(links).toHaveCount(Object.keys(studies).length);
    await input.fill("routing matrix");
    await links.press("Enter");
    await expect(page).toHaveTitle("Routing matrix · AuthentiQ UI");
    await expect(page).toHaveURL(/routing-matrix\/.+mode=dark/);
    await page.goBack();
    await expect(input).toHaveValue("routing matrix");
    await expect(links).toBeInViewport();
  });
}
