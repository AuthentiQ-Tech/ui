import { expect, test } from "@playwright/test";

test("settings keeps a rejected draft until a reply succeeds", async ({page}) => {
  await page.goto("./components/dialog/");
  const opener = page.getByRole("button",{name:"Open settings"});
  await opener.press("Space");
  const panel = page.locator("dialog[open]");
  await expect(panel.getByRole("button",{name:"Close",exact:true})).toBeFocused();
  const toggle = panel.getByRole("switch");
  await toggle.press("Space");
  const save = panel.getByRole("button",{name:"Save"});
  await save.click();
  await expect(save).toBeDisabled();
  await panel.getByText("Fail reply").click();
  await expect(panel.getByRole("alert")).toBeVisible();
  await expect(toggle).toBeChecked();
  await expect(page.locator("output")).toContainText("Off");
  await save.click();
  await panel.getByText("Accept reply").click();
  await expect(page.locator("output")).toContainText("On");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(toggle).toBeChecked();
  await page.mouse.click(5,5);
  await expect(opener).toBeFocused();
});

test("commands skip disabled rows, cancel a query and dispatch one ID", async ({page}) => {
  await page.goto("./components/command-palette/");
  const opener = page.getByRole("button",{name:"Open commands"});
  await expect(page.locator(".modal-sample").first()).toHaveAttribute("data-ready","true");
  expect(await page.evaluate(()=>scrollY)).toBe(0);
  await opener.press("Space");
  const input = page.locator("dialog[open] input");
  await expect(input).toBeFocused();
  await input.fill("zzzz");
  await expect(page.locator("dialog[open]").getByText("No matches")).toBeVisible();
  await input.press("Enter");
  await input.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(input).toHaveValue("");
  await expect(page.locator("dialog[open] [aria-selected=true]")).toHaveText("Settings");
  await input.press("ArrowDown");
  await expect(page.locator("dialog[open] [aria-selected=true]")).toHaveText("Versions");
  await input.press("Enter");
  await expect(page.locator("output")).toContainText("versions");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(page.locator("dialog[open] [aria-selected=true]")).toHaveText("Settings");
  await input.fill("settings");
  await input.press("Enter");
  await expect(page.locator("output")).toContainText("settings");
});

for (const slug of ["dialog","command-palette","side-sheet","bottom-sheet"]) {
  test(slug+" fits a narrow compact RTL surface with motion off", async ({page})=>{
    await page.setViewportSize({width:320,height:480});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/"+slug+"/?mode=dark&contrast=high");
    for (const name of [/Compact/,/Right to left/,/Long/]) await page.getByRole("switch",{name}).press("Space");
    await page.getByRole("button",{name:/^Open /}).press("Space");
    const panel=page.locator("dialog[open]");
    await expect(panel).toBeVisible();
    expect(await panel.evaluate(el=>el.getBoundingClientRect().left)).toBeCloseTo(slug.endsWith("sheet") ? 0 : 16);
    expect(await panel.evaluate(el=>[el.scrollWidth<=el.clientWidth,el.getAnimations().length,getComputedStyle(el).direction,getComputedStyle(el).boxShadow])).toEqual([true,0,"rtl","none"]);
    await panel.getByRole("button",{name:"Close",exact:true}).click();
    await expect(panel).toHaveCount(0);
  });
}

test("lift can reverse while the native dialog returns focus",async ({page})=>{
  await page.goto("./components/dialog/");
  const opener = page.getByRole("button",{name:"Open settings"});
  await opener.press("Space");
  const panel = page.locator("main dialog").first();
  await expect(panel).toHaveAttribute("open","");
  const frame = await panel.evaluate(el=>{
    const lift = el.getAnimations().find(a=>(a as CSSTransition).transitionProperty==="translate");
    if (!lift?.effect) return null;
    lift.pause();
    lift.currentTime = Number(lift.effect.getComputedTiming().duration)*0.2;
    return [parseFloat(getComputedStyle(el).translate.split(" ")[1]??"0"),el.contains(document.activeElement)];
  });
  expect(frame?.[0]).toBeGreaterThan(0);
  expect(frame?.[0]).toBeLessThan(8);
  expect(frame?.[1]).toBe(true);
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Space");
  await expect(panel.getByRole("button",{name:"Close",exact:true})).toBeFocused();
  await expect.poll(()=>panel.evaluate(el=>getComputedStyle(el).translate)).toMatch(/^0px( 0px)?$/);
});

