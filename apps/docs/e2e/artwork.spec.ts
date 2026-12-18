import { expect, test } from "@playwright/test";

test("artwork motion and meaning", async ({ page }) => {
  await page.goto("./icons");
  const home = page.locator('[data-morph="home-back"]');
  const edge = home.locator('[data-part="edge"]');
  await home.locator("..").hover({ position: { x: 12, y: 12 } });
  await expect(home).toHaveCSS("--aq-lift", "-6%");
  await home.click();
  await expect(edge).toHaveAttribute("d", /^M11 4/);
  await expect(page.getByRole("button", { name: "Back → Home" })).toBeVisible();
  const device = page.locator('[data-hover="grandparent"]');
  await device.locator("../..").hover({ position: { x: 12, y: 12 } });
  await expect(device).toHaveCSS("--aq-meter", "1.22");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(edge).toHaveCSS("transition-duration", "0s");
  await page.getByRole("button", { name: "Hide input device" }).click();
  await expect(device).toBeHidden();
  await page.getByRole("button", { name: "Show input device" }).click();
  await expect(device).toBeVisible();
  await page.getByRole("searchbox").fill("resume playback");
  await expect(page.locator("figure")).toHaveCount(2);
});

test("standalone scenes ignore hover on their caption", async ({ page }) => {
  await page.goto("./illustrations");
  await page.getByRole("searchbox").fill("48 kHz");
  const picture = page.locator('figure [data-hover="self"]');
  await picture.hover();
  await expect(picture).toHaveCSS("--aq-meter", "1.22");
  await page.locator("figcaption").hover();
  await expect(picture).not.toHaveCSS("--aq-meter", "1.22");
});

test("keyboard focus activates hover and Enter switches the transport action", async ({ page }) => {
  await page.goto("./icons");
  const play = page.locator('[data-morph="play-pause"]');
  await page.getByRole("button", { name: "Play → Pause" }).focus();
  await expect(play).toHaveCSS("--aq-lift", "-6%");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Pause → Play" })).toBeFocused();
});

test("the roof moves through intermediate geometry", async ({ page }) => {
  await page.goto("./icons");
  const home = page.locator('[data-morph="home-back"]');
  await home.evaluate((svg) => svg.style.setProperty("--md-sys-motion-default-spatial-duration", "1500ms"));
  await home.click();
  const edge = home.locator('[data-part="edge"]');
  await expect.poll(() => edge.evaluate((path) => {
    const x = (path as SVGPathElement).getPointAtLength(0).x;
    return x > 2.51 && x < 10.99;
  }), { intervals: [30, 50, 100] }).toBe(true);
});

test("Mix Lab pairs switch in both directions", async ({ page }) => {
  await page.goto("./icons");
  for (const [start, end] of [["Record", "Stop"], ["Down", "Up"], ["Link", "Unlink"], ["Speaker", "Mute"], ["Compressor", "Expander"], ["Mic", "Mic off"], ["Input", "Output"], ["Store", "Recall"], ["Import", "Export"], ["Menu", "Close"], ["Expand", "Collapse"], ["Fullscreen", "Exit fullscreen"], ["Show", "Hide"], ["Left", "Right"]]) {
    const button = page.getByRole("button", { name: `${start} → ${end}`, exact: true });
    const first = await button.locator("path").last().getAttribute("d");
    await button.click();
    const reverse = page.getByRole("button", { name: `${end} → ${start}`, exact: true });
    await expect(reverse.locator("path").last()).not.toHaveAttribute("d", first!);
    await reverse.click();
    await expect(button.locator("path").last()).toHaveAttribute("d", first!);
  }
});

test("channel role IDs distinguish drum sources from the music group", async ({ page }) => {
  await page.goto("./icons");
  for (const [role, name] of Object.entries({
    drums_kick: "KickIcon", drums_other: "DrumsIcon", drums_overhead: "OverheadsIcon", speech_lead: "SpeechLeadIcon",
  })) {
    await page.getByRole("searchbox").fill(role);
    await expect(page.locator("figure")).toHaveCount(1);
    await expect(page.locator("figcaption")).toContainText(name);
  }
});

test("the marker gallery includes Mix Lab keyboard shortcuts", async ({ page }) => {
  await page.goto("./icons");
  await page.getByRole("searchbox").fill("Mix Lab shortcut");
  await expect(page.locator("figure")).toHaveCount(9);
  await expect(page.locator("figcaption").filter({ hasText: "MarkerLeadIcon" })).toContainText("Mix Lab shortcut · L");
  await expect(page.locator("figcaption").filter({ hasText: "MarkerNoteIcon" })).toContainText("Mix Lab shortcut · N");
});

test("the illustration groups follow the setup wizard and replay the selected scene", async ({ page }) => {
  await page.goto("./illustrations");
  const groups = page.getByRole("group", { name: "Illustration groups" });
  await groups.getByRole("button", { name: "Setup" }).click();
  const figures = page.locator("figure");
  await expect(figures).toHaveCount(8);
  await expect(figures.first()).toContainText("SetupDeviceIllustration");
  await expect(figures.last()).toContainText("SetupDoneIllustration");
  const button = page.getByRole("button", { name: "Replay SetupRolesIllustration" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button.locator("svg")).toHaveAttribute("data-animate", "enter");
  for (const [name, count] of Object.entries({ "Empty states": 8, "System status": 7, Shared: 5, Inventory: 4 })) {
    await groups.getByRole("button", { name }).click();
    await expect(figures).toHaveCount(count);
  }
});

test("reduced motion shows the complete empty search illustration immediately", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./illustrations");
  const replay = page.getByRole("button", { name: "Replay NoSearchResultsIllustration" });
  await replay.click();
  const paths = replay.locator("svg path");
  expect(await paths.count()).toBeGreaterThan(0);
  for (const path of await paths.all()) {
    await expect(path).toHaveCSS("animation-name", "none");
    await expect(path).toHaveCSS("opacity", "1");
  }
});

