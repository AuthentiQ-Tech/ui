import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ScrollView } from "./scroll-view";

beforeEach(() => vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} }));
afterEach(() => vi.unstubAllGlobals());

it("names the native tab stop and forwards its ref and scroll event", () => {
  const ref = createRef<HTMLDivElement>();
  const scroll = vi.fn();
  render(<ScrollView aria-label="Notes" ref={ref} onScroll={scroll}>Chapter</ScrollView>);
  const area = screen.getByRole("region", { name: "Notes" });
  expect(area).toBe(ref.current);
  expect(area.tabIndex).toBe(0);
  fireEvent.scroll(area);
  expect(scroll).toHaveBeenCalledOnce();
});

it("retains the viewport and child controls through axis and disabled changes", () => {
  const view = (disabled: boolean) => <ScrollView aria-label="Tracks" axis={disabled ? "both" : "horizontal"} disabled={disabled}>
    <button>Listen</button>
  </ScrollView>;
  const { rerender } = render(view(false));
  const area = screen.getByRole("region");
  expect(area.style.overflowY).toBe("hidden");
  area.scrollLeft = 42;
  rerender(view(true));
  expect(screen.getByRole("region")).toBe(area);
  expect(area.scrollLeft).toBe(42);
  expect(area.tabIndex).toBe(-1);
  expect(area.getAttribute("aria-disabled")).toBe("true");
  expect(screen.getByRole("button").hasAttribute("disabled")).toBe(false);
});

it("moves by a tenth of the viewport without stealing keys from descendants", () => {
  render(<ScrollView aria-label="Bank" axis="horizontal"><input/></ScrollView>);
  const area = screen.getByRole("region");
  Object.defineProperty(area, "clientWidth", { value: 320 });
  fireEvent.keyDown(area, { key: "ArrowRight" });
  expect(area.scrollLeft).toBe(32);
  fireEvent.keyDown(screen.getByRole("textbox"), { key: "ArrowLeft" });
  expect(area.scrollLeft).toBe(32);
});
