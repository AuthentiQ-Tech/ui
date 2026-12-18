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

  it("locks an existing focus and resumes keyboard jumps", async () => {
    const user = userEvent.setup();
    const jump = vi.fn();
    const view = (disabled: boolean) => <Markers label="Take" markers={[{ id: "a", label: "Start", kind: "note" }]}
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
    rerender(<Markers label="Take" markers={[{ id: "a", label: "Start", kind: "note" }]}/>);
    expect(cue.getAttribute("aria-disabled")).toBe("true");
  });
});

it("accepts live notes independently of seeking and channel selection", async () => {
  const user = userEvent.setup();
  const onMark = vi.fn();
  render(<Markers label="Take" disabled markers={[]} capture={{canMark:true,canLead:false,onMark}}/>);
  await user.click(screen.getByRole("button",{name:"Lead"}));
  const note = screen.getByRole("textbox");
  await user.type(note,"   {Enter}");
  expect(onMark).not.toHaveBeenCalled();
  await user.type(note,"choir {Enter}");
  expect(onMark).toHaveBeenCalledWith("note","choir");
  await user.click(screen.getByRole("button",{name:"Good"}));
  expect(onMark).toHaveBeenCalledWith("good");
  expect(onMark).toHaveBeenCalledTimes(2);
});
