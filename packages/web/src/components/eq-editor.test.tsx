import { act, fireEvent, render, screen } from "@testing-library/react";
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

it("previews before committing a fine step and skips a locked band", async () => {
  const user = userEvent.setup();
  const events: number[] = [];
  const props = { label: "Mix", bands: [{ id: "Bass", frequency: 20, gain: 0 }],
    onBandLive: (_: string, gain: number) => events.push(gain),
    onBandCommit: (_: string, gain: number) => events.push(gain * 10) };
  const view = render(<EqEditor {...props} />);
  await user.tab();
  await user.keyboard("{Shift>}{ArrowDown}{/Shift}");
  expect(events).toEqual([-0.1, -1]);
  view.rerender(<EqEditor {...props} disabled />);
  expect(screen.getByRole("slider").tabIndex).toBe(-1);
  await user.keyboard("{End}");
  expect(events).toHaveLength(2);
});

it("marks only the band associated with the host reading after a reorder", () => {
  const bands = [{ id: "Low", frequency: 60, gain: 2 }, { id: "Body", frequency: 62, gain: -1 }];
  const view = render(<EqEditor label="Mix" bands={bands} activeId="Body" />);
  view.rerender(<EqEditor label="Mix" bands={[...bands].reverse()} activeId="Body" disabled />);
  expect(screen.getByRole("slider", { name: "Body" }).hasAttribute("data-selected")).toBe(true);
  expect(screen.getByRole("slider", { name: "Low" }).hasAttribute("data-selected")).toBe(false);
});

it("edits complete bands with keys and normalizes drafts only once", async () => {
  const user = userEvent.setup();
  const band = { id: "Vocal", frequency: 1000, gain: 3, q: 1 };
  const live = vi.fn();
  const commit = vi.fn();
  render(<EqEditor label="Mix" bands={[band]} onEditLive={live} onEditCommit={commit}/>);
  await user.tab();
  await user.keyboard("{Shift>}{ArrowRight}{/Shift}{PageUp}");
  expect(live).toHaveBeenNthCalledWith(1, { ...band, frequency: 1001 });
  expect(live).toHaveBeenNthCalledWith(2, { ...band, q: 1.1 });
  const q = screen.getByLabelText("Q");
  await user.clear(q);
  await user.type(q, "12{Escape}");
  expect(commit).toHaveBeenCalledTimes(2);
  await user.clear(q);
  await user.type(q, "12{Enter}");
  expect(commit).toHaveBeenCalledTimes(3);
  expect(commit).toHaveBeenLastCalledWith({ ...band, q: 10 });
});

it("groups wheel previews into one edit and cancels a pending wheel timer", () => {
  const band = { id: "Peak", frequency: 200, gain: 3, q: 1 };
  const live = vi.fn();
  const commit = vi.fn();
  const cancel = vi.fn();
  render(<EqEditor label="Mix" bands={[band]} onEditLive={live} onEditCommit={commit} onEditCancel={cancel}/>);
  const handle = screen.getByRole("slider");
  vi.useFakeTimers();
  try {
    fireEvent.wheel(handle, { deltaY: -10 });
    act(() => vi.advanceTimersByTime(200));
    fireEvent.wheel(handle, { deltaY: -10 });
    act(() => vi.advanceTimersByTime(249));
    expect(commit).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(commit).toHaveBeenCalledExactlyOnceWith({ ...band, q: 1.21 });
    fireEvent.wheel(handle, { deltaY: 10 });
    fireEvent.keyDown(handle, { key: "Escape" });
    expect(live).toHaveBeenLastCalledWith(band);
    expect(cancel).toHaveBeenCalledExactlyOnceWith(band);
    act(() => vi.advanceTimersByTime(300));
    expect(commit).toHaveBeenCalledTimes(1);
  } finally {
    vi.useRealTimers();
  }
});
