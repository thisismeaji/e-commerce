"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

const ROWS_PER_PAGE = 10;

export function ProductsTable({
  products,
  categoryOptions,
}: {
  products: Product[];
  categoryOptions: string[];
}) {
  const router = useRouter();
  const [records, setRecords] = React.useState(products);
  const [pageIndex, setPageIndex] = React.useState(0);
  const [selectedRecord, setSelectedRecord] = React.useState<Product | null>(
    null
  );
  const [sheetMode, setSheetMode] = React.useState<"view" | "edit">("view");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const pageCount = Math.max(1, Math.ceil(records.length / ROWS_PER_PAGE));
  const currentPageIndex = Math.min(pageIndex, pageCount - 1);
  const paginatedRecords = records.slice(
    currentPageIndex * ROWS_PER_PAGE,
    (currentPageIndex + 1) * ROWS_PER_PAGE
  );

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

  async function deleteRecord(record: Product) {
    const response = await fetch(
      `/api/dashboard-records?type=product&id=${encodeURIComponent(record.id)}`,
      {
        method: "DELETE",
      }
    );
    const result = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;

    if (!response.ok) {
      toast.error(result?.message ?? "Failed to delete product.");
      return;
    }

    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    setPageIndex((current) =>
      Math.min(current, Math.max(0, Math.ceil((records.length - 1) / ROWS_PER_PAGE) - 1))
    );
    router.refresh();
    toast.success(result?.message ?? "Product deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={productTableHeaders}
        addLabel="Add Product"
        formType="product"
        categoryOptions={categoryOptions}
      />
      <div className="overflow-x-auto rounded-lg border">
        <Table className="min-w-[960px]">
          <TableHeader className="bg-muted">
            <TableRow>
              {productTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              paginatedRecords.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={getDisplayImageUrl(product.imageUrl)}
                        alt=""
                        width={40}
                        height={40}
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
                          href: `/produk/${product.slug ?? getProductSlug(product.name)}`,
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
      <div className="flex flex-col items-center gap-3 px-2 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-muted-foreground">
          Showing {records.length ? currentPageIndex * ROWS_PER_PAGE + 1 : 0}-
          {Math.min((currentPageIndex + 1) * ROWS_PER_PAGE, records.length)} of{" "}
          {records.length} products
        </p>
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setPageIndex(0)}
            disabled={currentPageIndex === 0}
          >
            <span className="sr-only">Go to first page</span>
            <ChevronsLeftIcon className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setPageIndex((current) => Math.max(current - 1, 0))}
            disabled={currentPageIndex === 0}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeftIcon className="size-4" />
          </Button>
          <div className="px-2 text-sm font-medium">
            Page {currentPageIndex + 1} of {pageCount}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() =>
              setPageIndex((current) => Math.min(current + 1, pageCount - 1))
            }
            disabled={currentPageIndex >= pageCount - 1}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRightIcon className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setPageIndex(pageCount - 1)}
            disabled={currentPageIndex >= pageCount - 1}
          >
            <span className="sr-only">Go to last page</span>
            <ChevronsRightIcon className="size-4" />
          </Button>
        </div>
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

function getDisplayImageUrl(imageUrl: string) {
  return imageUrl.startsWith("data:")
    ? imageUrl
    : imageUrl.replace("w=96", "w=480");
}
