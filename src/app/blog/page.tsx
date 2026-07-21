import { ArrowRightIcon, NewspaperIcon } from "lucide-react";

import { ProgressLink } from "@/components/navigation-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { blogArticles, getBlogSlug } from "@/lib/dashboard-dummy-data";

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="relative flex min-h-[calc(70svh-4rem)] items-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1920&q=80"
            alt=""
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative mx-auto flex w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex max-w-2xl flex-col gap-6 text-white">
              <div className="flex w-fit items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-sm">
                <NewspaperIcon className="size-4" />
                Store insights
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
                  Blog
                </h1>
                <p className="max-w-xl text-base text-white/80 sm:text-lg">
                  Baca artikel dummy tentang produk, belanja online, dan
                  strategi sederhana untuk mengelola toko.
                </p>
              </div>
              <Button nativeButton={false} render={<a href="#blog-archive" />}>
                Lihat Artikel
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </section>

        <section
          id="blog-archive"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-semibold">Article Archive</h2>
            <p className="text-muted-foreground">
              An archive of the latest articles about products, online shopping,
              and store strategy.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {blogArticles.map((article) => {
              const articleUrl = `/blog/${getBlogSlug(article.title)}`;
              const imageUrl = article.thumbnail.replace("w=96", "w=640");

              return (
                <Card key={article.no}>
                  <ProgressLink href={articleUrl}>
                    <img
                      src={imageUrl}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full object-cover"
                    />
                  </ProgressLink>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-muted-foreground">
                        {article.createdAt}
                      </span>
                      <Badge variant="outline">{article.category}</Badge>
                    </div>
                    <CardTitle>
                      <ProgressLink href={articleUrl}>
                        {article.title}
                      </ProgressLink>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      A short summary of the dummy article to help visitors
                      choose what to read before opening the detail page.
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
