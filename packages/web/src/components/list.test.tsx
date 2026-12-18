import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { List, ListItem } from "./list";

describe("List", () => {
  it("marks the selected row", () => {
    render(
      <List>
        <ListItem headline="Lead vocal" selected />
        <ListItem headline="Room" supporting="Plate" disabled />
      </List>,
    );
    expect(screen.getByRole("button", { name: "Lead vocal" }).getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("button", { name: /Room/ }).hasAttribute("disabled")).toBe(true);
  });
});

it("skips disabled markers and seeks the original frame with the keyboard", async () => {
  const user = userEvent.setup();
  const seek = vi.fn();
  render(<List aria-label="Markers" data-density="compact">
    <ListItem headline="Live" selected disabled onClick={()=>seek(0)}/>
    <ListItem headline="Note" supporting="Pickup" trailing="0:16.25" onClick={()=>seek(780000)}/>
  </List>);
  expect(screen.getByRole("list",{name:"Markers"})).toBeTruthy();
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button",{name:/Note/}));
  await user.keyboard(" ");
  expect(seek.mock.calls).toEqual([[780000]]);
});
