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
import { TableRowActions } from "@/components/table-row-actions";
import { toast } from "sonner";

export type UserTableUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  joinedDate: string;
  lastActivity: string;
};

const userTableHeaders = [
  "User ID",
  "User Name",
  "Email",
  "Role",
  "Status",
  "Joined Date",
  "Last Activity",
  "Action",
];

const userFields: RecordField<UserTableUser>[] = [
  { key: "id", label: "User ID" },
  { key: "name", label: "User Name" },
  { key: "email", label: "Email", type: "email" },
  {
    key: "role",
    label: "Role",
    type: "select",
    options: ["Admin", "Staff", "Customer", "User"],
  },
  {
    key: "status",
    label: "Status",
    type: "select",
    options: ["Active", "Inactive", "Suspended"],
  },
  { key: "joinedDate", label: "Joined Date" },
  { key: "lastActivity", label: "Last Activity" },
];

export function UsersTable({ users }: { users: UserTableUser[] }) {
  const [records, setRecords] = React.useState(users);
  const [selectedRecord, setSelectedRecord] =
    React.useState<UserTableUser | null>(null);
  const [sheetMode, setSheetMode] = React.useState<"view" | "edit">("view");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  function openRecord(record: UserTableUser, mode: "view" | "edit") {
    setSelectedRecord(record);
    setSheetMode(mode);
    setIsSheetOpen(true);
  }

  function updateRecord(nextRecord: UserTableUser) {
    setRecords((current) =>
      current.map((record) =>
        record.id === nextRecord.id ? nextRecord : record
      )
    );
    toast.success("User updated.");
  }

  function deleteRecord(record: UserTableUser) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.id !== record.id)
    );
    toast.success("User deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={userTableHeaders}
        addLabel="Add User"
        formType="user"
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {userTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              records.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.id}</TableCell>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.status}</Badge>
                  </TableCell>
                  <TableCell>{user.joinedDate}</TableCell>
                  <TableCell>{user.lastActivity}</TableCell>
                  <TableCell>
                    <TableRowActions
                      actions={[
                        {
                          label: "Edit",
                          onSelect: () => openRecord(user, "edit"),
                        },
                        {
                          label: "View",
                          onSelect: () => openRecord(user, "view"),
                        },
                        {
                          label: "Delete",
                          destructive: true,
                          onSelect: () => deleteRecord(user),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={userTableHeaders.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No users.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DashboardRecordSheet
        open={isSheetOpen}
        mode={sheetMode}
        title={sheetMode === "edit" ? "Edit User" : "View User"}
        description={
          sheetMode === "edit"
            ? "Update user information."
            : "User information detail."
        }
        fields={userFields}
        record={selectedRecord}
        onOpenChange={setIsSheetOpen}
        onSave={updateRecord}
      />
    </div>
  );
}
