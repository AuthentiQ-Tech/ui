import {expect, test} from "@playwright/test";

test("one-time code slots keep one tab stop and stable recovery", async ({page})=>{
  await page.setViewportSize({width:320,height:740});
  await page.goto("./components/otp-input/?contrast=high&mode=dark");
  const input=page.getByRole("textbox",{name:"Verification code",exact:true});
  const cells=page.locator("form [aria-hidden=true] > [data-slot]");
  const check=page.getByRole("button",{name:"Check length"});
  await expect(cells).toHaveCount(6);
  await page.evaluate(()=>document.fonts.ready);
  await input.scrollIntoViewIfNeeded();
  const top=()=>check.evaluate(el=>el.getBoundingClientRect().top-el.closest("form")!.getBoundingClientRect().top);
  const before=await top();
  await check.click();
  await expect(input).toBeFocused();
  await expect(input).toHaveAttribute("aria-invalid","true");
  await page.keyboard.type("012345");
  await expect(cells.nth(0)).toHaveText("0");
  const gap=await cells.last().evaluate(cell=>{
    const digit = document.createRange();
    digit.selectNode(cell.firstChild!);
    return cell.querySelector("span")!.getBoundingClientRect().left - digit.getBoundingClientRect().right;
  });
  expect(gap).toBeGreaterThan(0);
  const third=await cells.nth(2).boundingBox();
  if(!third)throw Error("Missing third slot");
  await page.mouse.click(third.x+third.width/2,third.y+third.height/2);
  await page.keyboard.press("8");
  await expect(input).toHaveValue("018345");
  await page.keyboard.press("Backspace");
  await expect(input).toHaveValue("01345");
  expect(await top()).toBe(before);
  await page.getByRole("button",{name:"Clear", exact:true}).click();
  await expect(input).toHaveValue("");
  await expect(input).toBeFocused();
  await page.getByRole("switch",{name:"Compact"}).click();
  await expect(cells.first()).toHaveCSS("height","44px");
});

test("high contrast keeps each slot and the insertion point visible", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Chromium emulates Windows forced colors");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 820 });
  await page.goto("./components/otp-input/");
  await page.getByRole("button", { name: "Check length" }).click();
  const cells = page.locator("form .aq-otp [data-slot]");
  await expect(cells.first()).toHaveCSS("outline-width", "2px");
  await expect(cells.last()).toHaveCSS("outline-width", "1px");
  const background = await cells.first().evaluate(el => getComputedStyle(el).backgroundColor);
  await expect(cells.first().locator("span")).not.toHaveCSS("background-color", background);
});
