"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  HeartIcon,
  PackageSearchIcon,
  ShoppingCartIcon,
} from "lucide-react";
import * as React from "react";
import { useSearchParams } from "next/navigation";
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

const PRODUCTS_PER_PAGE = 12;

export default function ProductsPage() {
  return (
    <React.Suspense>
      <ProductsContent />
    </React.Suspense>
  );
}

function ProductsContent() {
  const { addToCart } = useCart();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search")?.trim() ?? "";
  const [pageIndex, setPageIndex] = React.useState(0);
  const filteredProducts = React.useMemo(() => {
    if (!searchQuery) return products;

    const normalizedQuery = searchQuery.toLowerCase();

    return products.filter((product) =>
      [product.id, product.name, product.category, product.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [searchQuery]);
  const pageCount = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );
  const currentPageProducts = filteredProducts.slice(
    pageIndex * PRODUCTS_PER_PAGE,
    (pageIndex + 1) * PRODUCTS_PER_PAGE
  );

  React.useEffect(() => {
    setPageIndex(0);
  }, [searchQuery]);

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
      <main className="flex flex-1 flex-col">
        <section className="relative flex min-h-[calc(70svh-4rem)] items-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative mx-auto flex w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex max-w-2xl flex-col gap-6 text-white">
              <div className="flex w-fit items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-sm">
                <PackageSearchIcon className="size-4" />
                100 dummy products
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
                  Products
                </h1>
                <p className="max-w-xl text-base text-white/80 sm:text-lg">
                  Jelajahi katalog dummy dengan stok, harga, dan halaman detail
                  yang sudah terhubung ke cart dan checkout.
                </p>
              </div>
              <Button
                nativeButton={false}
                render={<a href="#product-catalog" />}
              >
                Lihat Katalog
              </Button>
            </div>
          </div>
        </section>

        <section
          id="product-catalog"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-semibold">Product Catalog</h2>
            <p className="text-muted-foreground">
              {searchQuery
                ? `Search results for "${searchQuery}".`
                : "A dummy product catalog connected to the checkout flow."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentPageProducts.length ? currentPageProducts.map((product) => {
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
                      onClick={() =>
                        toast.success(`${product.name} added to favorites!`)
                      }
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
            }) : (
              <Card className="sm:col-span-2 lg:col-span-4">
                <CardHeader>
                  <CardTitle>No products found</CardTitle>
                  <CardDescription>
                    Try another keyword or clear the search field.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}
          </div>

          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length
                ? `Showing ${pageIndex * PRODUCTS_PER_PAGE + 1}-${Math.min(
                    (pageIndex + 1) * PRODUCTS_PER_PAGE,
                    filteredProducts.length
                  )} of ${filteredProducts.length} products`
                : "Showing 0 products"}
            </p>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPageIndex(0)}
                disabled={pageIndex === 0}
              >
                <span className="sr-only">Go to first page</span>
                <ChevronsLeftIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setPageIndex((current) => Math.max(current - 1, 0))
                }
                disabled={pageIndex === 0}
              >
                <span className="sr-only">Go to previous page</span>
                <ChevronLeftIcon className="size-4" />
              </Button>
              <div className="px-2 text-sm font-medium">
                Page {pageIndex + 1} of {pageCount}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setPageIndex((current) =>
                    Math.min(current + 1, pageCount - 1)
                  )
                }
                disabled={pageIndex >= pageCount - 1}
              >
                <span className="sr-only">Go to next page</span>
                <ChevronRightIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPageIndex(pageCount - 1)}
                disabled={pageIndex >= pageCount - 1}
              >
                <span className="sr-only">Go to last page</span>
                <ChevronsRightIcon className="size-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
