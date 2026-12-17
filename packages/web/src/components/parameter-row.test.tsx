import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ParameterRow } from "./parameter-row";

describe("ParameterRow", () => {
  it("shows the label, the control, and the value", () => {
    render(
      <ParameterRow label="Gate" value="-6 dB">
        <span>control</span>
      </ParameterRow>,
    );
    expect(screen.getByText("Gate")).toBeTruthy();
    expect(screen.getByText("control")).toBeTruthy();
    expect(screen.getByText("-6 dB")).toBeTruthy();
  });
});
