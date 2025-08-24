import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";

// Define the shape of your data
interface User {
  id: number;
  name: string;
  age: number;
}

// Define the column structure
interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

// Props passed to the DataTable component
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  selectable?: boolean;
  onRowSelect?: (selectedRow: T) => void;
  loading?: boolean;
}

// Sample data
const sampleData: User[] = [
  { id: 1, name: "Rishikesh", age: 24 },
  { id: 2, name: "Amit", age: 28 },
  { id: 3, name: "Sneha", age: 22 },
];

// Column definitions
const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

// Storybook metadata
const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<DataTableProps<User>>;


// Default table
export const Default: Story = {
  args: {
    data: sampleData,
    columns,
  },
};

// Table with selectable rows
export const Selectable: Story = {
  args: {
    data: sampleData,
    columns,
    selectable: true,
    onRowSelect: (row) => console.log("Selected:", row),
  },
};

// Table in loading state
export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading : true,
  },
};