test("the rotary pointer responds to card hover and respects reduced motion", async ({ page }) => {
  await page.goto("./icons");
  await page.getByRole("searchbox").fill("KnobIcon");
  const pointer = page.locator('figure [data-part="dial-index"]');
  await page.locator("figure").hover({ position: { x: 8, y: 8 } });
  await expect(pointer).toHaveCSS("rotate", "45deg");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(pointer).toHaveCSS("rotate", "none");
});

test("inventory art keeps its switch cutout and respects reduced motion", async ({ page }) => {
  await page.goto("./inventory");
  const hero = page.locator("main .aq-illustration[data-idle]");
  await expect(hero.locator(".tone-2")).toHaveAttribute("fill-rule", "evenodd");
  await expect(hero.locator('[data-part="idle"]')).toHaveCSS("animation-name", "aq-illu-idle");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(hero.locator('[data-part="idle"]')).toHaveCSS("animation-name", "none");
});

test("the compact recording scene retains its cue and action when motion stops mid-entry", async ({page}) => {
  await page.goto("./components/empty-state/?contrast=high");
  const study = page.getByRole("region", {name:"Playground"});
  await study.getByRole("button", {name:"compact", exact:true}).click();
  const scene = study.locator(".aq-illustration");
  await expect(scene).toHaveCSS("width", "96px");
  const action = study.getByRole("button", {name:"Arm channel"});
  await action.focus();
  const before = await action.boundingBox();
  const mark = scene.locator('[data-part="mark"]').first();
  const halfway = await mark.evaluate(el => {
    const entry = el.getAnimations()[0]!;
    const timing = entry.effect!.getTiming();
    entry.pause();
    entry.currentTime = timing.delay! + Number(timing.duration) / 2;
    return getComputedStyle(el).transform;
  });
  expect(halfway).not.toBe("none");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(mark).toHaveCSS("transform","none");
  await expect(mark).toHaveCSS("opacity","1");
  await expect(action).toBeFocused();
  expect(await action.boundingBox()).toEqual(before);
});

for (const route of ["icons", "illustrations"]) {
  test(`${route} · every named path participates in the gesture without moving the caption`, async ({ page }) => {
    await page.goto("./" + route);
    const drawings = page.locator("figure svg[data-artwork]");
    await expect(drawings.first()).toBeVisible();
    expect(await drawings.count()).toEqual(await page.locator("figure").count());
    const failures = await drawings.evaluateAll((nodes) => {
      const cases = nodes.map((svg) => {
        const caption = svg.closest("figure")!.querySelector("figcaption")!;
        const rect = caption.getBoundingClientRect();
        return { svg, caption, rect };
      });
      for (const { svg } of cases) svg.setAttribute("data-animate", "action");
      for (const animation of document.getAnimations()) {
        if (!(animation instanceof CSSAnimation) || animation.animationName !== "aq-gesture") continue;
        animation.pause();
        const { duration, delay } = animation.effect!.getTiming();
        animation.currentTime = Number(duration) * 0.42 + Number(delay);
      }
      return cases.flatMap(({ svg, caption, rect }) => {
        const styles = Array.from(svg.children, (child) => getComputedStyle(child));
        const covered = styles.every((style) =>
          style.animationName.includes("aq-gesture") &&
          (style.getPropertyValue("--aq-pose") || style.getPropertyValue("--aq-ink")));
        const moved = styles.some((style) => style.transform !== "none" ||
          Number(style.opacity) < 1 || parseFloat(style.strokeDashoffset) > 0);
        const after = caption.getBoundingClientRect();
        return covered && moved && after.x === rect.x && after.y === rect.y
          ? [] : [svg.getAttribute("data-artwork")];
      });
    });
    expect(failures).toEqual([]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(() => drawings.evaluateAll((nodes) =>
      nodes.reduce((sum, svg) => sum + svg.getAnimations({ subtree: true }).length, 0),
    )).toBe(0);
  });
}

test("recording, preset and label use different moving details", async ({ page }) => {
  await page.goto("./illustrations");
  const take = page.locator('figure [data-artwork="setup-record"]');
  const confirm = page.locator('figure [data-artwork="setup-done"]');
  await take.hover();
  await expect(take.locator('[data-part="sample-three"]')).toHaveCSS("--aq-pose", "scaleY(.49)");
  await confirm.hover();
  await expect(confirm.locator('[data-part="check"]')).toHaveCSS("--aq-trace", ".72");
  await page.goto("./icons");
  const tag = page.locator('figure [data-artwork="recording-label"]');
  await tag.hover();
  await expect(tag.locator('[data-part="tag"]')).toHaveCSS("transform-origin", "8px 8px");
});
