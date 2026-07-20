"use client";

import * as React from "react";
import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, Columns3Icon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

type FormType = "product" | "order" | "user" | "customer" | "blog";

export function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    Active: "Active",
    Draft: "Draft",
    "Out of Stock": "Out of Stock",
    Inactive: "Inactive",
    Suspended: "Suspended",
    Admin: "Admin",
    Staff: "Staff",
    Customer: "Customer",
    User: "User",
    Paid: "Paid",
    Pending: "Pending",
    Failed: "Failed",
    Refunded: "Refunded",
    Processing: "Processing",
    Delivered: "Delivered",
    Completed: "Completed",
    Cancelled: "Cancelled",
    Published: "Published",
    Archived: "Archived",
  };
  return labels[status] ?? status;
}

type AddFormField = {
  name: string;
  label: string;
  placeholder?: string;
  description?: string;
  type?: React.HTMLInputTypeAttribute | "textarea" | "select";
  options?: string[];
};

type SelectValues = Record<string, string>;

const formConfigs: Record<
  FormType,
  {
    title: string;
    description: string;
    fields: AddFormField[];
  }
> = {
  product: {
    title: "Add Product",
    description: "Create a new product entry.",
    fields: [
      {
        name: "image",
        label: "Product Image",
        description: "Upload a product thumbnail",
        type: "file",
      },
      {
        name: "name",
        label: "Product Name",
        placeholder: "Product name",
      },
      {
        name: "category",
        label: "Category",
        placeholder: "Product category",
      },
      {
        name: "price",
        label: "Price",
        placeholder: "Product price",
        type: "number",
      },
      {
        name: "stock",
        label: "Stock",
        placeholder: "Available stock quantity",
        type: "number",
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Draft", "Out of Stock"],
      },
      {
        name: "description",
        label: "Description",
        placeholder: "Short product description",
        type: "textarea",
      },
    ],
  },
  order: {
    title: "Add Order",
    description: "Create a new order entry.",
    fields: [
      { name: "customer", label: "Customer", placeholder: "Customer name" },
      { name: "product", label: "Product", placeholder: "Product name" },
      { name: "date", label: "Date", type: "date" },
      {
        name: "paymentStatus",
        label: "Payment Status",
        type: "select",
        options: ["Paid", "Pending", "Failed", "Refunded"],
      },
      {
        name: "orderStatus",
        label: "Order Status",
        type: "select",
        options: ["Processing", "Delivered", "Completed", "Cancelled"],
      },
      {
        name: "totalAmount",
        label: "Total Amount",
        placeholder: "Total amount",
        type: "number",
      },
    ],
  },
  user: {
    title: "Add User",
    description: "Create a new user entry.",
    fields: [
      { name: "name", label: "User Name", placeholder: "User name" },
      { name: "email", label: "Email", placeholder: "user@example.com", type: "email" },
      {
        name: "role",
        label: "Role",
        type: "select",
        options: ["Admin", "Staff", "Customer"],
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Inactive", "Suspended"],
      },
      { name: "joinedDate", label: "Joined Date", type: "date" },
      { name: "lastActivity", label: "Last Activity", type: "date" },
    ],
  },
  customer: {
    title: "Add Customer",
    description: "Create a new customer entry.",
    fields: [
      { name: "name", label: "Customer Name", placeholder: "Customer name" },
      {
        name: "email",
        label: "Email",
        placeholder: "customer@example.com",
        type: "email",
      },
      { name: "phone", label: "Phone", placeholder: "Phone number", type: "tel" },
      { name: "address", label: "Address", placeholder: "Customer address" },
      {
        name: "totalOrders",
        label: "Total Orders",
        placeholder: "Total orders",
        type: "number",
      },
      {
        name: "totalSpent",
        label: "Total Spent",
        placeholder: "Total spent",
        type: "number",
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Inactive"],
      },
      { name: "joinedDate", label: "Joined Date", type: "date" },
    ],
  },
  blog: {
    title: "Add Article",
    description: "Create a new blog article.",
    fields: [
      { name: "thumbnail", label: "Thumbnail", placeholder: "URL Thumbnail" },
      {
        name: "title",
        label: "Article Title",
        placeholder: "Article title",
      },
      { name: "category", label: "Category", placeholder: "Category" },
      { name: "author", label: "Author", placeholder: "Author" },
      { name: "views", label: "Views", placeholder: "Views", type: "number" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Published", "Draft", "Archived"],
      },
      { name: "createdAt", label: "Created Date", type: "date" },
      { name: "updatedAt", label: "Updated Date", type: "date" },
    ],
  },
};

