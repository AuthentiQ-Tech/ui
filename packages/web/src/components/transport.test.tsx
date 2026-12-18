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
  it("retains the play glyph through reversal and locks unavailable commands", async () => {
    const user = userEvent.setup();
    const play = vi.fn();
    const { rerender } = render(<Transport label="Session" onPlayChange={play} />);
    const glyph = screen.getByRole("button").querySelector("svg");
    expect(glyph).toBeTruthy();
    await user.tab();
    await user.keyboard(" ");
    expect(play).toHaveBeenCalledWith(true);
    rerender(<Transport label="Session" playing onPlayChange={play} />);
    expect(document.activeElement?.querySelector("svg")).toBe(glyph);
    expect(screen.getByRole("button", { name: "Pause" }).hasAttribute("aria-pressed")).toBe(false);
    await user.keyboard("{Enter}");
    expect(play).toHaveBeenLastCalledWith(false);
    rerender(<Transport label="Session" disabled onPlayChange={play} />);
    await user.click(screen.getByRole("button"));
    expect(play).toHaveBeenCalledTimes(2);
  });
});
