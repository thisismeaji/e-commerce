"use client";

import * as React from "react";
import Image from "next/image";
import { useCart } from "@/components/cart-context";
import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  Trash2Icon,
} from "lucide-react";
import { formatCurrency, getProductSlug } from "@/lib/dashboard-dummy-data";
import { toast } from "sonner";

export default function CartPage() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    isLoaded,
  } = useCart();

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? 5 : 0;
  const tax = subtotal * 0.11;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <main className="flex flex-col bg-background">
        <section className="flex items-center pt-[64px] sm:pt-[96px]">
          <div className="mx-auto flex w-full max-w-7xl justify-center">
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Keranjang Belanja
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Simpan produk pilihanmu di sini sebelum melanjutkan ke proses
                checkout.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
          <Card>
            <CardHeader className="items-center text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                <ShoppingBagIcon className="size-5 text-muted-foreground" />
              </div>
              <CardTitle>Keranjang masih kosong</CardTitle>
              <CardDescription>
                Tambahkan produk ke keranjang untuk melihat ringkasan belanja.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
                Lihat Produk
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    );
  }

  return (
    <main className="flex flex-col bg-background">
      <section className="flex items-center pt-[64px] sm:pt-[96px]">
        <div className="mx-auto flex w-full max-w-7xl justify-center">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
              Keranjang Belanja
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
              Kelola produk yang sudah kamu pilih sebelum menyelesaikan
              pembelian.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* List of items */}
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => {
              const productUrl = `/produk/${getProductSlug(item.name)}`;
              const imageUrl = item.imageUrl.replace("w=96", "w=480");

              return (
                <Card key={item.id} className="overflow-visible">
                  <CardContent className="flex gap-4 p-4">
                    <Image
                      src={imageUrl}
                      alt={item.name}
                      width={96}
                      height={96}
                      loading="lazy"
                      className="size-20 rounded-md object-cover sm:size-24 animate-fade-in"
                    />
                    <div className="flex flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div className="flex flex-col gap-1">
                        <ProgressLink
                          href={productUrl}
                          className="font-medium hover:underline text-base text-foreground"
                        >
                          {item.name}
                        </ProgressLink>
                        <span className="text-xs text-muted-foreground">
                          Kategori: {item.category}
                        </span>
                        <span className="text-base font-semibold mt-1">
                          {formatCurrency(item.price)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                        {/* Quantity controls */}
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="size-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <MinusIcon className="size-3" />
                            <span className="sr-only">Decrease</span>
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="size-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                          >
                            <PlusIcon className="size-3" />
                            <span className="sr-only">Increase</span>
                          </Button>
                        </div>

                        {/* Remove button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => {
                            removeFromCart(item.id);
                            toast.success(`${item.name} dihapus dari keranjang.`);
                          }}
                        >
                          <Trash2Icon className="size-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Ringkasan keranjang */}
          <div>
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Ringkasan belanja</CardTitle>
                <CardDescription>Rincian biaya belanja kamu.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pengiriman</span>
                    <span>{formatCurrency(shipping)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pajak (11%)</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                <Button
                  className="w-full mt-2"
                  nativeButton={false}
                  render={<ProgressLink href="/pembayaran" />}
                >
                  Lanjut ke pembayaran
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
