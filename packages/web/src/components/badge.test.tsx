import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders a dot without a count", () => {
    render(<Badge data-testid="dot" />);
    const badge = screen.getByTestId("dot");
    expect(badge.textContent).toBe("");
    expect(badge.className).toContain("size-1.5");
    expect(badge.className).toContain("bg-error");
  });

  it("shows a capped count", () => {
    render(<Badge count={1200} />);
    const badge = screen.getByText("999+").closest(".aq-badge")!;
    expect(badge.className).toContain("text-label-small");
    expect(badge.className).toContain("text-on-error");
  });
});

it("keeps zero visible and names the full overflow value", () => {
  const {rerender} = render(<Badge size="dot" count={0}/>);
  expect(screen.getByText("0").closest<HTMLElement>(".aq-badge")!.dataset.size).toBe("large");
  rerender(<Badge count={1250}/>);
  expect(screen.getByRole("img",{name:"1250"}).textContent).toBe("999+");
  rerender(<Badge count={1250} visible={false}/>);
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.getByText("999+").closest(".aq-badge")!.hasAttribute("data-hidden")).toBe(true);
});

it("keeps diagnostic text exact and passive", () => {
  render(<Badge animate={false}>1250 underruns</Badge>);
  const badge = screen.getByText("1250 underruns");
  expect(badge.className).toContain("bg-surface-container-highest");
  expect(badge.tabIndex).toBe(-1);
  expect(badge.hasAttribute("data-still")).toBe(true);
});
