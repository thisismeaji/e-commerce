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
  getProductSlug,
  type Product,
} from "@/lib/dashboard-dummy-data";
import { TableRowActions } from "@/components/table-row-actions";
import { toast } from "sonner";
import { getStatusLabel } from "@/components/table-toolbar";

const productTableHeaders = [
  "ID Produk",
  "Nama Produk",
  "Kategori",
  "Harga",
  "Stok",
  "Status",
  "Tanggal Dibuat",
  "Aksi",
];

const productActions = [
  { label: "Ubah" },
  { label: "Lihat" },
  { label: "Hapus", destructive: true },
];

const productFields: RecordField<Product>[] = [
  { key: "id", label: "ID Produk" },
  { key: "imageUrl", label: "URL Gambar Produk" },
  { key: "name", label: "Nama Produk" },
  { key: "category", label: "Kategori" },
  { key: "price", label: "Harga", type: "number" },
  { key: "stock", label: "Stok", type: "number" },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Active", "Draft", "Out of Stock"],
  },
  { key: "createdDate", label: "Tanggal Dibuat", type: "date" },
];

export function ProductsTable({ products }: { products: Product[] }) {
  const [records, setRecords] = React.useState(products);
  const [selectedRecord, setSelectedRecord] = React.useState<Product | null>(
    null
  );
  const [sheetMode, setSheetMode] = React.useState<"view" | "edit">("view");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  function openRecord(record: Product, mode: "view" | "edit") {
    setSelectedRecord(record);
    setSheetMode(mode);
    setIsSheetOpen(true);
  }

  function updateRecord(nextRecord: Product) {
    setRecords((current) =>
      current.map((record) =>
        record.id === nextRecord.id ? nextRecord : record
      )
    );
    toast.success("Produk diperbarui.");
  }

  function deleteRecord(record: Product) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("Produk dihapus.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={productTableHeaders}
        addLabel="Tambah Produk"
        formType="product"
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {productTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              records.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={product.imageUrl}
                        alt=""
                        className="size-10 rounded-md object-cover"
                      />
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{formatCurrency(product.price)}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{getStatusLabel(product.status)}</Badge>
                  </TableCell>
                  <TableCell>{product.createdDate}</TableCell>
                  <TableCell>
                    <TableRowActions
                      actions={[
                        {
                          ...productActions[0],
                          onSelect: () => openRecord(product, "edit"),
                        },
                        {
                          ...productActions[1],
                          href: `/product/${getProductSlug(product.name)}`,
                        },
                        {
                          ...productActions[2],
                          onSelect: () => deleteRecord(product),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={productTableHeaders.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  Tidak ada produk.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Ubah Produk" : "Lihat Produk"}
        description={
          sheetMode === "edit"
            ? "Perbarui informasi produk."
            : "Detail informasi produk."
        }
        fields={productFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
