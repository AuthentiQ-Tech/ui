import { expect, test } from "@playwright/test";

for (const slug of ["timeline", "markers"]) {
  test(slug + " keeps a late cue focused across source changes", async ({page}) => {
    await page.setViewportSize({width:320,height:300});
    await page.goto("./components/" + slug + "/?mode=dark&contrast=high");
    const scene = page.locator(".paper-scene").first();
    const late = scene.getByRole("button", {name:/Closing prayer/});
    const result = scene.getByRole("status");
    const next = scene.getByRole("switch");
    for (const label of ["Long label","Compact"]) await page.getByRole("switch",{name:label}).click();
    await late.focus();
    const top = () => next.evaluate(el => el.getBoundingClientRect().top - document.querySelector("main")!.getBoundingClientRect().top);
    const y = await top();
    const mark = late.locator(".aq-cue-line > svg").last();
    await expect(mark).toBeHidden();
    await page.keyboard.press("l");
    await expect(mark).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(result).toHaveText("Locked · 0:07");
    await expect(result).toBeInViewport({ratio:1});
    await expect(late).toBeFocused();
    await expect(scene.locator("button[aria-current=true]")).toHaveAccessibleName(/Lead vocal/);
    expect(await top()).toBe(y);
    await page.keyboard.press("l");
    await page.keyboard.press("Space");
    await expect(result).toHaveText("File · 0:16");
    await expect(late).toHaveAttribute("aria-current","true");
    expect(await top()).toBe(y);
    const replay = page.getByRole("button",{name:"Replay from start"});
    await replay.press("l");
    await expect(replay).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(result).toHaveText("Locked · 0:16");
    await page.keyboard.press("l");
    await page.keyboard.press("Enter");
    await expect(result).toHaveText("File · 0:00");
    await expect(scene.locator("button[aria-current=true]")).toHaveAccessibleName(/Opening hymn/);
  });

  test(slug + " holds the next switch across row breaks", async ({page}) => {
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/" + slug + "/");
    await page.getByRole("switch",{name:"Long label"}).click();
    const scene = page.locator(".paper-scene").first();
    const group = scene.getByRole("group").first();
    const last = group.getByRole("button").last();
    for (const compact of [false,true]) {
      if (compact) await page.getByRole("switch",{name:"Compact"}).click();
      let previous = Infinity;
      const widths = slug === "markers"
        ? compact ? [320,334,335,359,360,391,392,504,505,680] : [320,350,351,367,368,399,400,524,525,680]
        : compact ? [320,435,436,680] : [320,447,448,680];
      for (const width of widths) {
        await page.setViewportSize({width,height:800});
        const height = await group.evaluate(el => el.clientHeight);
        const row = await last.evaluate(el => el.clientHeight);
        expect(row).toBeLessThanOrEqual(previous);
        previous = row;
        await last.press("Space");
        expect(await group.evaluate(el => el.clientHeight)).toBe(height);
        expect(await last.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
        await group.getByRole("button").first().press("Enter");
        expect(await group.evaluate(el => el.clientHeight)).toBe(height);
      }
    }
  });
}
