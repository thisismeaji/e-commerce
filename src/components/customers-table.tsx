"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import {
  DashboardRecordSheet,
  type RecordField,
} from "@/components/dashboard-record-sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableToolbar } from "@/components/table-toolbar";
import {
  formatCurrency,
  type Customer,
} from "@/lib/dashboard-dummy-data";
import { TableRowActions } from "@/components/table-row-actions";
import { toast } from "sonner";

const customerTableHeaders = [
  "Customer ID",
  "Customer Name",
  "Email",
  "Phone",
  "Address",
  "Total Orders",
  "Total Spent",
  "Status",
  "Joined Date",
  "Action",
];

const customerFields: RecordField<Customer>[] = [
  { key: "id", label: "Customer ID" },
  { key: "name", label: "Customer Name" },
  { key: "email", label: "Email", type: "email" },
  { key: "phone", label: "Phone", type: "tel" },
  { key: "address", label: "Address" },
  { key: "totalOrders", label: "Total Orders", type: "number" },
  { key: "totalSpent", label: "Total Spent", type: "number" },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Active", "Inactive"],
  },
  { key: "joinedDate", label: "Joined Date", type: "date" },
];

export function CustomersTable({ customers }: { customers: Customer[] }) {
  const [records, setRecords] = React.useState(customers);
  const [selectedRecord, setSelectedRecord] = React.useState<Customer | null>(
    null
  );
  const [sheetMode, setSheetMode] = React.useState<"view" | "edit">("view");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  function openRecord(record: Customer, mode: "view" | "edit") {
    setSelectedRecord(record);
    setSheetMode(mode);
    setIsSheetOpen(true);
  }

  function updateRecord(nextRecord: Customer) {
    setRecords((current) =>
      current.map((record) =>
        record.id === nextRecord.id ? nextRecord : record
      )
    );
    toast.success("Customer updated.");
  }

  function deleteRecord(record: Customer) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("Customer deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={customerTableHeaders}
        addLabel="Add Customer"
        formType="customer"
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {customerTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              records.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>{customer.id}</TableCell>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>{customer.address}</TableCell>
                  <TableCell>{customer.totalOrders}</TableCell>
                  <TableCell>{formatCurrency(customer.totalSpent)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{customer.status}</Badge>
                  </TableCell>
                  <TableCell>{customer.joinedDate}</TableCell>
                  <TableCell>
                    <TableRowActions
                      actions={[
                        {
                          label: "Edit",
                          onSelect: () => openRecord(customer, "edit"),
                        },
                        {
                          label: "View",
                          onSelect: () => openRecord(customer, "view"),
                        },
                        {
                          label: "Delete",
                          destructive: true,
                          onSelect: () => deleteRecord(customer),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={customerTableHeaders.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No customers.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Edit Customer" : "View Customer"}
        description={
          sheetMode === "edit"
            ? "Update customer information."
            : "Customer information detail."
        }
        fields={customerFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
