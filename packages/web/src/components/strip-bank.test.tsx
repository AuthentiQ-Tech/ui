import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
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
  it("moves focus to the next channel", async () => {
    render(
      <StripBank
        label="Channels"
        groups={groups}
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
  });
});
