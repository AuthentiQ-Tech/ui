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

it("keeps a locked sort visible and excludes static columns", async () => {
  const sort = vi.fn();
  render(<DataTable label="Levels" rows={rows} sort={{column:"name",direction:"descending"}} onSort={sort} sortDisabled
    columns={[{id:"name",header:"Name",cell:r=>r.name},{id:"id",header:"Number",sortable:false,cell:r=>r.id}]}/>);
  expect(screen.getByRole("columnheader",{name:"Name"}).getAttribute("aria-sort")).toBe("descending");
  expect(screen.queryByRole("button",{name:"Number"})).toBeNull();
  await userEvent.click(screen.getByRole("button",{name:"Name"}));
  expect(sort).not.toHaveBeenCalled();
});

it("lets a cell handle Space and selects the row with Enter", async () => {
  const select = vi.fn();
  const user = userEvent.setup();
  render(<DataTable label="Levels" rows={rows} selectedId="1" onRowSelect={select}
    columns={[{id:"name",header:"Name",cell:r=><input aria-label="Channel" defaultValue={r.name}/>}]}/>);
  const row = screen.getByRole("row",{selected:true});
  row.focus();
  await user.keyboard("{Enter}");
  await user.tab();
  await user.keyboard(" ");
  expect(select.mock.calls).toEqual([["1"]]);
});

it("spans an empty result across the table", () => {
  render(<DataTable<(typeof rows)[number]> label="Levels" rows={[]} emptyMessage="No channels"
    columns={[{id:"id",header:"ID",cell:r=>r.id},{id:"n",header:"Name",cell:()=>null}]}/>);
  expect(screen.getByRole("cell",{name:"No channels"}).getAttribute("colspan")).toBe("2");
});
