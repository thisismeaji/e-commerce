"use client";

import * as React from "react";
import { toast } from "sonner";

import {
  DashboardRecordSheet,
  type RecordField,
} from "@/components/dashboard-record-sheet";
import { TableToolbar } from "@/components/table-toolbar";
import { TableRowActions } from "@/components/table-row-actions";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type Category } from "@/lib/dashboard-dummy-data";

const categoryTableHeaders = [
  "Category ID",
  "Category Name",
  "Slug",
  "Products",
  "Status",
  "Created Date",
  "Actions",
];

const categoryFields: RecordField<Category>[] = [
  { key: "id", label: "Category ID" },
  { key: "name", label: "Category Name" },
  { key: "slug", label: "Slug" },
  { key: "productCount", label: "Products", type: "number" },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Active", "Inactive"],
  },
  { key: "createdDate", label: "Created Date", type: "date" },
  { key: "metaTitle", label: "Title Tag" },
  { key: "metaDescription", label: "Meta Description" },
];

export function CategoriesTable({ categories }: { categories: Category[] }) {
  const [records, setRecords] = React.useState(categories);
  const [selectedRecord, setSelectedRecord] = React.useState<Category | null>(
    null
  );
  const [sheetMode, setSheetMode] = React.useState<"view" | "edit">("view");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  function openRecord(record: Category, mode: "view" | "edit") {
    setSelectedRecord(record);
    setSheetMode(mode);
    setIsSheetOpen(true);
  }

  function updateRecord(nextRecord: Category) {
    setRecords((current) =>
      current.map((record) =>
        record.id === nextRecord.id ? nextRecord : record
      )
    );
    toast.success("Category updated.");
  }

  function deleteRecord(record: Category) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("Category deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={categoryTableHeaders}
        addLabel="Add Category"
        formType="category"
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {categoryTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              records.map((category) => (
                <TableRow key={category.id}>
                  <TableCell>{category.id}</TableCell>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell>{category.slug}</TableCell>
                  <TableCell>{category.productCount}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{category.status}</Badge>
                  </TableCell>
                  <TableCell>{category.createdDate}</TableCell>
                  <TableCell>
                    <TableRowActions
                      actions={[
                        {
                          label: "Edit",
                          onSelect: () => openRecord(category, "edit"),
                        },
                        {
                          label: "View",
                          onSelect: () => openRecord(category, "view"),
                        },
                        {
                          label: "Delete",
                          destructive: true,
                          onSelect: () => deleteRecord(category),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={categoryTableHeaders.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No categories found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Edit Category" : "View Category"}
        description={
          sheetMode === "edit"
            ? "Update category information."
            : "Category information details."
        }
        fields={categoryFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
