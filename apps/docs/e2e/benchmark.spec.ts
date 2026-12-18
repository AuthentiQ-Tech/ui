import { expect, test } from "@playwright/test";

test("48 strips stay under 33 ms", async ({ page }, info) => {
  await page.goto("./components/benchmark");
  const readout = page.getByText(/Median paint [0-9.]+ ms/);
  await expect(readout).toBeVisible({ timeout: 15000 });
  const text = (await readout.textContent()) ?? "";
  const median = Number(text.match(/[\d.]+/)?.[0]);
  console.log(`${info.project.name} median ${median} ms`);
  expect(median).toBeLessThan(33);
});
