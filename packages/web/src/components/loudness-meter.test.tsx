import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LoudnessMeter } from "./loudness-meter";

describe("LoudnessMeter", () => {
  it("shows momentary, short, and integrated loudness", () => {
    render(<LoudnessMeter label="Program" momentary={-14} shortTerm={-16} integrated={-18} />);
    expect(screen.getByRole("meter", { name: "Program" })).toBeTruthy();
    expect(screen.getByText("Momentary")).toBeTruthy();
    expect(screen.getByText("-16 LUFS")).toBeTruthy();
    expect(screen.getByText("-18 LUFS")).toBeTruthy();
  });
});
