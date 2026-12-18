import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { checkLayout } from "@authentiq-tech/web/review";
import manifest from "@authentiq-tech/icons/manifest.json" with { type: "json" };

const { components } = JSON.parse(readFileSync("../../packages/web/dist/components.json", "utf8")) as {
  components: { slug: string }[];
};
const bounds = ["left", "top", "width", "height"] as const;
test.use({ reducedMotion: "reduce" });

for (const { slug } of components) {
  test("component host fits across widths · " + slug, async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const main = page.locator("main");
    await expect(main.locator("h1").first()).toBeVisible();
    await expect(main.locator("h1").first()).not.toHaveText("Inventory");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    let baseline: number[][] | undefined;
    for (const width of [320, 350, 411, 768, 1024, 320]) {
      await page.setViewportSize({ width, height: 740 });
      const errors = await main.evaluate(root => [root, ...root.querySelectorAll(".paper-scene")]
        .flatMap(el => el.scrollWidth > el.clientWidth + 1 || !el.clientWidth
          ? [[el.tagName, el.clientWidth, el.scrollWidth]] : []));
      expect(errors, slug + " at " + width).toEqual([]);
      if (width === 320) {
        // Radix mounts overflow rails after resize. Check the actual rail at
        // both endpoints before comparing sections that include its gutter.
        if (slug === "data-table") {
          await expect.poll(() => main.locator(".aq-table > .aq-scroll-viewport").evaluateAll(views =>
            views.filter(view => (view.scrollWidth > view.clientWidth) !==
              !!view.parentElement?.querySelector(':scope > .aq-scroll-rail[data-orientation="horizontal"]')).length
          )).toBe(0);
        }
        // Resize the mounted example back to its original width. Measure the
        // sections and stage rather than live ink, which may legitimately move.
        const layout = await main.evaluate(async root => {
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const box = root.getBoundingClientRect();
          return [...root.querySelectorAll(":scope > *, .paper-scene")].map(item => {
            const rect = item.getBoundingClientRect();
            return [rect.left - box.left, rect.top - box.top, rect.width, rect.height];
          });
        });
        baseline ??= layout;
        expect(layout, slug + " after returning to 320px").toEqual(baseline);
      }
    }
  });
}

for (const scenes of [false, true]) {
  const route = scenes ? "illustrations" : "icons";
  test(route + " · every export fits its slot with room for its caption", async ({ page }) => {
    await page.goto("./" + route);
    const figures = page.locator("figure");
    // The rejected teaching SVG must never become a product export.
    expect(manifest.icons.filter(item => "file" in item).map(item => item.name)).toEqual(["style-dont"]);
    const names = manifest.icons.filter(item => !("file" in item) && ("illustrationGroup" in item) === scenes)
      .map(item => item.import.split(" ")[2]).sort();
    await expect(figures).toHaveCount(names.length);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (const width of [320, 350, 639, 640, 768, 1024]) {
      await page.setViewportSize({ width, height: 740 });
      const results = await figures.evaluateAll(nodes => nodes.map(el => {
        const slot = el.getBoundingClientRect();
        const caption = el.querySelector("figcaption")!;
        const art = el.querySelector("svg")!.getBoundingClientRect();
        const box = caption.getBoundingClientRect();
        return {
          name: caption.querySelector("span")!.textContent!.replace(/^\d+\. /, ""),
          fits: art.width > 0 && art.height > 0 && art.left >= slot.left - 0.5 &&
            art.right <= slot.right + 0.5 && art.top >= slot.top - 0.5 && art.bottom <= box.top + 0.5 &&
            box.bottom <= slot.bottom + 0.5 && el.scrollWidth <= el.clientWidth + 1,
        };
      }));
      expect(results.map(item => item.name).sort()).toEqual(names);
      expect(results.filter(item => !item.fits), route + " at " + width).toEqual([]);
    }
  });
}

