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
    // A full-page capture cannot reveal an unintended second scroll owner.
    const stray = await page.evaluate(() => Array.from(document.querySelectorAll("body *"))
      .filter(el => {
        if (!el.clientWidth || el.classList.contains("aq-scroll-viewport")) return false;
        const style = getComputedStyle(el);
        return (el.scrollHeight > el.clientHeight && /^(auto|scroll)$/.test(style.overflowY)) ||
          (el.scrollWidth > el.clientWidth && /^(auto|scroll)$/.test(style.overflowX));
      }).map(el => el.outerHTML.slice(0, 120)));
    expect(stray).toEqual([]);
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
        // Expand only the outer reading viewport for the gallery capture.
        // Keep all component scroll regions at their real study dimensions.
        style: ".aq-scroll-view:has(> .aq-doc-page) { height: auto !important; }",
      });
    });
  }
}
