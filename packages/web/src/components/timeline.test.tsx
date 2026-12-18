import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Timeline } from "./timeline";

describe("Timeline", () => {
  it("selects a clip", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <Timeline
        label="Session timeline"
        playhead={0.25}
        clips={[{ id: "talk", lane: "Talk", label: "Message", start: 0.2, end: 0.6 }]}
        onSelect={onSelect}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Message" }));
    expect(onSelect).toHaveBeenCalledWith("talk");
  });
});
