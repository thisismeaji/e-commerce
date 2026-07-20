import { ProgressLink } from "@/components/navigation-progress";
import { Badge } from "@/components/ui/badge";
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
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Blog</h1>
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
                    A short summary of the dummy article to help visitors choose
                    what to read before opening the detail page.
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
