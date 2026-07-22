"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";

import { TableRowActions } from "@/components/table-row-actions";
import { TableToolbar } from "@/components/table-toolbar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getBlogSlug, type BlogArticle } from "@/lib/dashboard-dummy-data";

const blogTableHeaders = [
  "No",
  "Thumbnail",
  "Article Title",
  "Category",
  "Author",
  "Views",
  "Status",
  "Created At",
  "Updated At",
  "Action",
];

export function BlogTable({ articles }: { articles: BlogArticle[] }) {
  const [records, setRecords] = React.useState(articles);

  function deleteRecord(record: BlogArticle) {
    setRecords((current) =>
      current.filter((currentRecord) => currentRecord.no !== record.no)
    );
    toast.success("Blog deleted.");
  }

  return (
    <div className="flex flex-col gap-4">
      <TableToolbar
        columns={blogTableHeaders}
        addLabel="Add Post"
        formType="blog"
        addHref="/dashboard/blog/post"
        tabs={["Tabs 1", "Tabs 2", "Tabs 3"]}
      />
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {blogTableHeaders.map((header) => (
                <TableHead key={header}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length ? (
              records.map((article) => (
                <TableRow key={article._id ?? article.no}>
                  <TableCell>{article.no}</TableCell>
                  <TableCell>
                    <Image
                      src={article.thumbnail}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-md object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{article.title}</TableCell>
                  <TableCell>{article.category}</TableCell>
                  <TableCell>{article.author}</TableCell>
                  <TableCell>{article.views}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{article.status}</Badge>
                  </TableCell>
                  <TableCell>{article.createdAt}</TableCell>
                  <TableCell>{article.updatedAt}</TableCell>
                  <TableCell>
                    <TableRowActions
                      actions={[
                        {
                          label: "Edit",
                          href: article._id
                            ? `/dashboard/blog/post?id=${article._id}`
                            : `/dashboard/blog/post?slug=${getBlogSlug(article.title)}`,
                        },
                        {
                          label: "View",
                          href: `/blog/${getBlogSlug(article.title)}`,
                        },
                        {
                          label: "Delete",
                          destructive: true,
                          onSelect: () => deleteRecord(article),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={blogTableHeaders.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No blog articles.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
