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
  "ID Pesanan",
  "Pelanggan",
  "Produk",
  "Tanggal",
  "Status Pembayaran",
  "Status Pesanan",
  "Total Harga",
  "Aksi",
];

const orderFields: RecordField<EnrichedOrder>[] = [
  { key: "id", label: "ID Pesanan" },
  { key: "customerName", label: "Pelanggan" },
  { key: "productName", label: "Produk" },
  { key: "date", label: "Tanggal", type: "date" },
  {
    key: "paymentStatus",
    label: "Status Pembayaran",
    type: "select",
    options: ["Paid", "Pending", "Failed", "Refunded"],
  },
  {
    key: "orderStatus",
    label: "Status Pesanan",
    type: "select",
    options: ["Processing", "Delivered", "Completed", "Cancelled"],
  },
  { key: "totalAmount", label: "Total Harga", type: "number" },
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
    toast.success("Pesanan diperbarui.");
  }

  function deleteRecord(record: EnrichedOrder) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("Pesanan dihapus.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={orderTableHeaders}
        addLabel="Tambah Pesanan"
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
                          label: "Ubah",
                          onSelect: () => openRecord(order, "edit"),
                        },
                        {
                          label: "Lihat",
                          onSelect: () => openRecord(order, "view"),
                        },
                        {
                          label: "Hapus",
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
                  Tidak ada pesanan.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Ubah Pesanan" : "Lihat Pesanan"}
        description={
          sheetMode === "edit"
            ? "Perbarui informasi pesanan."
            : "Detail informasi pesanan."
        }
        fields={orderFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
