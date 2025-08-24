import React, { useState } from "react";

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  selectable?: boolean;
  onRowSelect?: (selectedRow: T) => void;
}

export function DataTable<T extends { id: number }>({
  data,
  columns,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey as keyof T];
    const bVal = b[sortKey as keyof T];
    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortAsc ? aVal - bVal : bVal - aVal;
    }
    return sortAsc
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <table>
      <thead>
        <tr>
          {selectable && <th>Select</th>}
          {columns.map((col) => (
            <th
              key={col.key}
              onClick={() => col.sortable && handleSort(col.dataIndex as keyof T)}
              style={{ cursor: col.sortable ? "pointer" : "default" }}
            >
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row) => (
          <tr key={row.id}>
            {selectable && (
              <td>
                <input
                  type="checkbox"
                  role="checkbox"
                  onChange={() => onRowSelect?.(row)}
                />
              </td>
            )}
            {columns.map((col) => (
<td key={col.key}>
  {col.dataIndex in row ? (row[col.dataIndex as keyof T] as React.ReactNode) : null}
</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
