import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tooltip } from "./tooltip";

describe("Tooltip", () => {
  it("shows a plain tip", () => {
    render(
      <Tooltip content="Mute the channel" open>
        <button type="button">Mute</button>
      </Tooltip>,
    );
    expect(screen.getByRole("tooltip").textContent).toBe("Mute the channel");
  });

  it("shows a rich tip with a title", () => {
    render(
      <Tooltip variant="rich" title="On air" content="The bus is live." open>
        <button type="button">Live</button>
      </Tooltip>,
    );
    const tip = screen.getByRole("tooltip");
    expect(tip.textContent).toContain("On air");
    expect(tip.textContent).toContain("The bus is live.");
    expect(tip.className).toContain("aq-paper");
  });
});

it("keeps compact tips inside the trigger theme", () => {
  render(<div data-theme="herald-mix"><Tooltip open size="compact" content="Seek"><button>Forward</button></Tooltip></div>);
  const tip = screen.getByRole("tooltip");
  expect(tip.closest("[data-theme]")?.getAttribute("data-theme")).toBe("herald-mix");
  expect(tip.className).toContain("min-h-5");
});

it("gives actionable help a named dialog", () => {
  render(<Tooltip open variant="rich" title="Help" content="Try this" action={<button>Done</button>}><button>Learn</button></Tooltip>);
  expect(screen.getByRole("dialog",{name:"Help"}).contains(screen.getByRole("button",{name:"Done"}))).toBe(true);
  expect(screen.queryByRole("tooltip")).toBeNull();
});
