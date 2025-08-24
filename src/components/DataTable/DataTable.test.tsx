import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable } from "./DataTable";
import "@testing-library/jest-dom";

interface User {
  id: number;
  name: string;
  age: number;
}
interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

const data: User[] = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

test("renders table rows", () => {
  render(<DataTable data={data} columns={columns} />);
  expect(screen.getByText("Alice")).toBeInTheDocument();
  expect(screen.getByText("Bob")).toBeInTheDocument();
});

test("sorts by column", () => {
  render(<DataTable data={data} columns={columns} />);
  fireEvent.click(screen.getByText("Age")); // Sort ascending
  const rows = screen.getAllByRole("row");
  expect(rows[1]).toHaveTextContent("Alice"); // Alice (25) comes before Bob (30)
});

test("selects rows when selectable", () => {
  const onRowSelect = jest.fn();
  render(
    <DataTable
      data={data}
      columns={columns}
      selectable
      onRowSelect={onRowSelect}
    />
  );
  fireEvent.click(screen.getAllByRole("checkbox")[0]);
  expect(onRowSelect).toHaveBeenCalledWith(data[0]);
});
