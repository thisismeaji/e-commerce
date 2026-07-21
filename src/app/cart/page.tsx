"use client";

import * as React from "react";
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
      <main className="flex min-h-screen flex-col bg-background">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <ShoppingBagIcon className="h-10 w-10 text-muted-foreground" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Your Cart Is Empty
            </h1>
            <p className="text-muted-foreground">
              You have not added any products to your cart yet.
            </p>
          </div>
          <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
            Start Shopping
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Shopping Cart</h1>
          <p className="text-muted-foreground">
            Manage the products you selected before continuing to checkout.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* List of items */}
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => {
              const productUrl = `/product/${getProductSlug(item.name)}`;
              const imageUrl = item.imageUrl.replace("w=96", "w=480");

              return (
                <Card key={item.id} className="overflow-visible">
                  <CardContent className="flex gap-4 p-4">
                    <img
                      src={imageUrl}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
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
                          Category: {item.category}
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
                            toast.success(`${item.name} removed from cart.`);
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

          {/* Cart Summary */}
          <div>
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Shopping Summary</CardTitle>
                <CardDescription>A breakdown of your shopping costs.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{formatCurrency(shipping)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (11%)</span>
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
                  render={<ProgressLink href="/checkout" />}
                >
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
