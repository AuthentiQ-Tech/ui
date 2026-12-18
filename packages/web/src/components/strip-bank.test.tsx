import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { StripBank, type StripGroup } from "./strip-bank";

const groups: StripGroup[] = [
  {
    id: "room",
    label: "Room",
    channels: [
      { id: "aisle", name: "Aisle", level: -18, fader: -6, pan: 0, mute: false, solo: false },
      { id: "boom", name: "Boom", level: -12, fader: -6, pan: 0, mute: false, solo: false },
    ],
  },
];

describe("StripBank", () => {
  it("moves focus without selecting, then selects by stable ID", async () => {
    const select = vi.fn();
    render(
      <StripBank
        label="Channels"
        groups={groups}
        onSelect={select}
        selectedId="aisle"
        trim
        onFaderLive={() => undefined}
        onFaderCommit={() => undefined}
        onPanLive={() => undefined}
        onPanCommit={() => undefined}
        onMuteChange={() => undefined}
        onSoloChange={() => undefined}
      />,
    );
    const aisle = screen.getByRole("button", { name: "Aisle" });
    aisle.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Boom" }));
    expect(select).not.toHaveBeenCalled();
    expect(aisle.getAttribute("aria-current")).toBe("true");
    expect(document.activeElement?.hasAttribute("aria-current")).toBe(false);
    await userEvent.keyboard("{Enter}");
    expect(select).toHaveBeenCalledWith("boom");
    const fader = screen.getByRole("slider", { name: "Boom fader" });
    expect(fader.getAttribute("aria-valuemin")).toBe("-24");
    expect(fader.getAttribute("aria-valuemax")).toBe("24");
  });
});
