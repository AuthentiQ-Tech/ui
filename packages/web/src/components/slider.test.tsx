import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Slider } from "./slider";

function Harness() {
  const [value, setValue] = useState(10);
  return <Slider label="Trim" min={0} max={20} step={1} value={value} onValueChange={setValue} />;
}

describe("Slider", () => {
  it("steps with the arrow keys", async () => {
    render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Trim" });
    expect(slider.getAttribute("aria-valuenow")).toBe("10");
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(slider.getAttribute("aria-valuenow")).toBe("11");
  });

  it("does not move while disabled", async () => {
    const calls: number[] = [];
    render(<Slider label="Trim" disabled value={4} onValueChange={(value) => calls.push(value)} />);
    const slider = screen.getByRole("slider", { name: "Trim" });
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(calls).toEqual([]);
  });
});

it("previews monitorDb before finishing a keyboard edit and reset", async () => {
  const events: string[] = [];
  render(<Slider label="Monitor" min={-60} max={12} step={0.5} defaultValue={-20}
    unit="dB" value={-18} onValueChange={v => events.push("preview " + v)}
    onCommit={v => events.push("finish " + v)}/>);
  const slider = screen.getByRole("slider");
  slider.focus();
  await userEvent.keyboard("{ArrowDown}");
  fireEvent.doubleClick(slider);
  expect(events).toEqual(["preview -18.5","finish -18.5","preview -20","finish -20"]);
});

it("keeps the range ordered and announces each limit in seconds", async () => {
  const calls: number[][] = [];
  render(<Slider range label="Loop" unit="s" value={[20,70]} onValueChange={v=>calls.push(v)} onCommit={v=>calls.push(v)}/>);
  const upper = screen.getByRole("slider", {name:"Loop maximum"});
  expect(upper.getAttribute("aria-valuetext")).toBe("70 s");
  upper.focus();
  await userEvent.keyboard("{Home}");
  expect(calls).toEqual([[20,20],[20,20]]);
});

it("finishes a cancelled pointer edit once at its final position", () => {
  const calls: string[] = [];
  render(<Slider label="Level" value={10} onValueChange={v=>calls.push("live " + v)} onCommit={v=>calls.push("commit " + v)}/>);
  const slider = screen.getByRole("slider");
  slider.setPointerCapture = () => {};
  slider.getBoundingClientRect = () => new DOMRect(0,0,100,44);
  fireEvent.pointerDown(slider,{pointerId:1, clientX:30});
  fireEvent.pointerCancel(slider,{pointerId:1, clientX:50});
  fireEvent.pointerUp(slider,{pointerId:1, clientX:60});
  expect(calls).toEqual(["live 30","live 50","commit 50"]);
});

it("keeps coincident limits keyboard accessible without painting a false interval", () => {
  const calls: number[][] = [];
  const {container} = render(<Slider range value={[50,50]} label="Loop" step={10} marks
    onValueChange={v=>calls.push(v)}/>);
  expect(container.querySelectorAll(".aq-track[data-filled]")).toHaveLength(0);
  expect(container.querySelectorAll(".aq-stop")).toHaveLength(10);
  fireEvent.keyDown(screen.getByRole("slider",{name:"Loop maximum"}), {key:"ArrowRight"});
  expect(calls).toEqual([[50,60]]);
});
