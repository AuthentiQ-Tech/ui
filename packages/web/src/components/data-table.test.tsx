import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DataTable } from "./data-table";

const rows = [{ id: "1", name: "Main" }];

describe("DataTable", () => {
  it("sorts from the header", async () => {
    const onSort = vi.fn();
    render(
      <DataTable
        label="Buses"
        rows={rows}
        onSort={onSort}
        columns={[{ id: "name", header: "Bus", cell: (row) => row.name }]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Bus" }));
    expect(onSort).toHaveBeenCalledWith("name");
    expect(screen.getByRole("cell", { name: "Main" })).toBeTruthy();
  });
});