for (const slug of ["dialog", "command-palette", "side-sheet", "bottom-sheet"]) {
  test(slug + " moves with a stationary fading backdrop in both directions", async ({page}) => {
    await page.goto("./components/" + slug + "/");
    await page.getByRole("switch", {name:"Quarter speed"}).press("Space");
    const opener = page.getByRole("button", {name:/^Open /});
    const panel = page.locator("main dialog").first();
    const checkFade = async (closing: boolean, press: () => Promise<void>) => {
      // Arm the observer before the keypress. A traced WebKit round trip can
      // outlast the entire fade. Read both layers on the same animation frame.
      const observation = await panel.evaluateHandle((el, inert) => ({
        matched: new Promise<boolean>(resolve => {
          const sample = () => {
            const paper = getComputedStyle(el);
            const scrim = getComputedStyle(el, "::backdrop");
            const alpha = Number(scrim.opacity);
            const box = el.getBoundingClientRect();
            const visible = el.dataset.edge === "end" ? (innerWidth - box.left) / box.width :
              (innerHeight - box.top) / box.height;
            const synchronized = el.dataset.edge
              ? paper.opacity === "1" && Math.abs(visible - alpha) < 0.02
              : Math.abs(Number(paper.opacity) - alpha) < 0.01;
            if (el.hasAttribute("inert") === inert && paper.display !== "none" &&
              alpha > 0.03 && alpha < 0.97 && synchronized &&
              scrim.backdropFilter === "blur(4px)" && scrim.translate === "none") {
              resolve(true);
            } else if (performance.now() < deadline) {
              requestAnimationFrame(sample);
            } else {
              resolve(false);
            }
          };
          let deadline: number;
          document.addEventListener("keydown", () => {
            deadline = performance.now() + 2500;
            requestAnimationFrame(sample);
          }, {capture:true, once:true});
        }),
      }), closing);
      await press();
      expect(await observation.evaluate(result => result.matched)).toBe(true);
      await observation.dispose();
    };
    await checkFade(false, () => opener.press("Space"));
    await expect(panel).toHaveCSS("opacity", "1");
    await expect(panel).toHaveCSS("scale", "1");
    await expect(panel).toHaveCSS("translate", /^0px( 0px)?$/);
    if (slug.endsWith("-sheet")) {
      expect(await panel.evaluate(el => {
        const box = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return [
          Math.round(box.right) === innerWidth,
          Math.round(box.bottom) === innerHeight,
          Math.round(box.width) === (el.dataset.edge === "end" ? 360 : innerWidth),
          CSS.supports("overlay: auto") || style.getPropertyValue("--aq-paper-tint").trim() === "100%",
        ];
      })).toEqual([true,true,true,true]);
    }
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
    await page.screenshot({path:test.info().outputPath(slug + "-open.png")});

    // A gesture that started on the title must not count as a backdrop click.
    await panel.locator("h2").hover();
    await page.mouse.down();
    await page.mouse.move(5,5);
    await page.mouse.up();
    await expect(panel).toHaveAttribute("open","");
    await checkFade(true, () => page.keyboard.press("Escape"));
    await expect(panel).toBeHidden();
    await expect(opener).toBeFocused();
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");

    for (const name of ["Reduced motion", "Solid"]) {
      await page.getByRole("switch", {name}).press("Space");
    }
    await opener.press("Space");
    expect(await panel.evaluate(el => [
      getComputedStyle(el).backdropFilter, getComputedStyle(el, "::backdrop").backdropFilter,
      getComputedStyle(el, "::backdrop").opacity, el.getAnimations().length,
    ])).toEqual(["none","none","1",0]);
    await page.mouse.click(5,5);
    await expect(opener).toBeFocused();
  });
}

for (const edge of ["side", "bottom"]) {
  test(edge + " sheet carries Close from its edge and remembers the guide topic", async ({page}) => {
    await page.goto("./components/" + edge + "-sheet/");
    await page.getByRole("switch", {name:"Right to left"}).press("Space");
    await page.getByRole("switch", {name:"Quarter speed"}).press("Space");
    const opener = page.getByText("Open guide");
    const panel = page.locator("main dialog").first();
    await opener.press("Space");
    const frame = await panel.evaluate(el => {
      const travel = el.getAnimations().find(a => (a as CSSTransition).transitionProperty === "translate");
      if (!travel?.effect) throw new Error("No edge travel");
      travel.pause();
      const duration = Number(travel.effect.getComputedTiming().duration);
      // A spring can cross the viewport seam even when both endpoints fit.
      for (const fraction of [0.4, 0.6, 0.8]) {
        travel.currentTime = duration * fraction;
        const bounds = el.getBoundingClientRect();
        if (el.dataset.edge === "end" ? bounds.left > 0 : bounds.bottom < innerHeight) {
          throw new Error("Sheet detached from the viewport");
        }
      }
      travel.currentTime = duration * 0.2;
      const box = el.getBoundingClientRect();
      const icon = el.querySelector("button svg")!.getBoundingClientRect();
      return {x:box.left / box.width, y:(box.bottom-innerHeight) / box.height, inset:icon.left-box.left, scale:getComputedStyle(el).scale};
    });
    expect(frame.scale).toBe("1");
    expect(edge === "side" ? -frame.x : frame.y).toBeGreaterThan(0.3);
    expect(edge === "side" ? -frame.x : frame.y).toBeLessThan(0.7);
    await page.keyboard.press("Escape");
    // A host can request a reopen before the old native close finishes.
    await opener.evaluate(el => (el as HTMLElement).click());
    await expect(panel.getByRole("button",{name:"Close"})).toBeFocused();
    await expect(panel).toHaveCSS("opacity","1");
    await expect(panel).toHaveCSS("translate",/^0px( 0px)?$/);
    expect(await panel.evaluate(el => el.querySelector("button svg")!.getBoundingClientRect().left -
      el.getBoundingClientRect().left)).toBeCloseTo(frame.inset, 1);
    await panel.getByText("Failover",{exact:true}).press("Enter");
    await expect(panel.getByRole("article")).toContainText("backup source");
    await expect(panel.getByRole("article").locator("p")).toHaveCSS("direction", "ltr");
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
    await opener.press("Space");
    await expect(panel.getByRole("button",{name:"Failover"})).toHaveAttribute("aria-pressed","true");
  });
}

