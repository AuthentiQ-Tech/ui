import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MenuIcon, CloseIcon, MenuCloseMorph, ExpandIcon, CollapseIcon, ExpandCollapseMorph, FullscreenIcon, FullscreenExitIcon, FullscreenExitMorph, VisibilityIcon, VisibilityOffIcon, VisibilityOffMorph, ChevronLeftIcon, ChevronRightIcon, ChevronLeftChevronRightMorph, SceneStoreIcon, SceneRecallIcon, SceneStoreRecallMorph, PresetImportIcon, PresetExportIcon, PresetImportExportMorph, MicIcon, MicOffIcon, MicOffMorph, InputIcon, OutputIcon, InputOutputMorph, SpeakerIcon, MuteIcon, SpeakerMuteMorph, CompressorIcon, ExpanderIcon, CompressorExpanderMorph, ChevronDownIcon, ChevronUpIcon, ChevronDownChevronUpMorph, RecordIcon, StopIcon, RecordStopMorph, LinkIcon, UnlinkIcon, LinkUnlinkMorph, BackIcon, HomeBackMorph, HomeIcon, PauseIcon, PlayIcon, PlayPauseMorph, StyleDoIcon } from "./generated";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("StyleDoIcon", () => {
  it("draws the teaching mic in one tone and ignores a raw tone color", () => {
    const { container } = render(<StyleDoIcon tone1="primary" tone2="#fff" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("data-animate")).toBe("draw");
    expect(container.querySelectorAll(".tone-1").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".tone-2").length).toBe(0);
    expect(svg?.style.getPropertyValue("--aq-icon-tone-1-prop")).toBe("var(--md-sys-color-primary)");
    expect(svg?.style.getPropertyValue("--aq-icon-tone-2-prop")).toBe("");
  });

  it("ships the high-contrast collapse and reduced motion", () => {
    const css = readFileSync(join(root, "icons.css"), "utf8");
    expect(css).toContain('[data-contrast="high"] .aq-icon');
    expect(css).toContain("--aq-icon-tone-2: var(--aq-icon-tone-1)");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain('.tone-1[stroke="none"]');
    expect(css).toContain("transform-origin: center");
  });
});

describe("paired artwork", () => {
  it("keeps path nodes and matches both endpoints", () => {
    for (const [Start, End, Morph] of [
      [MenuIcon, CloseIcon, MenuCloseMorph],
      [ExpandIcon, CollapseIcon, ExpandCollapseMorph],
      [FullscreenIcon, FullscreenExitIcon, FullscreenExitMorph],
      [VisibilityIcon, VisibilityOffIcon, VisibilityOffMorph],
      [ChevronLeftIcon, ChevronRightIcon, ChevronLeftChevronRightMorph],
      [SpeakerIcon, MuteIcon, SpeakerMuteMorph],
      [CompressorIcon, ExpanderIcon, CompressorExpanderMorph],
      [MicIcon, MicOffIcon, MicOffMorph],
      [InputIcon, OutputIcon, InputOutputMorph],
      [SceneStoreIcon, SceneRecallIcon, SceneStoreRecallMorph],
      [PresetImportIcon, PresetExportIcon, PresetImportExportMorph],
      [HomeIcon, BackIcon, HomeBackMorph],
      [PlayIcon, PauseIcon, PlayPauseMorph],
      [ChevronDownIcon, ChevronUpIcon, ChevronDownChevronUpMorph],
      [RecordIcon, StopIcon, RecordStopMorph],
      [LinkIcon, UnlinkIcon, LinkUnlinkMorph],
    ] as const) {
      const pair = render(<Morph active={false} hover="parent" />);
      const svg = pair.container.querySelector("svg");
      const first = svg?.firstChild;
      expect(svg?.getAttribute("data-hover")).toBe("parent");
      const geometry = (root: Element | null | undefined) =>
        Array.from(root?.querySelectorAll("path") ?? [], (path) => path.getAttribute("d"));
      expect(geometry(svg)).toEqual(geometry(render(<Start />).container));
      pair.rerender(<Morph active />);
      expect(svg?.firstChild).toBe(first);
      expect(geometry(svg)).toEqual(geometry(render(<End />).container));
    }
  });
});
