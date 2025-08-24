import React, { useState } from "react";
import { InputField, DataTable } from "./components";

type User = {
  id: number;
  name: string;
  email: string;
};

const mockData: User[] = [
  { id: 1, name: "Rishikesh", email: "rishi@example.com" },
  { id: 2, name: "Awasthi", email: "awasthi@example.com" },
];

export default function App() {
  const [value, setValue] = useState("");

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Demo Components</h1>

      {/* InputField Demo */}
      <InputField
        label="Your Name"
        placeholder="Enter name"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        helperText="Please type your full name"
        variant="outlined"
      />

      {/* DataTable Demo */}
      <DataTable<User>
        data={mockData}
        columns={[
          { key: "name", title: "Name", dataIndex: "name", sortable: true },
          { key: "email", title: "Email", dataIndex: "email", sortable: true },
        ]}
        selectable
        onRowSelect={(rows) => console.log("Selected:", rows)}
      />
    </div>
  );
}
