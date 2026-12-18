import { MicIcon } from "@authentiq-tech/icons";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("names the empty condition", () => {
    render(<EmptyState title="Nothing recorded" supporting="Arm a channel to start." />);
    expect(screen.getByText("Nothing recorded")).toBeTruthy();
    expect(screen.getByText("Arm a channel to start.")).toBeTruthy();
  });

  it("keeps focus on the action when help and media change", () => {
    const action = <button>Arm</button>;
    const { rerender } = render(<EmptyState title="No takes" action={action}/>);
    const button = screen.getByRole("button");
    button.focus();
    rerender(<EmptyState title="No takes" supporting="Ready" media={<MicIcon/>} action={action}/>);
    expect(document.activeElement).toBe(button);
  });
});