export function TableToolbar({
  columns,
  addLabel,
  formType,
  addHref,
  tabs = ["Tabs 1", "Tabs 2", "Tabs 3", "Tabs 4"],
}: {
  columns: string[];
  addLabel: string;
  formType: FormType;
  addHref?: string;
  tabs?: string[];
}) {
  const formConfig = formConfigs[formType];
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);
  const [selectValues, setSelectValues] = React.useState<SelectValues>({});

  React.useEffect(() => {
    if (!isOpen) {
      setSelectValues({});
    }
  }, [isOpen]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const data: Record<string, unknown> = Object.fromEntries(
      formData.entries()
    );

    for (const [name, value] of Object.entries(selectValues)) {
      data[name] = value;
    }

    const image = data.image;
    if (image instanceof File && image.size > 0) {
      data.image = {
        name: image.name,
        size: image.size,
        type: image.type,
      };
    } else {
      delete data.image;
    }

    const response = await fetch("/api/dashboard-records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: formType,
        data,
      }),
    });
    const result = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;

    setIsPending(false);

    if (!response.ok) {
      toast.error(result?.message ?? "Failed to save data.");
      return;
    }

    event.currentTarget.reset();
    setIsOpen(false);
    toast.success(result?.message ?? "Data saved successfully.");
  }

  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <Input
          type="search"
          placeholder="Search..."
          className="w-full md:w-64"
        />
        <Tabs defaultValue="tab-1" className="w-full md:w-auto">
          <TabsList className="w-full md:w-fit">
            {tabs.map((tab, index) => (
              <TabsTrigger key={tab} value={`tab-${index + 1}`}>
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="sm"
                className="w-full md:w-auto"
              />
            }
          >
            <Columns3Icon data-icon="inline-start" />
            Columns
            <ChevronDownIcon data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            {columns.map((column) => (
              <DropdownMenuCheckboxItem key={column} checked disabled>
                {column}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {addHref ? (
          <Button
            size="sm"
            className="w-full md:w-auto"
            nativeButton={false}
            render={<ProgressLink href={addHref} />}
          >
            <PlusIcon />
            {addLabel}
          </Button>
        ) : (
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button size="sm" className="w-full md:w-auto" />
              }
            >
              <PlusIcon />
              {addLabel}
            </SheetTrigger>
            <SheetContent className="overflow-y-auto sm:max-w-md">
              <SheetHeader>
                <SheetTitle>{formConfig.title}</SheetTitle>
                <SheetDescription>{formConfig.description}</SheetDescription>
              </SheetHeader>
              <form
                className="flex flex-1 flex-col"
                onSubmit={handleSubmit}
              >
                <FieldGroup className="gap-4 px-4">
                  {formConfig.fields.map((field) => (
                    <AddFormField
                      key={field.name}
                      field={field}
                      value={selectValues[field.name]}
                      onValueChange={(value) =>
                        setSelectValues((current) => ({
                          ...current,
                          [field.name]: value ?? "",
                        }))
                      }
                    />
                  ))}
                </FieldGroup>
                <SheetFooter>
                  <Button type="submit" disabled={isPending}>
                    {isPending ? "Saving..." : "Save"}
                  </Button>
                  <SheetClose render={<Button type="button" variant="outline" />}>
                    Cancel
                  </SheetClose>
                </SheetFooter>
              </form>
            </SheetContent>
          </Sheet>
        )}
      </div>
    </div>
  );
}

function AddFormField({
  field,
  value,
  onValueChange,
}: {
  field: AddFormField;
  value?: string;
  onValueChange: (value: string | null) => void;
}) {
  const fieldId = `add-${field.name}`;

  return (
    <Field>
      <FieldLabel htmlFor={fieldId}>{field.label}</FieldLabel>
      {field.type === "select" ? (
        <Select
          value={value ?? ""}
          onValueChange={onValueChange}
          items={(field.options ?? []).map((option) => ({
            label: getStatusLabel(option),
            value: option,
          }))}
        >
          <SelectTrigger id={fieldId} className="w-full">
            <SelectValue placeholder={field.placeholder ?? field.label} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {field.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {getStatusLabel(option)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : field.type === "textarea" ? (
        <textarea
          id={fieldId}
          name={field.name}
          placeholder={field.placeholder}
          className={cn(
            "min-h-24 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"
          )}
        />
      ) : (
        <Input
          id={fieldId}
          name={field.name}
          type={field.type ?? "text"}
          placeholder={field.placeholder}
          required={field.type !== "file"}
        />
      )}
      {field.description ? (
        <FieldDescription>{field.description}</FieldDescription>
      ) : null}
    </Field>
  );
}
