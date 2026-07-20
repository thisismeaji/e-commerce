"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getStatusLabel } from "@/components/table-toolbar";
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
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type RecordValue = string | number;

export type RecordField<TRecord> = {
  key: keyof TRecord;
  label: string;
  type?: React.HTMLInputTypeAttribute | "select";
  options?: string[];
  format?: (record: TRecord) => string;
};

export function DashboardRecordSheet<TRecord extends object>({
  open,
  mode,
  title,
  description,
  fields,
  record,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  mode: "view" | "edit";
  title: string;
  description: string;
  fields: RecordField<TRecord>[];
  record: TRecord | null;
  onOpenChange: (open: boolean) => void;
  onSave: (record: TRecord) => void;
}) {
  const [values, setValues] = React.useState<Record<string, string>>({});
  const isView = mode === "view";

  React.useEffect(() => {
    if (!record || !open) return;

    setValues(
      Object.fromEntries(
        fields.map((field) => [
          String(field.key),
          field.format
            ? field.format(record)
            : String((record[field.key] as RecordValue | undefined) ?? ""),
        ])
      )
    );
  }, [fields, open, record]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!record || isView) return;

    const nextRecord = { ...record } as TRecord;
    const mutableRecord = nextRecord as Record<keyof TRecord, unknown>;

    for (const field of fields) {
      const key = String(field.key);
      const currentValue = record[field.key];
      mutableRecord[field.key] =
        typeof currentValue === "number"
          ? Number(values[key] ?? 0)
          : values[key];
    }

    onSave(nextRecord);
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
          <FieldGroup className="gap-4 px-4">
            {record
              ? fields.map((field) => {
                  const fieldKey = String(field.key);
                  const fieldId = `${mode}-${fieldKey}`;

                  return (
                    <Field key={fieldKey}>
                      <FieldLabel htmlFor={fieldId}>{field.label}</FieldLabel>
                      {field.type === "select" && !isView ? (
                        <Select
                          value={values[fieldKey] ?? ""}
                          onValueChange={(value) =>
                            setValues((current) => ({
                              ...current,
                              [fieldKey]: value ?? "",
                            }))
                          }
                          items={(field.options ?? []).map((option) => ({
                            label: getStatusLabel(option),
                            value: option,
                          }))}
                        >
                          <SelectTrigger id={fieldId} className="w-full">
                            <SelectValue placeholder={field.label} />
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
                      ) : (
                        <Input
                          id={fieldId}
                          type={field.type === "select" ? "text" : field.type}
                          value={values[fieldKey] ?? ""}
                          disabled={isView}
                          onChange={(event) =>
                            setValues((current) => ({
                              ...current,
                              [fieldKey]: event.target.value,
                            }))
                          }
                        />
                      )}
                    </Field>
                  );
                })
              : null}
          </FieldGroup>
          <SheetFooter>
            {isView ? (
              <Button type="button" onClick={() => onOpenChange(false)}>
                Tutup
              </Button>
            ) : (
              <Button type="submit">Simpan Perubahan</Button>
            )}
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
