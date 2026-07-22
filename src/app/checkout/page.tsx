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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/dashboard-dummy-data";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ShoppingBagIcon } from "lucide-react";

export default function CartCheckoutPage() {
  const { cartItems, getCartTotal, clearCart, isLoaded } = useCart();
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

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
              No Orders
            </h1>
            <p className="text-muted-foreground">
              Your cart is empty. You cannot proceed to checkout.
            </p>
          </div>
          <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
            Start Shopping
          </Button>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      toast.success("Order placed successfully. Thank you for shopping.");
      router.push("/");
    }, 1500);
  };

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Checkout</h1>
          <p className="text-muted-foreground">
            Complete your details to finish your order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]"
        >
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
                <CardDescription>Customer contact details.</CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                      <Input id="first-name" placeholder="First name" required />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                      <Input id="last-name" placeholder="Last name" required />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" placeholder="nama@example.com" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                    <Input id="phone" type="tel" placeholder="Phone number" required />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Address Shipping</CardTitle>
                <CardDescription>Destination shipping address.</CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="address">Address</FieldLabel>
                    <Input id="address" placeholder="Full address" required />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="city">City</FieldLabel>
                      <Input id="city" placeholder="City" required />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="postal-code">Postal Code</FieldLabel>
                      <Input id="postal-code" placeholder="Postal code" required />
                    </Field>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>
          </div>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>Review products before payment.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-1">
                {cartItems.map((item) => {
                  const imageUrl = item.imageUrl.replace("w=96", "w=480");
                  return (
                    <div key={item.id} className="flex gap-4">
                      <Image
                        src={imageUrl}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="size-16 rounded-md object-cover"
                      />
                      <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                        <div className="font-medium text-sm truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Quantity: {item.quantity}
                        </div>
                        <div className="text-sm font-semibold mt-0.5">
                          {formatCurrency(item.price * item.quantity)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Separator />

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
              </div>

              <Separator />

              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>

              <Button type="submit" className="w-full mt-2" disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : "Place Order"}
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </main>
  );
}