test("gain · changing the value keeps every baseline and end aligned", async ({ page }) => {
  await page.goto("./components/leveler-readout/");
  await page.getByText("Long label", { exact: true }).click();
  const host = page.locator(".paper-scene");
  const values = { Mix: "−3.2 dB", Neutral: "0.0 dB", "Near Zero": "0.0 dB", Missing: "No signal", Boost: "+4.8 dB" };
  await checkLayout({
    host, widths: [320, 344, 350, 356, 362, 370, 380, 420],
    resize: width => page.setViewportSize({ width, height: 740 }),
    states: Object.entries(values).map(([name, text]) => ({ name, apply: async () => {
      await page.getByRole("button", { name: new RegExp("^" + name + "$", "i") }).click();
      await expect(host.locator("bdi").first()).toHaveText(text);
    }})),
    landmarks: { bdi: ["top", "right"], p: bounds },
  });
});

test("icon · action, glyph and title keep their slots across the wrap", async ({ page }) => {
  await page.goto("./components/top-app-bar/");
  const host = page.locator("[data-bar-live] header");
  await page.getByText("Long labels").click();
  await checkLayout({
    host, widths: [320, 364, 372, 378, 384, 392, 400, 420],
    resize: width => page.setViewportSize({ width, height: 740 }),
    states: ["Play", "Pause", "Play"].map(name => ({ name, apply: async () => {
      const button = host.getByRole("button", { name: /^(Play|Pause)$/ });
      if ((await button.innerText()).trim() !== name) await button.press("Space");
      await expect(button).toHaveAccessibleName(name);
    }})),
    landmarks: { "button:has(svg[data-morph])": bounds, "svg[data-morph]": bounds, p: bounds },
  });
});

test("illustration · replay leaves the scene and its neighbors in place", async ({ page }) => {
  await page.goto("./illustrations");
  const replay = page.getByRole("button", { name: "Replay NoRecordingsIllustration" });
  const host = page.locator("figure").filter({ has: replay });
  await checkLayout({
    host, widths: [320, 350, 639, 640, 768, 1024],
    resize: width => page.setViewportSize({ width, height: 740 }),
    states: [
      { name: "rest", apply: async () => {
        const groups = page.getByRole("group", { name: "Illustration groups" });
        await groups.getByRole("button", { name: "Setup" }).click();
        await expect(replay).toHaveCount(0);
        await groups.getByRole("button", { name: "All" }).click();
        await replay.focus();
        await expect(replay.locator("svg")).not.toHaveAttribute("data-animate", "enter");
      } },
      { name: "replay", apply: async () => {
        await replay.press("Enter");
        await expect(replay.locator("svg")).toHaveAttribute("data-animate", "enter");
        await expect(replay.locator("svg")).toBeVisible();
        await expect(replay).toBeFocused();
      } },
    ],
    landmarks: { svg: bounds, button: bounds, figcaption: bounds },
  });
});

test("guard detects a moved neighbor even with the same right edge", async ({ page }) => {
  await page.setContent('<section><div style="height:35px">Channel</div><p>Choir</p></section>');
  const host = page.locator("section");
  await expect(checkLayout({
    host, widths: [350], resize: width => page.setViewportSize({ width, height: 740 }),
    states: [
      { name: "cut", apply: async () => {} },
      { name: "zero", apply: () => host.locator("div").evaluate(el => { el.style.height = "20px"; }) },
    ],
    landmarks: { p: ["right", "top"] },
  })).rejects.toThrow(/350px.*zero.*top changed/);
});

test("corrections · all nine pairs load and lead to real examples", async ({ page }) => {
  await page.goto("./foundations/paper/#corrections");
  const gallery = page.getByRole("region", { name: "Before and after" });
  await expect(gallery.getByRole("article")).toHaveCount(9);
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 760 });
    const pictures = gallery.getByRole("img");
    await expect(pictures).toHaveCount(18);
    for (const image of await pictures.all()) {
      await image.scrollIntoViewIfNeeded();
      const matches = await image.evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        return Number(img.getAttribute("width")) === img.naturalWidth &&
          Number(img.getAttribute("height")) === img.naturalHeight;
      });
      expect(matches, "Reserve the correct space before loading each frame").toBe(true);
    }
    expect(await gallery.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  for (const slug of ["level-meter", "leveler-readout", "top-app-bar", "empty-state", "pan", "transport-toggles", "strip-bank", "eq-editor", "dynamics-editor"]) {
    await expect(gallery.locator('a[href$="/components/' + slug + '/"]')).toHaveCount(1);
  }
});

