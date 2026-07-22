"use client";

import { HeartIcon, ShoppingCartIcon } from "lucide-react";
import Image from "next/image";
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

export default function FavoritesPage() {
  const { addToCart } = useCart();
  const { favoriteProductIds, removeFavorite, isLoaded } = useFavorites();

  const favoriteProducts = products.filter((product) =>
    favoriteProductIds.includes(product.id)
  );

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

  const handleRemoveFavorite = (product: typeof products[0]) => {
    removeFavorite(product.id);
    toast.success(`${product.name} dihapus dari favorit.`);
  };

  if (!isLoaded) {
    return (
      <main className="flex flex-col bg-background">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8" />
      </main>
    );
  }

  return (
    <main className="flex flex-col bg-background">
      <section className="flex items-center pt-[64px] sm:pt-[96px]">
        <div className="mx-auto flex w-full max-w-7xl justify-center">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
              Produk Favorit
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              tempor luctus risus, mattis egestas urna. Pellentesque ac
              fringilla sem, at efficitur.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
        {favoriteProducts.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {favoriteProducts.map((product) => {
              const productUrl = `/produk/${getProductSlug(product.name)}`;
              const imageUrl = product.imageUrl.replace("w=96", "w=480");
              const isAvailable =
                product.status === "Active" && product.stock > 0;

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
                      aria-label="Hapus dari favorit"
                      onClick={() => handleRemoveFavorite(product)}
                    >
                      <HeartIcon className="size-4 fill-red-500 text-red-500" />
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
                <HeartIcon className="size-5 text-muted-foreground" />
              </div>
              <CardTitle>Belum ada favorit</CardTitle>
              <CardDescription>
                Simpan produk yang kamu suka dari halaman produk.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
                Lihat Produk
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}
