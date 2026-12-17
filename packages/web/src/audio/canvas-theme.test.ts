import { describe, expect, it, vi } from "vitest";
import { createCanvasTheme, sizeCanvas } from "./canvas-theme";

describe("createCanvasTheme", () => {
  it("reads a role and refreshes when the theme attribute changes", async () => {
    const root = document.createElement("div");
    root.style.setProperty("--md-sys-color-primary", "#112233");
    document.body.append(root);
    const seen: string[] = [];
    const theme = createCanvasTheme(root, () => seen.push(theme.color("primary")));
    expect(theme.color("primary")).toBe("#112233");
    root.style.setProperty("--md-sys-color-primary", "#445566");
    root.setAttribute("data-theme", "herald-mix");
    await vi.waitFor(() => expect(seen.at(-1)).toBe("#445566"));
    theme.destroy();
    root.remove();
  });
});

describe("sizeCanvas", () => {
  it("scales the backing store by devicePixelRatio", () => {
    vi.stubGlobal("devicePixelRatio", 2);
    const canvas = document.createElement("canvas");
    const setTransform = vi.fn();
    canvas.getContext = (() => ({ setTransform })) as unknown as HTMLCanvasElement["getContext"];
    const context = sizeCanvas(canvas, 10, 20);
    expect(canvas.width).toBe(20);
    expect(canvas.height).toBe(40);
    expect(context).not.toBeNull();
    expect(setTransform).toHaveBeenCalledWith(2, 0, 0, 2, 0, 0);
    vi.unstubAllGlobals();
  });
});
