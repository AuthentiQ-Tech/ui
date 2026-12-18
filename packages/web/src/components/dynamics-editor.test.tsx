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
