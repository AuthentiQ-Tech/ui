import { studies } from "../src/studyCatalog";
import { expect, test } from "@playwright/test";

const pages = [
  "",
  "foundations/paper",
  "foundations/color",
  "foundations/type",
  "foundations/shape",
  "foundations/elevation",
  "foundations/motion",
  "foundations/state",
  "foundations/realtime",
  "foundations/theming",
  ...Object.keys(studies).map(slug => "components/" + slug),
  "icons",
  "illustrations",
  "showcase",
  "inventory",
];

const themes = [
  ["light", "standard"],
  ["dark", "standard"],
  ["light", "high"],
] as const;

for (const path of pages) {
  test(`no console errors on /${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(path === "" ? "./" : `./${path}`);
    await expect(page.getByRole("navigation", path.startsWith("components/") ? { name: "Component review" } : {})).toBeVisible();
    if (path.startsWith("components/")) {
      await expect(page.getByRole("navigation", { name: "Component review" })).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
}

for (const path of pages) {
  for (const [mode, contrast] of themes) {
    test(`screenshot /${path} ${mode} ${contrast}`, async ({ page }, info) => {
      await page.goto(`./${path}?mode=${mode}&contrast=${contrast}`);
      await expect(page.getByRole("navigation", path.startsWith("components/") ? { name: "Component review" } : {})).toBeVisible();
      await page.screenshot({
        path: `screenshots/${info.project.name}/${mode}-${contrast}/${path || "home"}.png`,
        fullPage: true,
      });
    });
  }
}
