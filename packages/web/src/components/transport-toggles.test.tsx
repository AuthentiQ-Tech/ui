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
  it("toggles mute and keeps link pressed", async () => {
    render(<Harness />);
    const mute = screen.getByRole("button", { name: "Mute" });
    expect(mute.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(mute);
    expect(mute.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Link" }).getAttribute("aria-pressed")).toBe("true");
  });
});
