import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ParameterRow } from "./parameter-row";

describe("ParameterRow", () => {
  it("keeps the caption with the optional reading", () => {
    const { rerender } = render(<ParameterRow label="Trim" valueLabel="Saved">control</ParameterRow>);
    expect(screen.queryByText("Saved")).toBeNull();
    rerender(<ParameterRow label="Trim" valueLabel="Saved" value="−10.0 dB">control</ParameterRow>);
    expect(screen.getByText("Saved").parentElement?.textContent).toBe("Saved−10.0 dB");
  });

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

it("reserves the widest value without putting it in the reading", () => {
  const { container } = render(<ParameterRow label="Cutoff" value="9999.9 Hz" valueMeasure="20000.0 Hz">control</ParameterRow>);
  const reading = container.querySelector("bdi");
  expect(reading?.getAttribute("data-measure")).toBe("20000.0 Hz");
  expect(reading?.textContent).toBe("9999.9 Hz");
});
