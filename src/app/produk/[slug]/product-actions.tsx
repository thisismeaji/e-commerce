"use client";

import { useCart } from "@/components/cart-context";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/dashboard-dummy-data";
import { useRouter } from "next/navigation";
import { HeartIcon } from "lucide-react";
import { useFavorites } from "@/components/favorite-context";

export function ProductActions({
  product,
}: {
  product: Product;
}) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const router = useRouter();
  const isProductFavorite = isFavorite(product.id);

  const handleAddToCart = () => {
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

  const handleCheckout = () => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
    router.push("/pembayaran");
  };

  const handleToggleFavorite = () => {
    const nextIsFavorite = toggleFavorite(product.id);

    toast.success(
      nextIsFavorite
        ? `${product.name} ditambahkan ke favorit.`
        : `${product.name} dihapus dari favorit.`
    );
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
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
        <Button className="flex-1" onClick={handleAddToCart}>
          Tambahkan ke keranjang
        </Button>
      </div>
      <Button
        variant="outline"
        className="w-full"
        onClick={handleCheckout}
      >
        Lanjut ke pembayaran
      </Button>
    </div>
  );
}
