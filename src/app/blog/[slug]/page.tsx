import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  blogArticles,
  getBlogArticleBySlug,
  getBlogSlug,
} from "@/lib/dashboard-dummy-data";

export function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: getBlogSlug(article.title),
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const imageUrl = article.thumbnail.replace("w=96", "w=960");

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <article className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex max-w-3xl flex-col gap-3">
          <Badge variant="outline" className="w-fit">
            {article.category}
          </Badge>
          <h1 className="text-3xl font-semibold">{article.title}</h1>
          <p className="text-muted-foreground">
            Ditulis oleh {article.author} · {article.views} views · Dibuat{" "}
            {article.createdAt}
          </p>
        </div>

        <Card>
          <img
            src={imageUrl}
            alt={article.title}
            className="aspect-video w-full object-cover"
          />
          <CardHeader>
            <CardTitle>{article.title}</CardTitle>
            <CardDescription>
              Artikel dummy dari data blog dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-muted-foreground">
            <p>
              Ini adalah halaman single post untuk artikel blog. Konten ini
              masih berupa dummy dan dapat diganti dengan isi artikel dari
              database nanti.
            </p>
            <p>
              Status artikel: {article.status}. Terakhir diperbarui pada{" "}
              {article.updatedAt}.
            </p>
          </CardContent>
        </Card>
      </article>
    </main>
  );
}
