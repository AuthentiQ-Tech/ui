import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { createSignal } from "../audio/signal";
import { BusSection } from "./bus-section";

const frame = { momentary: -19, shortTerm: -18, integrated: -16, truePeak: 1.2, loudness: 2, limiter: 0, lra: 8, correlation: -0.35 };

it("keeps native output units, independent latency and real zero through loss", async () => {
  const source = createSignal<typeof frame | null>(frame);
  render(<BusSection label="Broadcast" buses={[{ id: "a", name: "Radio", frame: source, latencyMs: 0 }]}/>);
  expect(screen.getByText("1.2 dBTP")).toBeTruthy();
  expect(screen.getByText("−18.0 LUFS")).toBeTruthy();
  expect(screen.getByText("−0.35")).toBeTruthy();
  expect(screen.queryByRole("meter")).toBeNull();
  source.set(null);
  await screen.findByText("No signal");
  expect(screen.getByText("0 ms")).toBeTruthy();
  expect(screen.queryByText("1.2 dBTP")).toBeNull();
  source.set({...frame, truePeak:0});
  await screen.findByText("0.0 dBTP");
});

it("limits the trace to ten minutes and breaks it at missing samples", () => {
  const history = [...Array<number>(597).fill(NaN), -16, -20, NaN, -15, -14];
  render(<BusSection label="Broadcast" buses={[{ id:"b", name:"Main", frame, history }]}/>);
  expect(screen.getByRole("img").querySelector("path")?.getAttribute("d")).toBe("M595 8L596 12M598 7L599 6");
});

it("paints isolated seconds at the limits without bridging the gap", () => {
  const history = [-40, NaN, -8];
  render(<BusSection label="Broadcast" buses={[{ id:"b", name:"Main", frame, history }]}/>);
  expect(screen.getByRole("img").querySelector("path")?.getAttribute("d")).toBe("M597 32l0 0M599 0l0 0");
});
