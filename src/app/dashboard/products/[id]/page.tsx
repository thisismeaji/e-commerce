import { notFound } from "next/navigation";

import { ProgressLink } from "@/components/navigation-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  enrichedOrders,
  formatCurrency,
  getProduct,
  products,
} from "@/lib/dashboard-dummy-data";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  const productOrders = enrichedOrders.filter(
    (order) => order.productId === product.id
  );
  const totalRevenue = productOrders.reduce(
    (total, order) => total + order.totalAmount,
    0
  );
  const imageUrl = product.imageUrl.replace("w=96", "w=720");

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-sm text-muted-foreground">{product.id}</p>
        </div>
        <Button variant="outline" render={<ProgressLink href="/dashboard/products" />}>
          Back to Products
        </Button>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <img
            src={imageUrl}
            alt={product.name}
            className="aspect-video w-full object-cover"
          />
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
            <CardDescription>
              Basic product data from the dashboard product list.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <ProductInfo label="Product Name" value={product.name} />
              <ProductInfo label="Category" value={product.category} />
              <ProductInfo label="Price" value={formatCurrency(product.price)} />
              <ProductInfo label="Stock" value={`${product.stock}`} />
              <ProductInfo label="Created Date" value={product.createdDate} />
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Status</span>
                <div>
                  <Badge variant="outline">{product.status}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Sales Summary</CardTitle>
              <CardDescription>Connected order data.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <ProductInfo
                  label="Total Orders"
                  value={`${productOrders.length}`}
                />
                <ProductInfo
                  label="Total Revenue"
                  value={formatCurrency(totalRevenue)}
                />
                <ProductInfo label="Available Stock" value={`${product.stock}`} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Orders that include this product.</CardDescription>
            </CardHeader>
            <CardContent>
              {productOrders.length ? (
                <div className="flex flex-col gap-3">
                  {productOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between gap-3 border-b pb-3 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <div className="font-medium">{order.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {order.customerName}
                        </div>
                      </div>
                      <div className="text-right">
                        <div>{formatCurrency(order.totalAmount)}</div>
                        <div className="text-sm text-muted-foreground">
                          {order.orderStatus}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No orders.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ProductInfo({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
