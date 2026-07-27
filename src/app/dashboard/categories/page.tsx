import { CategoriesTable } from "@/components/categories-table";
import { getCategoriesFromDb } from "@/lib/categories-db";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await getCategoriesFromDb();

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <CategoriesTable
        key={categories.map((category) => category.id).join("-")}
        categories={categories}
      />
    </div>
  );
}
