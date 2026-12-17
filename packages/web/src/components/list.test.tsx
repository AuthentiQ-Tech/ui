import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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
