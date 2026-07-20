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
  type EnrichedOrder,
  formatCurrency,
} from "@/lib/dashboard-dummy-data";
import { TableRowActions } from "@/components/table-row-actions";
import { toast } from "sonner";
import { getStatusLabel } from "@/components/table-toolbar";

const orderTableHeaders = [
  "Order ID",
  "Customer",
  "Product",
  "Date",
  "Payment Status",
  "Order Status",
  "Total Amount",
  "Actions",
];

const orderFields: RecordField<EnrichedOrder>[] = [
  { key: "id", label: "Order ID" },
  { key: "customerName", label: "Customer" },
  { key: "productName", label: "Product" },
  { key: "date", label: "Date", type: "date" },
  {
    key: "paymentStatus",
    label: "Payment Status",
    type: "select",
    options: ["Paid", "Pending", "Failed", "Refunded"],
  },
  {
    key: "orderStatus",
    label: "Order Status",
    type: "select",
    options: ["Processing", "Delivered", "Completed", "Cancelled"],
  },
  { key: "totalAmount", label: "Total Amount", type: "number" },
];

export function OrdersTable({
  orders,
}: {
  orders: EnrichedOrder[];
}) {
  const [records, setRecords] = React.useState(orders);
  const [selectedRecord, setSelectedRecord] =
    React.useState<EnrichedOrder | null>(null);
  const [sheetMode, setSheetMode] = React.useState<"view" | "edit">("view");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  function openRecord(record: EnrichedOrder, mode: "view" | "edit") {
    setSelectedRecord(record);
    setSheetMode(mode);
    setIsSheetOpen(true);
  }

  function updateRecord(nextRecord: EnrichedOrder) {
    setRecords((current) =>
      current.map((record) =>
        record.id === nextRecord.id ? nextRecord : record
      )
    );
    toast.success("Order updated.");
  }

  function deleteRecord(record: EnrichedOrder) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("Order deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={orderTableHeaders}
        addLabel="Add Order"
        formType="order"
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {orderTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              records.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell className="font-medium">
                    {order.customerName}
                  </TableCell>
                  <TableCell>{order.productName}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{getStatusLabel(order.paymentStatus)}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{getStatusLabel(order.orderStatus)}</Badge>
                  </TableCell>
                  <TableCell>{formatCurrency(order.totalAmount)}</TableCell>
                  <TableCell>
                    <TableRowActions
                      actions={[
                        {
                          label: "Edit",
                          onSelect: () => openRecord(order, "edit"),
                        },
                        {
                          label: "View",
                          onSelect: () => openRecord(order, "view"),
                        },
                        {
                          label: "Delete",
                          destructive: true,
                          onSelect: () => deleteRecord(order),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={orderTableHeaders.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No orders found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Edit Order" : "View Order"}
        description={
          sheetMode === "edit"
            ? "Update order information."
            : "Order information details."
        }
        fields={orderFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
