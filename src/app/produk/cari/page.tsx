"use client";

import { HeartIcon, SearchIcon, ShoppingCartIcon } from "lucide-react";
import * as React from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { useCart } from "@/components/cart-context";
import { useFavorites } from "@/components/favorite-context";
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

export default function SearchPage() {
  return (
    <React.Suspense>
      <SearchContent />
    </React.Suspense>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const searchResults = React.useMemo(() => {
    if (!query) return [];

    const normalizedQuery = query.toLowerCase();

    return products.filter((product) =>
      [product.id, product.name, product.category, product.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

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
    <main className="flex min-h-screen flex-col bg-background">
      <section className="flex items-center pt-[64px] sm:pt-[96px]">
        <div className="mx-auto flex w-full max-w-7xl justify-center">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
              Hasil pencarian
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
              {query
                ? `Menampilkan produk yang cocok dengan "${query}".`
                : "Masukkan kata kunci dari kolom pencarian untuk menemukan produk."}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        {query ? (
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {searchResults.length} produk ditemukan
            </p>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<ProgressLink href="/produk" />}
            >
              Lihat semua produk
            </Button>
          </div>
        ) : null}

        {searchResults.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {searchResults.map((product) => {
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
            })}
          </div>
        ) : (
          <Card>
            <CardHeader className="items-center text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                <SearchIcon className="size-5 text-muted-foreground" />
              </div>
              <CardTitle>
                {query ? "Produk tidak ditemukan" : "Belum ada pencarian"}
              </CardTitle>
              <CardDescription>
                {query
                  ? "Coba kata kunci lain atau lihat semua produk yang tersedia."
                  : "Gunakan ikon search di header untuk mencari produk."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button
                nativeButton={false}
                render={<ProgressLink href="/produk" />}
              >
                Lihat Produk
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}
