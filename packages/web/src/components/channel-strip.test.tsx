import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChannelStrip } from "./channel-strip";

describe("ChannelStrip", () => {
  it("names the channel and widens the meter for touch", () => {
    render(
      <ChannelStrip
        name="Pulpit"
        level={-12}
        fader={-6}
        pan={0}
        mute={false}
        solo={false}
        size="touch"
        onFaderLive={() => undefined}
        onFaderCommit={() => undefined}
        onPanLive={() => undefined}
        onPanCommit={() => undefined}
        onMuteChange={() => undefined}
        onSoloChange={() => undefined}
      />,
    );
    expect(screen.getByRole("button", { name: "Pulpit" })).toBeTruthy();
    expect(screen.getByRole("meter", { name: "Pulpit level" }).className.split(" ")).toContain("w-11");
  });
});
