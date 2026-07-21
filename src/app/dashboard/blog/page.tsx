import { BlogTable } from "@/components/blog-table";
import { blogArticles, type BlogArticle } from "@/lib/dashboard-dummy-data";
import { getMongoDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

async function getDatabaseArticles() {
  const db = await getMongoDb();
  const records = await db
    .collection("blogs")
    .find({})
    .sort({ updatedRecordAt: -1, createdRecordAt: -1 })
    .toArray();

  return records.map((record, index) => ({
    _id: String(record._id),
    no: record.no ?? index + 1,
    thumbnail: record.thumbnail,
    title: record.title,
    content: record.content,
    category: record.category,
    author: record.author,
    views: record.views,
    status: record.status,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  }));
}

export default async function BlogPage() {
  const databaseArticles = await getDatabaseArticles();
  const articles = [...databaseArticles, ...blogArticles];

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <BlogTable articles={articles} />
    </div>
  );
}
