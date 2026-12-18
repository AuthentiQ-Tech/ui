import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChannelStrip } from "./channel-strip";

describe("ChannelStrip", () => {
  it.each([["Pulpit", "Pulpit"], ["  ", "Channel"]])("names %j and widens the meter for touch", (name, label) => {
    render(
      <ChannelStrip
        name={name}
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
    expect(screen.getByRole("button", { name: label })).toBeTruthy();
    expect(screen.getByRole("meter", { name: label + " level" }).className.split(" ")).toContain("w-11");
  });
});
