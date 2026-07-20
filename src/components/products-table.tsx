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
  "Product ID",
  "Product Name",
  "Category",
  "Price",
  "Stock",
  "Status",
  "Created Date",
  "Actions",
];

const productActions = [
  { label: "Edit" },
  { label: "View" },
  { label: "Delete", destructive: true },
];

const productFields: RecordField<Product>[] = [
  { key: "id", label: "Product ID" },
  { key: "imageUrl", label: "Product Image URL" },
  { key: "name", label: "Product Name" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price", type: "number" },
  { key: "stock", label: "Stock", type: "number" },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Active", "Draft", "Out of Stock"],
  },
  { key: "createdDate", label: "Created Date", type: "date" },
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
    toast.success("Product updated.");
  }

  function deleteRecord(record: Product) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("Product deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={productTableHeaders}
        addLabel="Add Product"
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
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Edit Product" : "View Product"}
        description={
          sheetMode === "edit"
            ? "Update product information."
            : "Product information details."
        }
        fields={productFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
