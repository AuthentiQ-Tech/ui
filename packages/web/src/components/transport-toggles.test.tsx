import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { TransportToggles } from "./transport-toggles";

function Harness() {
  const [mute, setMute] = useState(false);
  const [linked, setLinked] = useState(true);
  return (
    <TransportToggles
      label="Vocal channel"
      mute={mute}
      solo={false}
      bypass={false}
      linked={linked}
      onMuteChange={setMute}
      onSoloChange={() => undefined}
      onBypassChange={() => undefined}
      onLinkedChange={setLinked}
    />
  );
}

describe("TransportToggles", () => {
  it("omits unavailable actions and skips a locked selection", async () => {
    render(<TransportToggles label="Pair" mute disabled onMuteChange={() => undefined} />);
    const mute = screen.getByRole("button");
    expect(mute.getAttribute("aria-pressed")).toBe("true");
    expect(mute).toHaveProperty("disabled", true);
    await userEvent.tab();
    expect(document.activeElement).not.toBe(mute);
  });

  it("toggles mute and keeps link pressed", async () => {
    render(<Harness />);
    const mute = screen.getByRole("button", { name: "Mute" });
    expect(mute.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(mute);
    expect(mute.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Link" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("opens the chain when stereo linking is released", async () => {
    render(<Harness />);
    const button = screen.getByRole("button", { name: "Link" });
    const bridge = button.querySelector('[data-part="bridge"]');
    const joined = bridge?.getAttribute("d");
    await userEvent.click(button);
    expect(button.getAttribute("aria-pressed")).toBe("false");
    expect(bridge?.getAttribute("d")).not.toBe(joined);
  });
});
