"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, Columns3Icon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

type FormType = "product" | "category" | "order" | "user" | "customer" | "blog";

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
  multiple?: boolean;
  required?: boolean;
};

type FieldValues = Record<string, string>;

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
        name: "galleryImages",
        label: "Gallery Images",
        description: "Upload additional product images",
        type: "file",
        multiple: true,
      },
      {
        name: "name",
        label: "Product Name",
        placeholder: "Product name",
      },
      {
        name: "slug",
        label: "Slug",
        placeholder: "product-slug",
      },
      {
        name: "category",
        label: "Category",
        placeholder: "Select category",
        type: "select",
        options: [
          "Apparel",
          "Accessories",
          "Home",
          "Footwear",
          "Electronics",
          "Kitchen",
          "Lifestyle",
          "Travel",
        ],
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
        name: "description",
        label: "Description",
        placeholder: "Short product description",
        type: "textarea",
      },
      {
        name: "metaTitle",
        label: "Title Tag",
        placeholder: "Title Tag",
        required: false,
      },
      {
        name: "metaDescription",
        label: "Meta Description",
        placeholder: "Meta Description",
        type: "textarea",
        required: false,
      },
    ],
  },
  category: {
    title: "Add Category",
    description: "Create a new product category.",
    fields: [
      {
        name: "name",
        label: "Category Name",
        placeholder: "Category name",
      },
      {
        name: "slug",
        label: "Slug",
        placeholder: "category-slug",
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Inactive"],
      },
      {
        name: "metaTitle",
        label: "Title Tag",
        placeholder: "Title Tag",
        required: false,
      },
      {
        name: "metaDescription",
        label: "Meta Description",
        placeholder: "Meta Description",
        type: "textarea",
        required: false,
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
  categoryOptions = [],
  tabs = ["Tabs 1", "Tabs 2", "Tabs 3", "Tabs 4"],
}: {
  columns: string[];
  addLabel: string;
  formType: FormType;
  addHref?: string;
  categoryOptions?: string[];
  tabs?: string[];
}) {
  const formConfig = getFormConfig(formType, categoryOptions);
  const router = useRouter();
  const dialogSizeClassName =
    formType === "product"
      ? "h-[560px] max-h-[calc(100dvh-6rem)]"
      : "max-h-[calc(100dvh-4rem)]";
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);
  const [fieldValues, setFieldValues] = React.useState<FieldValues>({});
  const [imagePreviewUrl, setImagePreviewUrl] = React.useState<string | null>(
    null
  );

  React.useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  function handleOpenChange(open: boolean) {
    setIsOpen(open);

    if (!open) {
      resetAddFormState();
    }
  }

  function resetAddFormState() {
    setFieldValues({});
    setImagePreviewUrl((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }

      return null;
    });
  }

  function handleFieldValueChange(name: string, value: string | null) {
    const nextValue = value ?? "";

    setFieldValues((current) => {
      if (
        (formType === "category" || formType === "product") &&
        name === "name"
      ) {
        const currentSlug = current.slug ?? "";
        const previousAutoSlug = getSlug(current.name ?? "");
        const shouldUpdateSlug =
          !currentSlug || currentSlug === previousAutoSlug;

        return {
          ...current,
          name: nextValue,
          slug: shouldUpdateSlug ? getSlug(nextValue) : currentSlug,
        };
      }

      return {
        ...current,
        [name]: nextValue,
      };
    });
  }

  function handleFileValueChange(name: string, files: FileList | null) {
    if (formType !== "product" || name !== "image") return;

    const image = files?.[0];

    setImagePreviewUrl((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }

      return image && image.type.startsWith("image/")
        ? URL.createObjectURL(image)
        : null;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, unknown> = Object.fromEntries(
      formData.entries()
    );

    for (const [name, value] of Object.entries(fieldValues)) {
      data[name] = value;
    }

    const image = data.image;
    if (image instanceof File && image.size > 0) {
      data.imageUrl = await readFileAsDataUrl(image);
      data.image = {
        name: image.name,
        size: image.size,
        type: image.type,
      };
    } else {
      delete data.image;
    }

    const galleryImages = formData.getAll("galleryImages");
    const uploadedGalleryImages = galleryImages
      .filter((image): image is File => image instanceof File && image.size > 0)
      .map((image) => ({
        name: image.name,
        size: image.size,
        type: image.type,
      }));
    const galleryImageUrls = await Promise.all(
      galleryImages
        .filter((image): image is File => image instanceof File && image.size > 0)
        .map(readFileAsDataUrl)
    );

    if (uploadedGalleryImages.length) {
      data.galleryImages = uploadedGalleryImages;
      data.galleryImageUrls = galleryImageUrls;
    } else {
      delete data.galleryImages;
      delete data.galleryImageUrls;
    }

    if (formType === "product") {
      const name = String(data.name ?? "");
      const slug = String(data.slug ?? "").trim() || getSlug(name);

      data.slug = slug;
      data.status = "Active";
    }

    if (formType === "category") {
      const name = String(data.name ?? "");
      const slug = String(data.slug ?? "").trim() || getSlug(name);

      data.slug = slug;
      data.productCount = 0;
      data.status = data.status || "Active";
      data.createdDate = new Date().toISOString().slice(0, 10);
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

    form.reset();
    setIsOpen(false);
    resetAddFormState();
    router.refresh();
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
          <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger
              render={
                <Button size="sm" className="w-full md:w-auto" />
              }
            >
              <PlusIcon />
              {addLabel}
            </DialogTrigger>
            <DialogContent
              className={cn(dialogSizeClassName, "gap-0 sm:max-w-2xl")}
            >
              <DialogHeader>
                <DialogTitle>{formConfig.title}</DialogTitle>
                <DialogDescription>{formConfig.description}</DialogDescription>
              </DialogHeader>
              <form
                className="flex min-h-0 flex-1 flex-col overflow-hidden"
                onSubmit={handleSubmit}
              >
                <ScrollArea className="min-h-0 flex-1">
                  <FieldGroup className="grid gap-4 px-0 py-4 sm:grid-cols-2">
                    {formConfig.fields.map((field) => (
                      <AddFormField
                        key={field.name}
                        field={field}
                        className={getAddFieldClassName(field)}
                        value={fieldValues[field.name]}
                        onFileValueChange={(files) =>
                          handleFileValueChange(field.name, files)
                        }
                        onValueChange={(value) =>
                          handleFieldValueChange(field.name, value)
                        }
                      />
                    ))}
                    {formType === "product" ? (
                      <SearchPreview
                        values={fieldValues}
                        defaultTitle="Product Name"
                        defaultDescription="Short product description"
                        pathPrefix="product"
                        slugSource="slug"
                        titleSource="metaTitle"
                        descriptionSource="metaDescription"
                        imagePreviewUrl={imagePreviewUrl}
                      />
                    ) : null}
                    {formType === "category" ? (
                      <SearchPreview
                        values={fieldValues}
                        defaultTitle="Title Tag"
                        defaultDescription="Meta Description"
                        pathPrefix="category"
                        slugSource="slug"
                        titleSource="metaTitle"
                        descriptionSource="metaDescription"
                      />
                    ) : null}
                  </FieldGroup>
                </ScrollArea>
                <DialogFooter className="shrink-0">
                  <Button type="submit" disabled={isPending}>
                    {isPending ? "Saving..." : "Save"}
                  </Button>
                  <DialogClose render={<Button type="button" variant="outline" />}>
                    Cancel
                  </DialogClose>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}

function AddFormField({
  field,
  className,
  value,
  onValueChange,
  onFileValueChange,
}: {
  field: AddFormField;
  className?: string;
  value?: string;
  onValueChange: (value: string | null) => void;
  onFileValueChange?: (files: FileList | null) => void;
}) {
  const fieldId = `add-${field.name}`;

  return (
    <Field className={className}>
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
          value={value ?? ""}
          required={field.required ?? false}
          onChange={(event) => onValueChange(event.target.value)}
          className={cn(
            "min-h-24 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"
          )}
        />
      ) : field.type === "file" ? (
        <input
          id={fieldId}
          name={field.name}
          type="file"
          accept="image/*"
          placeholder={field.placeholder}
          multiple={field.multiple === true}
          className="h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
          onChange={(event) => {
            onFileValueChange?.(event.target.files);
            onValueChange(
              Array.from(event.target.files ?? [])
                .map((file) => file.name)
                .join(", ")
            );
          }}
        />
      ) : (
        <Input
          id={fieldId}
          name={field.name}
          type={field.type ?? "text"}
          placeholder={field.placeholder}
          value={value ?? ""}
          required={field.required ?? true}
          onChange={(event) => onValueChange(event.target.value)}
        />
      )}
      {field.description ? (
        <FieldDescription>{field.description}</FieldDescription>
      ) : null}
    </Field>
  );
}

