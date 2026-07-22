import { notFound } from "next/navigation";
import Image from "next/image";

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
            Written by {article.author} - {article.views} views - Created{" "}
            {article.createdAt}
          </p>
        </div>

        <Card>
          <Image
            src={imageUrl}
            alt={article.title}
            width={960}
            height={540}
            priority
            className="aspect-video w-full object-cover"
          />
          <CardHeader>
            <CardTitle>{article.title}</CardTitle>
            <CardDescription>
              Dummy article from dashboard blog data.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-muted-foreground">
            <p>
              This is a single post page for the blog article. The content is
              still dummy copy and can be replaced with article content from
              the database later.
            </p>
            <p>
              Article status: {article.status}. Last updated on{" "}
              {article.updatedAt}.
            </p>
          </CardContent>
        </Card>
      </article>
    </main>
  );
}
