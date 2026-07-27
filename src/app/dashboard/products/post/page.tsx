import { ProductPostForm } from "@/components/product-post-form";
import { getMongoDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

async function getCategoryOptions() {
  try {
    const db = await getMongoDb();
    const categories = await db
      .collection<{ name?: string; status?: string }>("categories")
      .find({ status: "Active" })
      .sort({ name: 1 })
      .toArray();

    return categories
      .map((category) => category.name)
      .filter((name): name is string => Boolean(name));
  } catch {
    return [];
  }
}

export default async function ProductPostPage() {
  const categoryOptions = await getCategoryOptions();

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <ProductPostForm categoryOptions={categoryOptions} />
    </div>
  );
}
