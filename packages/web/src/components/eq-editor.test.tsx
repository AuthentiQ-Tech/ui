import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EqEditor } from "./eq-editor";

describe("EqEditor", () => {
  it("steps a band gain from the keyboard", async () => {
    const user = userEvent.setup();
    const onBandLive = vi.fn();
    render(
      <EqEditor
        label="Vocal EQ"
        bands={[{ id: "Presence", frequency: 4000, gain: 2 }]}
        onBandLive={onBandLive}
        onBandCommit={onBandLive}
      />,
    );
    await user.tab();
    await user.keyboard("{ArrowUp}");
    expect(onBandLive).toHaveBeenCalledWith("Presence", 3);
  });
});
