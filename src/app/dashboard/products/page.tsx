import { ProductsTable } from "@/components/products-table";
import { getCategoriesFromDb } from "@/lib/categories-db";
import { getProductsFromDb } from "@/lib/products-db";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProductsFromDb(),
    getCategoriesFromDb(),
  ]);
  const categoryOptions = categories
    .filter((category) => category.status === "Active")
    .map((category) => category.name)
    .filter(Boolean);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <ProductsTable
        key={products.map((product) => product.id).join("-")}
        products={products}
        categoryOptions={categoryOptions}
      />
    </div>
  );
}
