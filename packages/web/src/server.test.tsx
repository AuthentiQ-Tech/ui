import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ThemeStyle } from "./server";

describe("ThemeStyle", () => {
  it("renders scoped light and dark color roles for a runtime seed", () => {
    const html = renderToStaticMarkup(<ThemeStyle selector=':root[data-tenant="ngoma"]' seed="#8a4b2f" />);
    expect(html).toContain(':root[data-tenant="ngoma"] {');
    expect(html).toContain(':root[data-tenant="ngoma"][data-mode="dark"] {');
    expect(html).toContain("--md-sys-color-primary:");
  });

  it("rejects invalid seeds and unsafe selectors", () => {
    expect(() => renderToStaticMarkup(<ThemeStyle selector=":root" seed="red" />)).toThrow(/seed/);
    expect(() => renderToStaticMarkup(<ThemeStyle selector=":root}</style><script>" seed="#000000" />)).toThrow(/selector/);
  });
});
