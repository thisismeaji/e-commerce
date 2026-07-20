"use client";

import { HeartIcon, ShoppingCartIcon } from "lucide-react";
import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatCurrency,
  getProductSlug,
  products,
} from "@/lib/dashboard-dummy-data";
import { useCart } from "@/components/cart-context";
import { toast } from "sonner";

export default function ProductsPage() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} has been added to your cart!`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Products</h1>
          <p className="text-muted-foreground">
            A dummy product catalog connected to the checkout flow.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const productUrl = `/product/${getProductSlug(product.name)}`;
            const imageUrl = product.imageUrl.replace("w=96", "w=480");
            const isAvailable =
              product.status === "Active" && product.stock > 0;

            return (
              <Card key={product.id}>
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
                <CardHeader>
                  <div className="flex flex-col gap-1">
                    <CardTitle>{product.name}</CardTitle>
                    <CardDescription>{product.category}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <div className="text-2xl font-semibold">
                    {formatCurrency(product.price)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Stock: {product.stock}
                  </p>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Add to Favorites"
                    onClick={() => toast.success(`${product.name} added to favorites!`)}
                  >
                    <HeartIcon className="size-4" />
                  </Button>
                  <Button
                    className="flex-1"
                    disabled={!isAvailable}
                    nativeButton={false}
                    render={<ProgressLink href={productUrl} />}
                  >
                    {isAvailable ? "View Product" : "Unavailable"}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={!isAvailable}
                    aria-label="Add to Cart"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCartIcon className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
