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
