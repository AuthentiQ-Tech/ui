import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DynamicsEditor } from "./dynamics-editor";

describe("DynamicsEditor", () => {
  it("steps the threshold and the ratio from the keyboard", async () => {
    const user = userEvent.setup();
    const onThreshold = vi.fn();
    const onRatio = vi.fn();
    render(
      <DynamicsEditor
        label="Vocal dynamics"
        threshold={-18}
        ratio={4}
        onThresholdLive={onThreshold}
        onThresholdCommit={onThreshold}
        onRatioLive={onRatio}
        onRatioCommit={onRatio}
      />,
    );
    screen.getByRole("slider", { name: "Threshold" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(onThreshold).toHaveBeenCalledWith(-17);
    screen.getByRole("slider", { name: "Ratio" }).focus();
    await user.keyboard("{ArrowUp}");
    expect(onRatio).toHaveBeenCalledWith(5);
  });
});

it("previews before committing tenths and skips locked controls", async () => {
  const user = userEvent.setup();
  const calls: string[] = [];
  const props = {
    label: "Vocal", threshold: -18, ratio: 4, step: 0.1 as const,
    onThresholdLive: (value: number) => calls.push("live " + value),
    onThresholdCommit: (value: number) => calls.push("commit " + value),
  };
  const view = render(<DynamicsEditor {...props}/>);
  await user.tab();
  await user.keyboard("{ArrowRight}");
  view.rerender(<DynamicsEditor {...props} disabled/>);
  await user.keyboard("{Home}");
  expect(calls).toEqual(["live -17.9", "commit -17.9"]);
  expect(screen.getAllByRole("slider").every(el => el.tabIndex === -1)).toBe(true);
});

it("draws the exact soft knee, even when the visible range cuts it in half", () => {
  const view = render(<DynamicsEditor label="Mix" threshold={-30} ratio={4} kneeDb={24}/>);
  const path = () => view.container.querySelector("path:last-child")!.getAttribute("d");
  expect(path()).toBe("M0 60L18 42Q30 30 42 27L60 22.5");
  expect(screen.getByRole("slider", { name: "Threshold" }).style.top).toBe("53.75%");
  view.rerender(<DynamicsEditor key="end" label="Mix" threshold={0} ratio={4} kneeDb={24}/>);
  expect(path()).toBe("M0 60L48 12Q54 6 60 2.25L60 2.25");
});
