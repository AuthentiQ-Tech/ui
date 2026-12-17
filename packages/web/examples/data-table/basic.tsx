import { DataTable } from "../../src/components/data-table";

export function BasicDataTable() {
  return (
    <DataTable
      label="Buses"
      rows={[{ id: "main", name: "Main" }]}
      columns={[{ id: "name", header: "Bus", cell: (row) => row.name }]}
    />
  );
}