function getAddFieldClassName(field: AddFormField) {
  if (field.type === "file" || field.type === "textarea") {
    return "sm:col-span-2";
  }

  return undefined;
}

function getFormConfig(formType: FormType, categoryOptions: string[]) {
  const formConfig = formConfigs[formType];

  if (formType !== "product") {
    return formConfig;
  }

  return {
    ...formConfig,
    fields: formConfig.fields.map((field) =>
      field.name === "category"
        ? {
            ...field,
            options: categoryOptions,
          }
        : field
    ),
  };
}

function SearchPreview({
  values,
  defaultTitle,
  defaultDescription,
  pathPrefix,
  slugSource,
  titleSource = "name",
  descriptionSource = "description",
  imagePreviewUrl,
}: {
  values: FieldValues;
  defaultTitle: string;
  defaultDescription: string;
  pathPrefix: string;
  slugSource: string;
  titleSource?: string;
  descriptionSource?: string;
  imagePreviewUrl?: string | null;
}) {
  const title = values[titleSource] || values.name || defaultTitle;
  const description = values[descriptionSource] || defaultDescription;
  const slug =
    values[slugSource] ||
    getSlug(values.name ?? "") ||
    `${pathPrefix}-slug`;

  return (
    <div className="flex flex-col gap-3 sm:col-span-2">
      <div className="text-sm font-medium">Search Preview</div>
      <div className="rounded-md border p-4">
        <div className="flex gap-3">
          <div className="min-w-0">
            <div className="text-sm text-muted-foreground">
              example.com/{pathPrefix}/{slug}
            </div>
            <div className="mt-1 text-base font-medium text-primary">
              {title}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {description}
            </p>
          </div>
          {imagePreviewUrl ? (
            <div
              aria-label="Product image preview"
              className="size-16 shrink-0 rounded-md border bg-cover bg-center"
              style={{ backgroundImage: `url(${imagePreviewUrl})` }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function getSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
