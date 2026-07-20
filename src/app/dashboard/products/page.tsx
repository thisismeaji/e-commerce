import { ProductsTable } from "@/components/products-table";
import { products } from "@/lib/dashboard-dummy-data";

export default function ProductsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <ProductsTable products={products} />
    </div>
  );
}
