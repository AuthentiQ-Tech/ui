import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { extractProps } from "../scripts/props";

const components = join(dirname(fileURLToPath(import.meta.url)), "components");

describe("extractProps", () => {
  it("reads Button props and variant defaults from the component source", () => {
    const props = extractProps(join(components, "button.tsx"), "Button");
    expect(props.find((prop) => prop.name === "variant")).toMatchObject({ required: false, defaultValue: "filled" });
    expect(props.find((prop) => prop.name === "disabled")?.defaultValue).toBe("false");
    expect(props.find((prop) => prop.name === "asChild")?.type).toBe("false | true");
    expect(props.some((prop) => prop.name === "className")).toBe(false);
  });

  it("marks IconButton aria-label required and keeps the selected icon default", () => {
    const props = extractProps(join(components, "icon-button.tsx"), "IconButton");
    expect(props.find((prop) => prop.name === "aria-label")).toMatchObject({ required: true });
    expect(props.find((prop) => prop.name === "selectedIcon")?.defaultValue).toBe("icon");
  });
});
