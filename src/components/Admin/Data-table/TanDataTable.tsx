import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  type ColumnDef,
  type SortingState,
  type PaginationState,
  type CellContext,
  type Cell,
} from "@tanstack/react-table";
import sortIcon from "../../../assets/Admin/Icons/chevron-sort.svg";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export type CustomColumnDef<T> = ColumnDef<T> & {
  showSort?: boolean;
  accessorKey?: number | string;
  accessorFn?: (row: T) => unknown;
  id?: string;
};

interface TanDataTableProps<T extends object> {
  columns?: CustomColumnDef<T>[];
  data: T[];
  showCheckbox?: boolean;
  onRowSelect?: (rows: T[]) => void;
  showActions?: boolean;
  showSort?: boolean;
  actions?: (row: T) => React.ReactNode;
  className?: string;
  clickableColumns?: number[];
  onCellClick?: (row: T, cell: Cell<T, unknown>, colIndex: number) => void;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
}

const TanDataTable = <T extends object>({
  columns = [],
  data = [],
  showCheckbox = false,
  onRowSelect = () => {},
  showActions = false,
  actions = () => null,
  className = "",
  clickableColumns = [],
  onCellClick = () => {},
  isLoading = false,
  isError = false,
  errorMessage = "Failed to load data",
}: TanDataTableProps<T>) => {
  const columnHelper = createColumnHelper<T>();

  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const baseColumns: ColumnDef<T>[] = [];

  if (showActions) {
    baseColumns.push(
      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div onClick={(e) => e.stopPropagation()}>
            {actions(row.original)}
          </div>
        ),
        size: 60,
      }),
    );
  }

  columns.forEach((col, index) => {
    const columnId = (col.id || col.accessorKey || `col-${index}`).toString();

    baseColumns.push(
      columnHelper.accessor(
        col.accessorFn
          ? col.accessorFn
          : (row) =>
              col.accessorKey ? (row as any)[col.accessorKey] : undefined,
        {
          id: columnId,
          header: () => col.header as React.ReactNode,
          cell: (info: CellContext<T, unknown>) => {
            const value =
              typeof col.cell === "function"
                ? col.cell(info)
                : (col.cell ?? info.getValue());

            if (showCheckbox && index === 0) {
              const isChecked = selectedRows.includes(info.row.original);
              return (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      const updated = e.target.checked
                        ? [...selectedRows, info.row.original]
                        : selectedRows.filter((r) => r !== info.row.original);
                      setSelectedRows(updated);
                      onRowSelect(updated);
                    }}
                  />
                  {value}
                </div>
              );
            }
            return value;
          },
          enableSorting: col.showSort === true || col.enableSorting === true,
        },
      ),
    );
  });

  /* -------------------- Table Instance -------------------- */
  const table = useReactTable({
    data,
    columns: baseColumns,
    state: {
      sorting,
      pagination,
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  /* -------------------- Checkbox Logic -------------------- */
  const allSelected = data.length > 0 && selectedRows.length === data.length;
  const someSelected = selectedRows.length > 0 && !allSelected;

  const toggleSelectAll = (checked: boolean) => {
    const updated = checked ? [...data] : [];
    setSelectedRows(updated);
    onRowSelect(updated);
  };

  /* -------------------- Render -------------------- */
  return (
    <div className={`overflow-x-auto bg-white rounded-[16px]  ${className}`}>
      <table className="w-full text-sm text-left ">
        {/* -------------------- Header -------------------- */}
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className={`px-5 py-3 whitespace-nowrap font-normal border-b border-gray-400 cursor-pointer`}
                >
                  <div className="flex items-center gap-2">
                    {showCheckbox && index === 0 && (
                      <input
                        type="checkbox"
                        checked={allSelected}
                        ref={(el) => {
                          if (el) el.indeterminate = someSelected;
                        }}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => toggleSelectAll(e.target.checked)}
                      />
                    )}

                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}

                    {header.column.getCanSort() && (
                      <img src={sortIcon} alt="sort" className="w-4" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>

        {/* -------------------- Body -------------------- */}
        <tbody>
          {isLoading ? (
            Array.from({ length: 100 }).map((_, i) => (
              <tr key={i}>
                {columns.map((_, j) => (
                  <td key={j} className="px-5 py-3">
                    <Skeleton height={20} />
                  </td>
                ))}
              </tr>
            ))
          ) : isError ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-5 py-10 text-center text-red-500"
              >
                {errorMessage}
              </td>
            </tr>
          ) : table.getRowModel().rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns?.length + 1}
                className="px-5 py-10 text-lg font-medium text-center text-gray-500"
              >
                No data found
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b border-gray-400">
                {row.getVisibleCells().map((cell, colIndex) => (
                  <td
                    key={cell.id}
                    className={`px-5 whitespace-nowrap py-3 ${
                      clickableColumns.includes(colIndex)
                        ? "cursor-pointer"
                        : ""
                    }`}
                    onClick={
                      clickableColumns.includes(colIndex)
                        ? () => onCellClick(row.original, cell, colIndex)
                        : undefined
                    }
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TanDataTable;
