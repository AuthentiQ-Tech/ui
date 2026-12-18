import { createSignal } from "../audio/signal";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BusSection } from "./bus-section";

describe("BusSection", () => {
  it("names each bus meter", () => {
    render(<BusSection label="Outputs" buses={[{ id: "house", name: "House", level: -12 }]} />);
    expect(screen.getByRole("group", { name: "Outputs" })).toBeTruthy();
    expect(screen.getByRole("meter", { name: "House" })).toBeTruthy();
  });
});

it("distinguishes missing buses from missing readings and real zero", () => {
  const {rerender} = render(<BusSection label="Mix" buses={[]}/>);
  expect(screen.getByText("No outputs")).toBeTruthy();
  rerender(<BusSection label="Mix" buses={[{id:"a", name:"A", level:NaN}, {id:"b", name:"B", level:0}]}/>);
  expect(screen.getByRole("meter", {name:"A"}).getAttribute("aria-valuetext")).toBe("No signal");
  expect(screen.getByText("0.0 dBFS")).toBeTruthy();
});

it("returns to the initial snapshot after a live reading changed outside React", async () => {
  const level = createSignal(-18);
  const bus = {id:"stream", name:"Stream"};
  const view = render(<BusSection label="Mix" buses={[{...bus, level}]}/>);
  level.set(-12);
  expect(await screen.findByText("-12.0 dBFS")).toBeTruthy();
  view.rerender(<BusSection label="Mix" buses={[{...bus, level:-18}]}/>);
  expect(screen.getByText("-18.0 dBFS")).toBeTruthy();
});

it("keeps the visible reading on the same scale as the accessible meter", () => {
  render(<BusSection label="Mix" buses={[{id:"a", name:"A", level:-90}, {id:"b", name:"B", level:2}]}/>);
  for (const [name, db] of [["A", -60], ["B", 0]] as const) {
    expect(screen.getByText(db.toFixed(1) + " dBFS")).toBeTruthy();
    expect(screen.getByRole("meter", { name }).getAttribute("aria-valuenow")).toBe(String(db));
  }
});
