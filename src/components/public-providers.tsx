"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

import { CartProvider } from "@/components/cart-context";
import { FavoriteProvider } from "@/components/favorite-context";
import { PublicFooter } from "@/components/public-footer";
import { PublicNavigation } from "@/components/public-navigation";

export function PublicProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) {
    return <>{children}</>;
  }

  return (
    <CartProvider>
      <FavoriteProvider>
        <PublicNavigation />
        {children}
        <PublicFooter />
      </FavoriteProvider>
    </CartProvider>
  );
}
