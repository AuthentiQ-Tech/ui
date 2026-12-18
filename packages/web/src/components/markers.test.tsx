import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Markers } from "./markers";

describe("Markers", () => {
  it("selects a marker", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Markers label="Cues" markers={[{ id: "sermon", kind: "sermon", label: "Sermon start" }]} onSelect={onSelect} />);
    await user.click(screen.getByRole("button", { name: "Sermon start" }));
    expect(onSelect).toHaveBeenCalledWith("sermon");
  });
});
