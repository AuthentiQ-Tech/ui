import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * A plain table. Sorting is a button in the header. Rows are not virtualized.
 */

export interface DataTableColumn<Row> {
  /** Stable column id. */
  id: string;
  /** Header label. */
  header: string;
  /** Cell content. */
  cell: (row: Row) => ReactNode;
}

export interface DataTableProps<Row extends { id: string }> {
  /** Accessible name of the table. */
  label: string;
  /** Columns, in order. */
  columns: readonly DataTableColumn<Row>[];
  /** Rows. Each row needs an id. */
  rows: readonly Row[];
  /** Column currently sorted. */
  sort?: { column: string; direction: "ascending" | "descending" };
  /** Called with the column id when a header is activated. */
  onSort?: (column: string) => void;
  className?: string;
}

export function DataTable<Row extends { id: string }>({ label, columns, rows, sort, onSort, className }: DataTableProps<Row>) {
  return (
    <div className={cn("w-full overflow-auto rounded-medium bg-surface-container", className)}>
      <table className="w-full border-collapse text-start" aria-label={label}>
        <thead>
          <tr>
            {columns.map((column) => {
              const sorted = sort?.column === column.id ? sort.direction : undefined;
              return (
                <th key={column.id} scope="col" aria-sort={sorted ?? "none"} className="px-4 py-3 text-start text-label-large text-on-surface-variant">
                  {onSort ? (
                    <button type="button" className="focus-ring rounded-extra-small" onClick={() => onSort(column.id)}>
                      {column.header}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-outline-variant">
              {columns.map((column) => (
                <td key={column.id} className="px-4 py-3 text-start text-body-medium text-on-surface">
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
