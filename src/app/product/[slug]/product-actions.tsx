"use client";

import * as React from "react";
import { useCart } from "@/components/cart-context";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/dashboard-dummy-data";
import { useRouter } from "next/navigation";

export function ProductActions({
  product,
  slug,
}: {
  product: Product;
  slug: string;
}) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} berhasil ditambahkan ke keranjang!`);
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
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col gap-2">
      <Button className="w-full" onClick={handleAddToCart}>
        Tambah ke Keranjang
      </Button>
      <Button
        variant="outline"
        className="w-full"
        onClick={handleCheckout}
      >
        Lanjut ke Pembayaran
      </Button>
    </div>
  );
}
