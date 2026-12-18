import { createSignal } from "../audio/signal";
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

  it("locks an existing focus and resumes keyboard jumps", async () => {
    const user = userEvent.setup();
    const jump = vi.fn();
    const view = (disabled: boolean) => <Timeline label="Take" clips={[{ id: "a", label: "Start", lane: "Room", start: 0, end: 1 }]}
      selectedId="a" disabled={disabled} onSelect={jump}/>;
    const { rerender } = render(view(false));
    const cue = screen.getByRole("button", { current: true });
    await user.tab();
    rerender(view(true));
    expect(document.activeElement).toBe(cue);
    await user.keyboard("{Enter} ");
    expect(jump).not.toHaveBeenCalled();
    rerender(view(false));
    await user.keyboard(" ");
    expect(jump).toHaveBeenCalledWith("a");
    rerender(<Timeline label="Take" clips={[{ id: "a", label: "Start", lane: "Room", start: 0, end: 1 }]}/>);
    expect(cue.getAttribute("aria-disabled")).toBe("true");
  });

  it("coalesces positions and cancels a pending paint on source replacement", () => {
    vi.useFakeTimers();
    try {
      const position = createSignal(0);
      const {container, rerender} = render(<Timeline label="Take" clips={[]} playhead={position}/>);
      const read = () => container.querySelector("div > div[style]")?.getAttribute("style");
      position.set(0.25);
      position.set(2);
      expect(read()).toContain("--cue-position: 0;");
      vi.advanceTimersByTime(20);
      expect(read()).toContain("--cue-position: 1;");
      position.set(0.9);
      rerender(<Timeline label="Take" clips={[]} playhead={0.5}/>);
      position.set(0);
      vi.advanceTimersByTime(20);
      expect(read()).toContain("--cue-position: 0.5;");
    } finally {
      vi.useRealTimers();
    }
  });
});
