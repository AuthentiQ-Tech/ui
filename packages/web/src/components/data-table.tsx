import { ScrollView } from "./scroll-view";
import { SortDownIcon, SortUpIcon } from "@authentiq-tech/icons";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

export interface DataTableColumn<Row> {
  /** Stable column id. */
  id: string;
  /** Header label. */
  header: string;
  /** Cell content. */
  cell: (row: Row) => ReactNode;
  /** Align numeric values and their heading to the logical end. */
  align?: "start" | "end";
  /** Set false to keep this heading static when onSort is present. */
  sortable?: boolean;
}

export interface DataTableProps<Row extends { id: string }> extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Accessible name of the table. */
  label: string;
  /** Columns, in order. */
  columns: readonly DataTableColumn<Row>[];
  /** Rows in display order. Each row needs a stable id. */
  rows: readonly Row[];
  /** Column currently sorted. */
  sort?: { column: string; direction: "ascending" | "descending" };
  /** Requests a new order. The caller passes the reordered rows. */
  onSort?: (column: string) => void;
  /** Temporarily lock sort buttons without disabling cell controls. */
  sortDisabled?: boolean;
  /** Stable ID of the current row. */
  selectedId?: string;
  /** Select a row on click, Enter or Space. Cell controls keep their own keystrokes. */
  onRowSelect?: (id: string) => void;
  /** Message spanning all columns when there are no rows. */
  emptyMessage?: string;
}

export function DataTable<Row extends { id: string }>({
  label, columns, rows, sort, onSort, sortDisabled = false, selectedId, onRowSelect,
  emptyMessage, className, ...rest
}: DataTableProps<Row>) {
  return (
    <ScrollView {...rest} aria-label={rest["aria-label"] ?? label} dir={rest.dir === "rtl" || rest.dir === "ltr" ? rest.dir : undefined}
      axis="both" contentClassName="w-full" className={cn("aq-table w-full rounded-large bg-surface-container-low", className)}>
      <table className="w-full border-separate border-spacing-0 text-start text-body-medium text-on-surface" aria-label={label}>
        <thead>
          <tr>
            {columns.map(column => {
              const direction = sort?.column === column.id ? sort.direction : undefined;
              const sortable = onSort && column.sortable !== false;
              const content = <>
                {column.header}
                {(sortable || direction) && <span className="aq-order grid shrink-0" aria-hidden="true">
                  <SortUpIcon animate={false} className="size-4"/>
                  <SortDownIcon animate={false} className="size-4"/>
                </span>}
              </>;
              return (
                <th key={column.id} scope="col" aria-sort={direction ?? (sortable ? "none" : undefined)}
                  data-end={column.align === "end" || undefined} className="text-start text-label-large text-on-surface-variant">
                  {sortable ? (
                    <button type="button" disabled={sortDisabled} data-disabled={sortDisabled || undefined}
                      className="aq-sort state-layer focus-ring cursor-pointer disabled:cursor-default"
                      onClick={() => onSort(column.id)}>
                      {content}<Ripple disabled={sortDisabled}/>
                    </button>
                  ) : <span className="aq-sort">{content}</span>}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && emptyMessage && (
            <tr><td colSpan={columns.length} className="py-6 text-center text-on-surface-variant">{emptyMessage}</td></tr>
          )}
          {rows.map(row => (
            <tr key={row.id} data-selected={row.id === selectedId || undefined}
              aria-selected={onRowSelect || selectedId !== undefined ? row.id === selectedId : undefined}
              className={onRowSelect ? "aq-selectable focus-ring cursor-pointer" : undefined}
              tabIndex={onRowSelect ? 0 : undefined}
              onClick={onRowSelect && (() => onRowSelect(row.id))}
              onKeyDown={onRowSelect && (event => {
                if (event.target !== event.currentTarget || !["Enter", " "].includes(event.key)) return;
                event.preventDefault();
                if (!event.repeat) onRowSelect(row.id);
              })}>
              {columns.map(column => (
                <td key={column.id} data-end={column.align === "end" || undefined}
                  className={column.align === "end" ? "text-end tabular-nums" : "text-start"}>
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollView>
  );
}
