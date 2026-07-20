"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { blogArticles, getBlogSlug } from "@/lib/dashboard-dummy-data";

type BlogPostFormValues = {
  thumbnail: string;
  title: string;
  content: string;
  category: string;
  author: string;
  views: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  seoSlug: string;
};

const statusOptions = ["Published", "Draft", "Archived"];

const emptyValues: BlogPostFormValues = {
  thumbnail: "",
  title: "",
  content: "",
  category: "",
  author: "",
  views: "0",
  status: "Draft",
  createdAt: "",
  updatedAt: "",
  seoTitle: "",
  seoDescription: "",
  seoKeywords: "",
  seoSlug: "",
};

export function BlogPostForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const recordId = searchParams.get("id");
  const articleSlug = searchParams.get("slug");
  const isEdit = Boolean(recordId);
  const [values, setValues] = React.useState(emptyValues);
  const [isLoading, setIsLoading] = React.useState(isEdit);
  const [isPending, setIsPending] = React.useState(false);

  React.useEffect(() => {
    if (!recordId) return;

    let isMounted = true;

    async function loadRecord() {
      setIsLoading(true);

      const response = await fetch(
        `/api/dashboard-records?type=blog&id=${recordId}`
      );
      const result = (await response.json().catch(() => null)) as {
        message?: string;
        record?: Partial<BlogPostFormValues>;
      } | null;

      if (!isMounted) return;

      setIsLoading(false);

      if (!response.ok || !result?.record) {
        toast.error(result?.message ?? "Failed to load post.");
        return;
      }

      setValues({
        thumbnail: String(result.record.thumbnail ?? ""),
        title: String(result.record.title ?? ""),
        content: String(result.record.content ?? ""),
        category: String(result.record.category ?? ""),
        author: String(result.record.author ?? ""),
        views: String(result.record.views ?? "0"),
        status: String(result.record.status ?? "Draft"),
        createdAt: String(result.record.createdAt ?? ""),
        updatedAt: String(result.record.updatedAt ?? ""),
        seoTitle: String(result.record.seoTitle ?? ""),
        seoDescription: String(result.record.seoDescription ?? ""),
        seoKeywords: String(result.record.seoKeywords ?? ""),
        seoSlug: String(result.record.seoSlug ?? ""),
      });
    }

    loadRecord();

    return () => {
      isMounted = false;
    };
  }, [recordId]);

  React.useEffect(() => {
    if (recordId || !articleSlug) return;

    const article = blogArticles.find(
      (currentArticle) => getBlogSlug(currentArticle.title) === articleSlug
    );

    if (!article) {
      toast.error("Post not found.");
      return;
    }

    setValues({
      thumbnail: article.thumbnail,
      title: article.title,
      content: article.content ?? "",
      category: article.category,
      author: article.author,
      views: String(article.views),
      status: article.status,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
      seoTitle: article.title,
      seoDescription: "",
      seoKeywords: article.category,
      seoSlug: getBlogSlug(article.title),
    });
  }, [articleSlug, recordId]);

  function updateValue(name: keyof BlogPostFormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);

    const response = await fetch("/api/dashboard-records", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: recordId,
        type: "blog",
        data: {
          ...values,
          views: Number(values.views),
        },
      }),
    });
    const result = (await response.json().catch(() => null)) as {
      id?: string;
      message?: string;
    } | null;

    setIsPending(false);

    if (!response.ok) {
      toast.error(result?.message ?? "Failed to save post.");
      return;
    }

    toast.success(
      result?.message ?? (isEdit ? "Post updated." : "Post saved.")
    );

    if (!isEdit && result?.id) {
      router.replace(`/dashboard/blog/post?id=${result.id}`);
      return;
    }

    router.refresh();
  }

  return (
    <form
      className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]"
      onSubmit={handleSubmit}
    >
      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
          <CardDescription>Write the main article content.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="gap-4">
            <Field>
              <FieldLabel htmlFor="title">Article Title</FieldLabel>
              <Input
                id="title"
                value={values.title}
                onChange={(event) => updateValue("title", event.target.value)}
                placeholder="Article title"
                required
                disabled={isLoading}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="content">Isi Article</FieldLabel>
              <textarea
                id="content"
                value={values.content}
                onChange={(event) =>
                  updateValue("content", event.target.value)
                }
                placeholder="Tulis isi artikel di sini"
                required
                disabled={isLoading}
                className="min-h-96 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Meta</CardTitle>
            <CardDescription>
              Thumbnail, category, date, and status.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="gap-4">
              <Field>
                <FieldLabel htmlFor="thumbnail">Thumbnail</FieldLabel>
                <Input
                  id="thumbnail"
                  value={values.thumbnail}
                  onChange={(event) =>
                    updateValue("thumbnail", event.target.value)
                  }
                  placeholder="Thumbnail URL"
                  required
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="category">Category</FieldLabel>
                <Input
                  id="category"
                  value={values.category}
                  onChange={(event) =>
                    updateValue("category", event.target.value)
                  }
                  placeholder="Category"
                  required
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="author">Author</FieldLabel>
                <Input
                  id="author"
                  value={values.author}
                  onChange={(event) =>
                    updateValue("author", event.target.value)
                  }
                  placeholder="Author"
                  required
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="views">Views</FieldLabel>
                <Input
                  id="views"
                  type="number"
                  min="0"
                  value={values.views}
                  onChange={(event) => updateValue("views", event.target.value)}
                  required
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="status">Status</FieldLabel>
                <Select
                  value={values.status}
                  onValueChange={(value) => updateValue("status", value ?? "")}
                  items={statusOptions.map((status) => ({
                    label: status,
                    value: status,
                  }))}
                >
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {statusOptions.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="createdAt">Created At</FieldLabel>
                <Input
                  id="createdAt"
                  type="date"
                  value={values.createdAt}
                  onChange={(event) =>
                    updateValue("createdAt", event.target.value)
                  }
                  required
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="updatedAt">Updated At</FieldLabel>
                <Input
                  id="updatedAt"
                  type="date"
                  value={values.updatedAt}
                  onChange={(event) =>
                    updateValue("updatedAt", event.target.value)
                  }
                  required
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seoTitle">SEO Title</FieldLabel>
                <Input
                  id="seoTitle"
                  value={values.seoTitle}
                  onChange={(event) =>
                    updateValue("seoTitle", event.target.value)
                  }
                  placeholder="SEO title"
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seoSlug">SEO Slug</FieldLabel>
                <Input
                  id="seoSlug"
                  value={values.seoSlug}
                  onChange={(event) =>
                    updateValue("seoSlug", event.target.value)
                  }
                  placeholder="seo-friendly-slug"
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seoKeywords">SEO Keywords</FieldLabel>
                <Input
                  id="seoKeywords"
                  value={values.seoKeywords}
                  onChange={(event) =>
                    updateValue("seoKeywords", event.target.value)
                  }
                  placeholder="keyword satu, keyword dua"
                  disabled={isLoading}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seoDescription">
                  SEO Description
                </FieldLabel>
                <textarea
                  id="seoDescription"
                  value={values.seoDescription}
                  onChange={(event) =>
                    updateValue("seoDescription", event.target.value)
                  }
                  placeholder="Short description for search engines"
                  disabled={isLoading}
                  className="min-h-24 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
                />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2">
          <Button type="submit" disabled={isLoading || isPending}>
            {isPending ? "Saving..." : isEdit ? "Update Post" : "Save Post"}
          </Button>
          <Button
            type="button"
            variant="outline"
            nativeButton={false}
            render={<ProgressLink href="/dashboard/blog" />}
          >
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}
