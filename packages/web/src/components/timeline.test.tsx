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

it("keeps ruler commands in frames and preserves focus across a file lock", async () => {
  const user = userEvent.setup();
  const onSeek = vi.fn();
  const onLoopChange = vi.fn();
  const file = {id:"take",length:960000,sampleRate:48000,onSeek,onLoopChange};
  const view = (disabled:boolean) => <Timeline clips={[]} playhead={0.25} label="Take" disabled={disabled} file={file}/>;
  const {rerender} = render(view(false));
  await user.tab();
  await user.keyboard("{ArrowRight}{Shift>}{Home}{/Shift}");
  expect(onSeek).toHaveBeenCalledWith(288000);
  expect(onLoopChange).toHaveBeenCalledWith([0,240000]);
  rerender(view(true));
  await user.keyboard("{End}{Delete}");
  expect(document.activeElement).toBe(screen.getByRole("slider"));
  expect(onSeek).toHaveBeenCalledTimes(1);
  expect(onLoopChange).toHaveBeenCalledTimes(1);
});

it("commits one rounded loop edge, rejects reversal and drops drafts on lock", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const view = (disabled:boolean) => <Timeline clips={[]} label="Take" disabled={disabled}
    file={{id:"voice",length:10000,sampleRate:1000,peaks:[],loop:[500,8000],onSeek:vi.fn(),onLoopChange:change}}/>;
  const {rerender} = render(view(false));
  const input = screen.getByLabelText(/Loop start/);
  await user.clear(input);
  await user.type(input,"1.4556{Enter}");
  expect(change).toHaveBeenCalledWith([1456,8000]);
  await user.clear(input);
  await user.type(input,"8{Enter}");
  await user.clear(input);
  await user.type(input,"2");
  rerender(view(true));
  expect(screen.getByLabelText(/Loop start/).hasAttribute("disabled")).toBe(true);
  rerender(view(false));
  expect((screen.getByLabelText(/Loop start/) as HTMLInputElement).value).toBe("0.5");
  expect(change).toHaveBeenCalledTimes(1);
});
