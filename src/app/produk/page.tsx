"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  HeartIcon,
  ShoppingCartIcon,
} from "lucide-react";
import * as React from "react";
import Image from "next/image";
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
import { useFavorites } from "@/components/favorite-context";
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
  const { isFavorite, toggleFavorite } = useFavorites();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("cari")?.trim() ?? "";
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
    toast.success(`${product.name} berhasil ditambahkan ke keranjang.`);
  };

  const handleToggleFavorite = (product: typeof products[0]) => {
    const nextIsFavorite = toggleFavorite(product.id);

    toast.success(
      nextIsFavorite
        ? `${product.name} ditambahkan ke favorit.`
        : `${product.name} dihapus dari favorit.`
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="flex items-center pt-[64px] sm:pt-[96px]">
          <div className="mx-auto flex w-full max-w-7xl justify-center">
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Produk Kami
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eu lectus eget lectus laoreet efficitur ac et eros. Quisque sit amet porttitor metus.
              </p>
            </div>
          </div>
        </section>

        <section
          id="product-catalog"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentPageProducts.length ? currentPageProducts.map((product) => {
              const productUrl = `/produk/${getProductSlug(product.name)}`;
              const imageUrl = product.imageUrl.replace("w=96", "w=480");
              const isAvailable =
                product.status === "Active" && product.stock > 0;
              const isProductFavorite = isFavorite(product.id);

              return (
                <Card key={product.id}>
                  <Image
                    src={imageUrl}
                    alt={product.name}
                    width={480}
                    height={480}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <CardHeader className="gap-2">
                    <CardDescription className="text-xs">
                      {product.category}
                    </CardDescription>
                    <CardTitle className="text-base font-medium leading-snug">
                      {product.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-end justify-between gap-3">
                    <div className="text-lg font-semibold">
                      {formatCurrency(product.price)}
                    </div>
                    <span
                      className={`text-xs ${
                        isAvailable
                          ? "text-muted-foreground"
                          : "text-destructive"
                      }`}
                    >
                      {isAvailable ? `${product.stock} tersedia` : "Habis"}
                    </span>
                  </CardContent>
                  <CardFooter className="gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Tambahkan ke favorit"
                      onClick={() => handleToggleFavorite(product)}
                    >
                      <HeartIcon
                        className={`size-4 ${
                          isProductFavorite
                            ? "fill-red-500 text-red-500"
                            : ""
                        }`}
                      />
                    </Button>
                    <Button
                      className="flex-1"
                      disabled={!isAvailable}
                      nativeButton={false}
                      render={<ProgressLink href={productUrl} />}
                    >
                      {isAvailable ? "Lihat Produk" : "Tidak tersedia"}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      disabled={!isAvailable}
                      aria-label="Tambahkan ke keranjang"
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
                  <CardTitle>Produk tidak ditemukan</CardTitle>
                  <CardDescription>
                    Coba kata kunci lain atau kosongkan kolom pencarian.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}
          </div>

          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length
                ? `Menampilkan ${pageIndex * PRODUCTS_PER_PAGE + 1}-${Math.min(
                    (pageIndex + 1) * PRODUCTS_PER_PAGE,
                    filteredProducts.length
                  )} dari ${filteredProducts.length} produk`
                : "Menampilkan 0 produk"}
            </p>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPageIndex(0)}
                disabled={pageIndex === 0}
              >
                <span className="sr-only">Ke halaman pertama</span>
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
                <span className="sr-only">Ke halaman sebelumnya</span>
                <ChevronLeftIcon className="size-4" />
              </Button>
              <div className="px-2 text-sm font-medium">
                Halaman {pageIndex + 1} dari {pageCount}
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
                <span className="sr-only">Ke halaman berikutnya</span>
                <ChevronRightIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPageIndex(pageCount - 1)}
                disabled={pageIndex >= pageCount - 1}
              >
                <span className="sr-only">Ke halaman terakhir</span>
                <ChevronsRightIcon className="size-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
