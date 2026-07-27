"use client";

import { HeartIcon, ShoppingCartIcon } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/components/cart-context";
import { useFavorites } from "@/components/favorite-context";
import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import { type Product } from "@/lib/dashboard-dummy-data";

export function ProductCardActions({
  product,
  productUrl,
  isAvailable,
}: {
  product: Product;
  productUrl: string;
  isAvailable: boolean;
}) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const isProductFavorite = isFavorite(product.id);

  function handleAddToCart() {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} berhasil ditambahkan ke keranjang.`);
  }

  function handleToggleFavorite() {
    const nextIsFavorite = toggleFavorite(product.id);

    toast.success(
      nextIsFavorite
        ? `${product.name} ditambahkan ke favorit.`
        : `${product.name} dihapus dari favorit.`
    );
  }

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        aria-label="Tambahkan ke favorit"
        onClick={handleToggleFavorite}
      >
        <HeartIcon
          className={`size-4 ${
            isProductFavorite ? "fill-red-500 text-red-500" : ""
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
        onClick={handleAddToCart}
      >
        <ShoppingCartIcon className="size-4" />
      </Button>
    </>
  );
}
