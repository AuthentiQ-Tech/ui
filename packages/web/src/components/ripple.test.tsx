import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasicRipple } from "../../examples/ripple/basic";
import { Ripple } from "./ripple";

describe("Ripple", () => {
  it("keeps the parent's accessible name and ignores repeated keys", () => {
    render(<BasicRipple />);
    const button = screen.getByRole("button", { name: "Press anywhere" });
    const host = button.querySelector('[data-slot="ripple"]');
    expect(host?.getAttribute("aria-hidden")).toBe("true");
    fireEvent.keyDown(button, { key: " " });
    const wave = host?.firstElementChild;
    expect(wave).toBeTruthy();
    fireEvent.keyDown(button, { key: " ", repeat: true });
    expect(host?.firstElementChild).toBe(wave);
    fireEvent.keyUp(button, { key: " " });
    expect(button.hasAttribute("data-ripple")).toBe(false);
  });

  it("clears feedback on disable and rejects disabled hosts", () => {
    const { rerender } = render(<button><Ripple />Add</button>);
    const button = screen.getByRole("button");
    fireEvent.keyDown(button, { key: "Enter" });
    expect(button.hasAttribute("data-ripple")).toBe(true);
    rerender(<button><Ripple disabled />Add</button>);
    expect(button.querySelector(".aq-ripple-wave")).toBeNull();
    fireEvent.keyDown(button, { key: "Enter" });
    expect(button.hasAttribute("data-ripple")).toBe(false);
    rerender(<button aria-disabled="true"><Ripple />Add</button>);
    fireEvent.keyDown(button, { key: "Enter" });
    expect(button.hasAttribute("data-ripple")).toBe(false);
  });

  it("keeps Space on links native and releases on blur", () => {
    render(<a href="#demo"><Ripple />Demo</a>);
    const link = screen.getByRole("link");
    fireEvent.keyDown(link, { key: " " });
    expect(link.hasAttribute("data-ripple")).toBe(false);
    fireEvent.keyDown(link, { key: "Enter" });
    expect(link.hasAttribute("data-ripple")).toBe(true);
    fireEvent.blur(link);
    expect(link.hasAttribute("data-ripple")).toBe(false);
  });
});