for (const slug of ["fader", "knob"]) {
  test(slug + " keeps channel readings and the next row fixed through zero", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    await page.getByRole("switch", { name: "Long label" }).click();
    const host = page.getByRole("group", { name: "Channel", exact: true });
    const slider = host.getByRole("slider");
    await checkLayout({
      host,
      widths: slug === "fader" ? [320, 395, 396, 680] : [320, 331, 332, 335, 336, 342, 343, 344, 345, 428, 429, 680],
      resize: width => page.setViewportSize({ width, height: 900 }),
      states: ["Home", "Zero", "End"].map(name => ({
        name,
        apply: async () => {
          if (name === "Zero") await slider.click({ modifiers: ["Alt"] });
          else await slider.press(name);
          await expect(slider).toHaveAttribute("aria-valuenow", name === "Zero" ? "0" : name === "End" ? "24" : slug === "fader" ? "-24" : "-12");
        },
      })),
      landmarks: { '[role="slider"]': bounds, p: bounds, "p bdi": ["top", "right"] },
    });
  });
}

test("touch trim wraps both readings together", async ({ page }) => {
  await page.goto("./components/fader/");
  await page.getByRole("switch", { name: "Touch", exact: true }).click();
  await page.getByRole("switch", { name: "Long label" }).click();
  const group = page.getByRole("group", { name: "Channel", exact: true });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  for (const width of [320, 321, 322, 323, 324, 328, 340]) {
    await page.setViewportSize({ width, height: 900 });
    for (const key of ["Home", "End"]) {
      await group.getByRole("slider").press(key);
      const [preview, saved] = await group.locator("p bdi").evaluateAll(nodes =>
        nodes.map(node => [node.parentElement?.offsetHeight, node.getBoundingClientRect().right]));
      expect(preview).toEqual(saved);
    }
  }
});

for (const slug of ["pan", "value-scrub-field", "channel-strip", "parameter-row"]) {
  test(slug + " keeps neighbors still through signed travel", async ({ page }) => {
    await page.goto("./components/" + slug + "/");
    const study = slug === "pan" || slug === "value-scrub-field" || slug === "parameter-row";
    const slider = study ? page.locator(".paper-scene [role=slider]") : page.locator(".paper-scene").getByRole("slider", { name: "Pulpit pan" });
    const neighbor = slug === "parameter-row" ? page.getByRole("button", { name: "Recall threshold" })
      : study ? page.getByText(/^Commits ·/)
      : slider.locator("../..").getByRole("group").last();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    if (study) {
      await page.getByText("Compact", { exact: true }).click();
      await page.getByText("Long label").click();
    }
    for (const width of [320, 424, 426, 428, 640, 768]) {
      await page.setViewportSize({ width, height: 840 });
      await slider.press("Home");
      const read = () => neighbor.evaluate(el => {
        const box = el.getBoundingClientRect();
        return [box.x, box.y, box.width, box.height];
      });
      const before = await read();
      await slider.press("End");
      expect(await read()).toEqual(before);
      await expect(slider).toBeFocused();
    }
  });
}

