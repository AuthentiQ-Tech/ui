import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadInstalledCatalog, searchCatalog, showComponent, type Catalog } from "../src/catalog";
import { UiCliError } from "../src/errors";
import { callTool, handleMcpMessage } from "../src/mcp";

const catalog: Catalog = {
  components: [
    {
      name: "Button",
      slug: "button",
      import: 'import { Button } from "@authentiq-tech/web"',
      summary: "Common button.",
      when: "The main action in a view",
      category: "actions",
      status: "stable",
      m3: "ButtonTokens.kt",
      replaces: "button.tsx",
      related: ["IconButton"],
      doc: "dist/docs/components/button.md",
      headings: ["Do / Don't"],
      doDont: "Don't use a filled primary button for a destructive confirm.",
      props: [],
      markdown: "# Button\n\nGenerated props.",
    },
  ],
  foundations: [
    {
      title: "Theming",
      doc: "docs/foundations/theming.md",
      headings: ["Density"],
      body: 'data-density="compact" tightens a console. Tablet controls use size="touch".',
    },
  ],
  tokens: [
    { name: "warning", kind: "color", utilities: ["bg-warning", "text-warning", "border-warning"] },
    { name: "body-medium", kind: "type", utilities: ["text-body-medium"] },
  ],
  icons: [{ name: "mic", tags: ["mute"], import: 'import { MicIcon } from "@authentiq-tech/icons"' }],
};

describe("search and show", () => {
  it("finds a destructive action, a token utility, and density", () => {
    expect(searchCatalog(catalog, "destructive")[0]?.title).toBe("Button");
    expect(searchCatalog(catalog, "warning")[0]?.detail).toContain("bg-warning");
    expect(searchCatalog(catalog, "density")[0]?.title).toBe("Theming");
  });

  it("reads the workspace catalog when the packages are not installed in node_modules", () => {
    const installed = loadInstalledCatalog(join(dirname(fileURLToPath(import.meta.url)), ".."));
    expect(searchCatalog(installed, "destructive")[0]?.title).toBe("Button");
    expect(searchCatalog(installed, "warning")[0]?.detail).toContain("bg-warning");
    expect(showComponent(installed, "Button")).toContain("Emphasis level.");
  });

  it("prints the generated component doc", () => {
    expect(showComponent(catalog, "button")).toContain("Generated props.");
    expect(() => showComponent(catalog, "Missing")).toThrow(UiCliError);
  });
});

describe("mcp", () => {
  it("lists tools and returns a component doc", () => {
    const listed = handleMcpMessage({ id: 1, method: "tools/list" }, catalog);
    expect(JSON.stringify(listed)).toContain("get_icon");
    const component = handleMcpMessage({ id: 2, method: "tools/call", params: { name: "get_component", arguments: { name: "Button" } } }, catalog);
    expect(JSON.stringify(component)).toContain("Generated props.");
    const missing = handleMcpMessage({ id: 3, method: "tools/call", params: { name: "get_icon", arguments: { name: "mic" } } }, catalog);
    expect(JSON.stringify(missing)).toContain("MicIcon");
  });

  it("ignores notifications that have no id", () => {
    expect(handleMcpMessage({ method: "notifications/initialized" }, catalog)).toBeUndefined();
  });
});

it("searches intended use and resolves exact names before variant tags", () => {
  const icons = [
    { name: "home-filled", tags: ["home"], import: "HomeFilledIcon" },
    { name: "home", tags: ["home"], import: "HomeIcon", meaning: "Root destination" },
  ];
  const library = { ...catalog, icons };
  expect(searchCatalog(library, "root destination")[0]?.title).toBe("home");
  expect(JSON.parse(callTool("get_icon", { name: "home" }, library)).import).toBe("HomeIcon");
});