for (const edge of ["side", "bottom"]) {
  test(edge + " sheet scrolls the guide independently of Close and topic selection", async ({page}) => {
    await page.setViewportSize({width:320, height:480});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto("./components/" + edge + "-sheet/");
    for (const name of ["Full article", "Long title", "Compact", "Right to left"]) {
      await page.getByRole("switch", {name}).press("Space");
    }
    const opener = page.getByRole("button", {name:"Open guide"});
    await opener.press("Space");
    const panel = page.locator("dialog:modal");
    const close = panel.getByRole("button", {name:"Close"});
    const topics = panel.getByRole("group");
    const article = panel.getByRole("article");
    const before = [await close.boundingBox(), await topics.boundingBox()];
    await article.press("End");
    await expect.poll(() => article.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    await expect(article.getByText("Hand over")).toBeInViewport();
    expect([await close.boundingBox(), await topics.boundingBox()]).toEqual(before);
    await expect(close).toBeInViewport({ratio:1});
    await expect(topics).toBeInViewport({ratio:1});
    await panel.getByRole("button", {name:"Failover"}).press("Enter");
    await expect(article).toHaveAccessibleName("Failover");
    expect(await article.evaluate(el => el.scrollTop)).toBe(0);
    await expect(article.getByRole("heading").first()).toBeInViewport({ratio:1});
    await close.press("Space");
    await expect(opener).toBeFocused();
  });
}

for (const placement of ["right", "left", "bottom"]) {
  test(placement + " handle follows a pull, returns on cancellation and dismisses outward", async ({page, browserName}) => {
    const bottom = placement === "bottom";
    const rtl = placement === "left";
    await page.goto("./components/" + (bottom ? "bottom" : "side") + "-sheet/");
    if (rtl) await page.getByRole("switch", {name:"Right to left"}).press("Space");
    const opener = page.getByRole("button", {name:"Open guide"});
    const panel = page.locator("dialog:modal");
    const handle = panel.getByRole("button", {name:"Dismiss sheet"});
    await opener.press("Space");
    await expect(panel).toHaveCSS("translate", /^0px( 0px)?$/);
    const box = (await panel.boundingBox())!;
    const grip = (await handle.boundingBox())!;
    const move = (distance:number) => page.mouse.move(
      grip.x + grip.width / 2 + (bottom ? 0 : rtl ? -distance : distance),
      grip.y + grip.height / 2 + (bottom ? distance : 0),
    );
    const pull = async (distance:number) => {
      await move(0);
      await page.mouse.down();
      await move(distance);
      await expect(panel).toHaveAttribute("data-dragging", "true");
      const actual = (await panel.boundingBox())!;
      expect(bottom ? actual.y - box.y : (actual.x - box.x) * (rtl ? -1 : 1)).toBeCloseTo(distance, 0);
      expect(await panel.evaluate(el => Number(getComputedStyle(el, "::backdrop").opacity)))
        .toBeCloseTo(1 - distance / (bottom ? box.height : box.width), 2);
    };
    await pull(24);
    await page.mouse.up();
    await expect(panel).toHaveCSS("translate", /^0px( 0px)?$/);
    await handle.evaluate(el => el.addEventListener("pointerdown", event => {
      el.setAttribute("data-test-pointer", String((event as PointerEvent).pointerId));
    }, {once:true}));
    await pull(120);
    await handle.dispatchEvent("pointercancel", {pointerId:Number(await handle.getAttribute("data-test-pointer"))});
    await page.mouse.up();
    await expect(panel).toHaveCSS("translate", /^0px( 0px)?$/);
    await pull(120);
    await move(8);
    await page.mouse.up();
    await expect(panel).toHaveCSS("translate", /^0px( 0px)?$/);
    await pull(120);
    await page.mouse.up();
    await expect(opener).toBeFocused();
    await opener.press("Space");
    await expect(panel).toHaveCSS("translate", /^0px( 0px)?$/);
    await page.keyboard.press(browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab");
    await expect(handle).toBeFocused();
    await handle.press("Enter");
    await expect(opener).toBeFocused();
    await page.emulateMedia({reducedMotion:"reduce"});
    await opener.press("Space");
    await handle.click();
    await expect(opener).toBeFocused();
  });
}
