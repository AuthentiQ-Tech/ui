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
    for (const hold of ["keyboard","pointer"]) {
      if (hold === "keyboard") await page.keyboard.down("Space");
      else {
        await late.hover();
        await page.mouse.down();
        // WebKit does not focus buttons on mouse down. Route L to the demo.
        await late.focus();
      }
      await page.keyboard.press("l");
      await expect(late).toBeDisabled();
      await page.keyboard.press("l");
      if (hold === "keyboard") await page.keyboard.up("Space");
      else await page.mouse.up();
      await expect(result).toHaveText("File · 0:07");
      await late.focus();
    }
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

test("file ruler uses the painted scale and discards interrupted loop edits", async ({page}) => {
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/timeline/");
  const editor = page.getByRole("region",{name:"Loop editor"});
  const ruler = editor.getByRole("slider");
  await page.evaluate(()=>document.fonts.ready);
  await ruler.evaluate(el=>el.scrollIntoView({block:"center"}));
  const scale = (await ruler.locator("span").first().boundingBox())!;
  const move = (ratio:number) => page.mouse.move(scale.x+scale.width*ratio,scale.y+24);
  const begin = async (a:number,b:number) => {
    await move(a);
    await page.mouse.down();
    await move(b);
  };
  await move(.5);
  await page.mouse.down();
  await page.mouse.up();
  await expect(ruler).toHaveAttribute("aria-valuenow","480000");
  await begin(.75,.25);
  await expect(editor.getByText("Loop 0:05.0 – 0:15.0")).toBeInViewport({ratio:1});
  await page.mouse.up();
  const clear = editor.getByRole("button",{name:"Clear loop"});
  await expect(clear).toBeEnabled();
  const y = (await clear.boundingBox())!.y;
  for (const key of ["Escape","l"]) {
    await begin(0,.5);
    await page.keyboard.press(key);
    await page.mouse.up();
    if (key === "l") {
      await expect(clear).toBeDisabled();
      await expect(ruler).toBeFocused();
      await page.keyboard.press("l");
    }
    await expect(editor.getByText("Loop 0:05.0 – 0:15.0")).toBeVisible();
    expect((await clear.boundingBox())!.y).toBe(y);
  }
  await ruler.press("Delete");
  await expect(clear).toBeDisabled();
  await ruler.press("=");
  await expect(editor.getByText("0:01.3")).toBeVisible();
  await ruler.press("PageDown");
  await expect(editor.getByText("0:20.0")).toBeVisible();
  await ruler.press("Home");
  await expect(ruler).toHaveAttribute("aria-valuenow","0");
});

test("live marker capture retains distinct same-time notes and separates permission gates",async ({page})=>{
  await page.setViewportSize({width:320,height:300});
  await page.goto("./components/markers/");
  const section = page.getByRole("region",{name:"Marker capture"});
  const status = section.getByRole("status");
  const note = section.getByRole("textbox");
  const lead = section.getByRole("button",{name:"Lead",exact:true});
  await section.getByRole("switch",{name:"Channel 01"}).press("Space");
  await expect(lead).toBeDisabled();
  await section.getByRole("button",{name:"Good",exact:true}).press("Space");
  await expect(status).toBeInViewport({ratio:1});
  await note.fill("  ");
  await note.press("Enter");
  await expect(status).toContainText("1 added");
  for (const text of ["Left mic","Lead return"]) {
    await note.fill(text);
    await note.press("Enter");
    await expect(note).toBeFocused();
    await expect(note).toBeInViewport({ratio:1});
    await expect(status).toBeInViewport({ratio:1});
    await expect(section.getByRole("button",{name:text+" 0:07"})).toBeDisabled();
  }
  await expect(status).toContainText("3 added");
  await section.getByRole("switch",{name:"Recording"}).press("Space");
  await expect(note).toBeDisabled();
  await expect(section.getByText("Capture locked")).toBeInViewport({ratio:1});
});

test("one-frame intervals keep a visible cap within both ends of the track",async ({page})=>{
  await page.setViewportSize({width:320,height:640});
  await page.goto("./components/timeline/");
  const dots = page.getByRole("region",{name:"Short clips"}).locator('[data-part="interval"]');
  await expect(dots).toHaveCount(4);
  for (const index of [0,2,3]) {
    const dot = dots.nth(index);
    const box = (await dot.boundingBox())!;
    const track = (await dot.locator("..").boundingBox())!;
    expect(box.width).toBe(8);
    expect(box.x).toBeGreaterThanOrEqual(track.x);
    expect(box.x+box.width).toBeLessThanOrEqual(track.x+track.width);
  }
});
