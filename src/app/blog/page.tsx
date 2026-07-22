import Image from "next/image";

import { ProgressLink } from "@/components/navigation-progress";
import {
  Card,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { blogArticles, getBlogSlug } from "@/lib/dashboard-dummy-data";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function BlogPage() {
  return (
    <div className="flex flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="flex items-center pt-[64px] sm:pt-[96px]">
          <div className="mx-auto flex w-full max-w-7xl justify-center">
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Blog
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                eu lectus eget lectus laoreet efficitur ac et eros. Quisque sit
                amet porttitor metus.
              </p>
            </div>
          </div>
        </section>

        <section
          id="blog-archive"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {blogArticles.map((article) => {
              const articleUrl = `/blog/${getBlogSlug(article.title)}`;
              const imageUrl = article.thumbnail.replace("w=96", "w=640");

              return (
                <Card key={article.no} className="pt-0">
                  <ProgressLink href={articleUrl}>
                    <Image
                      src={imageUrl}
                      alt={article.title}
                      width={640}
                      height={360}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                  </ProgressLink>
                  <CardHeader className="gap-3">
                    <CardDescription className="text-xs">
                      {article.category} -{" "}
                      {dateFormatter.format(new Date(article.createdAt))}
                    </CardDescription>
                    <div className="flex flex-col gap-2">
                      <h2 className="text-lg font-semibold leading-snug">
                        <ProgressLink href={articleUrl}>
                          {article.title}
                        </ProgressLink>
                      </h2>
                      <CardDescription>
                        A short summary of the dummy article to help visitors
                        choose what to read before opening the detail page.
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
