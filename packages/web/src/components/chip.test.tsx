import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Chip } from "./chip";

describe("Chip", () => {
  it("presses a filter chip", () => {
    render(<Chip variant="filter" selected>Vocal</Chip>);
    expect(screen.getByRole("button", { name: "Vocal" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("removes an input chip", async () => {
    const onRemove = vi.fn();
    render(
      <Chip variant="input" onRemove={onRemove}>
        Hall
      </Chip>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Hall" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("does not activate while disabled", async () => {
    const onClick = vi.fn();
    render(
      <Chip disabled onClick={onClick}>
        Share
      </Chip>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(onClick).not.toHaveBeenCalled();
  });
});
it("keeps assist and suggestion as ordinary actions", async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();
  render(<><Chip onClick={onClick}>Copy</Chip><Chip variant="suggestion" elevated onClick={onClick}>Try</Chip></>);
  await user.tab();
  await user.keyboard("{Enter}");
  await user.tab();
  await user.keyboard(" ");
  expect(onClick).toHaveBeenCalledTimes(2);
  expect(screen.getByRole("button",{name:"Try"}).hasAttribute("aria-pressed")).toBe(false);
});

it("removes with Delete or Backspace and respects cancellation", async () => {
  const user = userEvent.setup();
  const onRemove = vi.fn();
  const {rerender} = render(<Chip variant="input" onRemove={onRemove}>Hall</Chip>);
  await user.tab();
  await user.keyboard("{Delete}{Backspace}");
  expect(onRemove).toHaveBeenCalledTimes(2);
  rerender(<Chip variant="input" onRemove={onRemove} onKeyDown={e=>e.preventDefault()}>Hall</Chip>);
  await user.keyboard("{Delete}");
  rerender(<Chip variant="input" onRemove={onRemove} disabled>Hall</Chip>);
  await user.click(screen.getByRole("button"));
  expect(onRemove).toHaveBeenCalledTimes(2);
});

it("preserves the filter button on selection and icon changes", () => {
  const {rerender} = render(<Chip variant="filter">Room</Chip>);
  const filter = screen.getByRole("button",{name:"Room"});
  filter.focus();
  expect(filter.getAttribute("aria-pressed")).toBe("false");
  rerender(<Chip variant="filter" leadingIcon="+" selected size="touch">Room</Chip>);
  expect(document.activeElement).toBe(filter);
  expect(filter.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("button",{name:"Room"})).toBe(filter);
});
