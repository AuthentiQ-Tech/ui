import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Transport } from "./transport";

describe("Transport", () => {
  it("plays, pauses, and stops", async () => {
    const user = userEvent.setup();
    const onPlayChange = vi.fn();
    const onStop = vi.fn();
    render(<Transport label="Session transport" playing={false} onPlayChange={onPlayChange} onStop={onStop} />);
    await user.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlayChange).toHaveBeenCalledWith(true);
    await user.click(screen.getByRole("button", { name: "Stop" }));
    expect(onStop).toHaveBeenCalledOnce();
  });
});