test.describe("Strip controls", () => {
  test.use({ reducedMotion: "no-preference", viewport: { width: 320, height: 840 } });

  test("signed recall and reversal keep the saved reading clear of the field", async ({ page }) => {
    await page.goto("./components/parameter-row/");
    await page.getByText("Long label").click();
    const scene = page.locator(".paper-scene");
    const slider = scene.getByRole("slider");
    const saved = scene.locator("bdi");
    const recall = scene.getByRole("button");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (const width of [320, 411, 412, 413, 420, 500]) {
      await page.setViewportSize({ width, height: 840 });
      const name = scene.locator("[data-value-host] > span").first();
      const lines = await name.evaluate(el => el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
      expect(lines, "Widening the host must not squeeze the name beside the field").toBeLessThanOrEqual(2);
      await slider.focus();
      const before = await recall.boundingBox();
      for (const key of ["ArrowUp", "ArrowDown"]) {
        await slider.press(key);
        await expect(saved).toHaveText(key === "ArrowUp" ? "−9.9 dB" : "−10.0 dB");
        await expect(slider).toBeFocused();
        expect(await recall.boundingBox()).toEqual(before);
        expect(await saved.evaluate(el => el.getBoundingClientRect().left -
          el.closest("[data-value-host]")!.querySelector("[role=slider]")!.getBoundingClientRect().right)).toBeGreaterThanOrEqual(12);
      }
    }
    await page.getByText("Load missing value").click();
    await expect(slider).toHaveAttribute("aria-valuenow", "-60");
    await slider.press("ArrowUp");
    await expect(saved).toHaveText("−59.9 dB");
  });

  test("mute reverses with focus on Solo and linked writes affect both channels", async ({ page }) => {
    await page.goto("./components/transport-toggles/");
    await page.getByText("Long label").click();
    const scene = page.locator(".paper-scene");
    const solo = scene.getByRole("button", { name: "Solo" });
    const mute = scene.getByRole("button", { name: "Mute", exact: true });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (const width of [320, 411, 412, 413]) {
      await page.setViewportSize({ width, height: 840 });
      await solo.focus();
      const before = await solo.boundingBox();
      for (const pressed of ["true", "false"]) {
        await mute.evaluate(button => (button as HTMLButtonElement).click());
        await expect(mute).toHaveAttribute("aria-pressed", pressed);
        await expect(solo).toBeFocused();
        expect(await solo.boundingBox()).toEqual(before);
        const button = (await mute.boundingBox())!;
        const icon = (await mute.locator("svg").boundingBox())!;
        expect(button.width).toBe(40);
        expect(icon.x - button.x).toBeCloseTo(8);
        expect(icon.y - button.y).toBeCloseTo(8);
      }
    }
    const pair = page.getByRole("group", { name: "Linked pair" });
    await expect(pair.getByRole("button")).toHaveCount(3);
    await pair.getByLabel("Mute").press("Space");
    await pair.getByLabel("Bypass").press("Enter");
    await expect(page.getByText(/On · Processing/)).toHaveCount(2);
    await pair.getByLabel("Solo").press("Space");
    await expect(page.getByText("Monitor · Channel 1")).toBeVisible();
    await pair.getByLabel("Solo").press("Space");
    await expect(page.getByText("Monitor · Stream")).toBeVisible();
    await page.getByText("Restore pair").click();
    await expect(page.getByText("Ch 2 · Muted · Bypassed")).toBeVisible();
  });
});

test("parameter results keep the next example and frequency recall in place", async ({ page }) => {
  await page.goto("./components/parameter-row/");
  const missing = page.getByText("Load missing value");
  const wide = page.getByRole("region", { name: "Wide reading" });
  const recall = wide.getByRole("button");
  const status = page.locator("[data-strip-study] [role=status]");
  const cutoff = wide.locator("[data-value-host]");
  const positions = () => page.locator("[data-strip-study]").evaluate(host =>
    [...host.querySelectorAll("section h2, [aria-label='Wide reading'] button")].map(el => {
      const rect = el.getBoundingClientRect();
      return [rect.x, rect.y - host.getBoundingClientRect().y];
    }));
  await expect(cutoff).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  // Resize the same row across its independent wrap point inside the section.
  for (const width of [320, 368, 369, 412, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await cutoff.evaluate((el, size) => { el.style.width = size; },
      width === 368 ? "274px" : width === 369 ? "275px" : "");
    const before = await positions();
    await missing.click();
    await expect(status).toHaveText("Fallback · −60.0 dB");
    expect(await positions()).toEqual(before);
    await page.locator(".paper-scene [role=slider]").press("ArrowUp");
    await expect(status).toHaveText("Stored value");
    for (const result of ["10000.0 Hz", "9999.9 Hz"]) {
      await recall.press("Space");
      await expect(wide.locator("bdi")).toHaveText(result);
      expect(await positions()).toEqual(before);
    }
  }
});

test("linked status changes leave Restore and the following section in place", async ({ page }) => {
  await page.goto("./components/transport-toggles/");
  const pair = page.locator("[data-linked-strip]");
  const restore = pair.getByText("Restore pair");
  await expect(restore).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const measure = () => pair.evaluate(el => {
    const origin = el.getBoundingClientRect();
    const action = el.querySelector(":scope > button")!.getBoundingClientRect();
    return [action.x - origin.x, action.y - origin.y, origin.height];
  });
  for (const width of [320, 446, 447, 448, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    const before = await measure();
    for (const [action, result] of [
      ["Mute", "Ch 2 · On · Bypassed"], ["Bypass", "Ch 2 · On · Processing"],
      ["Mute", "Ch 2 · Muted · Processing"], ["Solo", "Monitor · Channel 1"],
      ["Restore pair", "Ch 2 · Muted · Bypassed"],
    ] as const) {
      await pair.getByRole("button", { name: action }).press("Space");
      await expect(pair.getByText(result)).toBeVisible();
      expect(await measure()).toEqual(before);
    }
  }
  const focus = page.locator('[data-strip-frame="Focus"] button');
  await expect(focus).toHaveCount(4);
  expect(await focus.evaluateAll(nodes => nodes.filter(n => getComputedStyle(n).outlineStyle !== "none").length)).toBe(1);
});

for (const bank of [false, true]) {
  test((bank ? "StripBank" : "ChannelStrip") + " retains a full lane through clip loss, resize and recall", async ({ page, browserName }) => {
    const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
    await page.setViewportSize({ width: 680, height: 960 });
    await page.goto("./components/" + (bank ? "strip-bank" : "channel-strip") + "/");
    const stage = page.locator(".paper-scene");
    const button = (name: string) => stage.getByRole("button", { name, exact: true });
    const toggle = (name: string) => page.getByText(name, { exact: true }).click();
    const clip = button("Clip input " + (bank ? 3 : 1));
    const meter = stage.getByRole("meter").nth(bank ? 2 : 0);
    const status = page.getByRole("status");
    await toggle("Long name");
    const name = "North balcony choir and orchestra";
    await clip.click();
    await expect(meter).toHaveAttribute("aria-valuetext", /clip latched/);
    await toggle("Signal loss");
    await expect(meter).toHaveAttribute("aria-valuetext", "No signal, clip latched");
    await expect(clip).toBeDisabled();
    // Sample the same lane inside either the individual or shared canvas.
    const cap = () => meter.evaluate(el => {
      const canvas = el.closest(".paper-scene")!.querySelector("canvas")!;
      const box = canvas.getBoundingClientRect();
      const lane = el.getBoundingClientRect();
      const ink = (x: number, y: number) => canvas.getContext("2d")!.getImageData(
        Math.floor((lane.left - box.left + lane.width * x) * canvas.width / box.width),
        Math.floor((lane.top - box.top + y) * canvas.height / box.height), 1, 1
      ).data.join(",");
      const top = ink(0.25, 0.5);
      return top === ink(0.75, 4.5) && top !== ink(0.75, 5.5);
    });
    await expect.poll(cap).toBe(true);
    await button(name).press("Enter");
    await expect(meter).toHaveAttribute("aria-valuetext", "No signal");
    await expect.poll(cap).toBe(false);
    await toggle("Signal loss");
    await toggle("Live levels");
    await toggle("Compact");
    await toggle("Touch");
    await expect(meter).toHaveAttribute("aria-valuetext", /dBFS$/);
    const group = stage.getByRole("group", { name, exact: true });
    const mute = group.getByRole("button", { name: "Mute" });
    const solo = group.getByRole("button", { name: "Solo" });
    const recall = page.getByRole("button", { name: "Recall mix" });
    const pos = () => page.evaluate(() => [...document.querySelectorAll(".paper-scene [aria-label=Solo], .paper-scene button:last-child, main section button")]
      .map(el => el.getBoundingClientRect().top - document.querySelector("main")!.getBoundingClientRect().top));
    for (const width of [399, 400, 320]) {
      await page.setViewportSize({ width, height: 960 });
      if (bank) await button("Lectern").press("ArrowRight");
      else await button(name).focus();
      await expect(button(name)).toBeFocused();
      await page.keyboard.press(tab);
      await page.keyboard.press("ArrowUp");
      await page.keyboard.press(tab);
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press(tab);
      await expect(mute).toBeFocused();
      const before = await pos();
      await page.keyboard.press("Space");
      await expect(status).toContainText("Muted");
      await solo.press("Enter");
      await expect(status).toContainText("Monitor · Input");
      if (bank) await expect.poll(() => solo.evaluate(el => {
        const strip = el.closest("[data-channel]")!.getBoundingClientRect();
        const view = el.closest(".aq-scroll-viewport")!.getBoundingClientRect();
        return strip.left >= view.left - 1 && strip.right <= view.right + 1;
      })).toBe(true);
      expect(await pos()).toEqual(before);
      await solo.press("Enter");
      await mute.press("Space");
      await expect(status).toContainText("Monitor · Stream");
      expect(await pos()).toEqual(before);
    }
    await expect(status).toContainText(bank ? "Trim -1.5 dB · Pan 0.33" : "Trim -4.5 dB · Pan 0.03");
    await expect(status).toContainText("Commits · 6");
    await recall.click();
    await expect(status).toContainText("Trim -6.0 dB · Pan 0.00");
  });
}

test("StripBank reveals a requested clip without selecting it or moving focus", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto("./components/strip-bank/");
  for (const name of ["Touch", "Compact", "Long name"]) {
    await page.getByRole("switch", { name, exact: true }).click();
  }
  const scene = page.locator(".paper-scene");
  const target = scene.getByRole("button", { name: "North balcony choir and orchestra" });
  const clip = scene.getByRole("button", { name: "Clip input 3" });
  const first = scene.getByRole("button", { name: "Pulpit" });
  const lane = scene.getByRole("meter").nth(2);
  // Assert visibility before focusing anything inside the bank. Playwright
  // will otherwise scroll the test target into view and conceal the bug.
  await expect(lane).not.toBeInViewport();
  await clip.press("Space");
  await expect(lane).toHaveAttribute("aria-valuetext", /clip latched/);
  await expect(clip).toBeFocused();
  await expect(lane).toBeInViewport({ ratio: 0.99 });
  await expect(first).toHaveAttribute("aria-current", "true");
  await scene.getByRole("button", { name: "Lectern" }).press("ArrowRight");
  await expect(target).toBeFocused();
  await expect(first).toHaveAttribute("aria-current", "true");
  const gap = await target.evaluate(el => {
    const style = getComputedStyle(el);
    const bottom = el.getBoundingClientRect().bottom + parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
    return el.parentElement!.querySelector('[role="meter"]')!.getBoundingClientRect().top - bottom;
  });
  expect(gap).toBeGreaterThanOrEqual(3);
  await target.press("Enter");
  await expect(target).toHaveAttribute("aria-current", "true");
  await expect(first).not.toHaveAttribute("aria-current");
  await expect(lane).not.toHaveAttribute("aria-valuetext", /clip latched/);
});

test("strip gain rolls on recall and cancels a preview immediately", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./components/channel-strip/");
  const scene = page.locator(".paper-scene");
  const reading = scene.locator("[data-gain-reading]");
  const fader = scene.locator(".aq-fader");
  await page.getByRole("switch", { name: "Quarter speed" }).click();
  await fader.press("End");
  await expect(reading).toHaveText("24.0 dB");
  const recall = page.getByRole("button", { name: "Recall mix" });
  await recall.click();
  await expect(reading.locator('[data-roll="down"]')).toHaveCount(1);
  await expect(reading).toHaveText("−6.0 dB");
  await fader.hover();
  await page.mouse.down();
  await expect(reading).toHaveText("0.0 dB");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(reading).toHaveText("−6.0 dB");
  await expect(reading.locator("[data-roll]")).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("Commits · 0");
});

test("adjacent EQ bands stay reachable at both limits and cancel after reversal", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("./components/eq-editor/");
  const adjacent = page.getByRole("switch", { name: "Adjacent bands" });
  const low = page.getByRole("slider", { name: "Low", exact: true });
  const body = page.getByRole("slider", { name: "Body", exact: true });
  const action = page.getByText("Invert gains");
  await adjacent.evaluate(node => node.scrollIntoView({ block: "start" }));
  await adjacent.press("Space");
  await expect(adjacent).toBeFocused();
  await expect(body).toBeInViewport({ ratio: 1 });
  for (const width of [321, 320]) {
    await page.setViewportSize({ width, height: 740 });
    const before = await action.boundingBox();
    await low.press("End");
    await body.press("End");
    // A parametric plot must keep true coordinates, including coincident bands.
    const selectors = page.getByRole("region", { name: "Playground" });
    for (const name of ["Low", "Body"]) {
      await selectors.getByRole("button", { name: "Select " + name }).click();
      const selected = name === "Low" ? low : body;
      await expect(selected).toHaveAttribute("data-selected", "true");
      await selected.click();
    }
    expect(Math.abs((await body.boundingBox())!.x - (await low.boundingBox())!.x)).toBeLessThan(2);
    await expect(body).toBeFocused();
    await body.press("Home");
    await expect(body).toHaveAttribute("aria-valuenow", "-12");
    expect(await action.boundingBox()).toEqual(before);
  }
  await body.hover();
  const box = (await body.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(box.x + 22, box.y - 180);
  await expect(body).toHaveAttribute("aria-valuenow", "12");
  await page.mouse.move(box.x + 22, box.y - 170);
  await expect(body).toHaveAttribute("aria-valuenow", "10");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(body).toHaveAttribute("aria-valuenow", "-12");
  await body.press("Shift+ArrowUp");
  await expect(page.getByText("Saved gain · -11.9 dB")).toBeVisible();
  await page.getByLabel("Low peak").press("Home");
  await expect(page.getByText("Channel · -12.0 dB")).toBeVisible();
  await page.getByText("Clear override").click();
  await expect(page.getByLabel("Low peak")).toHaveAttribute("aria-valuenow", "2");
});

test("spectrum retains the high end and clears stale bins on loss and channel mismatch", async ({ page }) => {
  await page.goto("./components/spectrum-analyzer/");
  const pixels = (selector: string) => page.locator(selector).evaluate((canvas: HTMLCanvasElement) => {
    const { width, height } = canvas;
    const ctx = canvas.getContext("2d")!;
    return ctx.getImageData(width - 14 * devicePixelRatio, 0, 1, height).data.filter((v, i) => i % 4 === 3 && v > 0).length / devicePixelRatio;
  });
  const plot = ".paper-scene canvas";
  for (const width of [320, 321, 322, 323, 324, 325]) {
    await page.setViewportSize({ width, height: 740 });
    await expect.poll(() => pixels(plot)).toBeGreaterThan(0);
  }
  const button = page.getByText("Drop signal");
  await button.scrollIntoViewIfNeeded();
  const before = await button.boundingBox();
  await button.press("Space");
  await expect.poll(() => pixels(plot)).toBe(0);
  const restore = page.getByText("Restore signal");
  await expect(restore).toBeFocused();
  expect(await restore.boundingBox()).toEqual(before);
  await restore.press("Space");
  await expect.poll(() => pixels(plot)).toBeGreaterThan(0);
  await page.getByText("Select Choir").click();
  await expect.poll(() => pixels('[aria-label="Choir unavailable"] canvas')).toBe(0);
  await page.getByText("Select Pulpit").click();
  await expect.poll(() => pixels('[aria-label="Pulpit post EQ"] canvas')).toBe(168);
});
