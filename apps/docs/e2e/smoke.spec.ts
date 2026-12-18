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
  "components/button",
  "components/icon-button",
  "components/ripple",
  "components/fab",
  "components/button-group",
  "components/segmented-button",
  "components/split-button",
  "components/menu",
  "components/card",
  "components/divider",
  "components/checkbox",
  "components/radio-group",
  "components/switch",
  "components/chip",
  "components/badge",
  "components/status-indicator",
  "components/tooltip",
  "components/kbd",
  "components/text-field",
  "components/number-field",
  "components/select",
  "components/combobox",
  "components/list",
  "components/data-table",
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
    await expect(page.getByRole("navigation")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

for (const path of pages) {
  for (const [mode, contrast] of themes) {
    test(`screenshot /${path} ${mode} ${contrast}`, async ({ page }, info) => {
      await page.goto(`./${path}?mode=${mode}&contrast=${contrast}`);
      await expect(page.getByRole("navigation")).toBeVisible();
      await page.screenshot({
        path: `screenshots/${info.project.name}/${mode}-${contrast}/${path || "home"}.png`,
        fullPage: true,
      });
    });
  }
}
