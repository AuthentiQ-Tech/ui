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
    expect(tip.className).toContain("bg-surface-container");
  });
});
