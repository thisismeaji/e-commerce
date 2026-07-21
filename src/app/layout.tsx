import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { NavigationProgressProvider } from "@/components/navigation-progress";
import { PublicNavigation } from "@/components/public-navigation";
import { PublicFooter } from "@/components/public-footer";
import { CartProvider } from "@/components/cart-context";
import { FavoriteProvider } from "@/components/favorite-context";
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: "E-Commerce",
  description: "A modern e-commerce app built with Next.js and shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-sans"
    >
      <body className="min-h-full flex flex-col">
        <NavigationProgressProvider>
          <CartProvider>
            <FavoriteProvider>
              <PublicNavigation />
              {children}
              <PublicFooter />
            </FavoriteProvider>
          </CartProvider>
        </NavigationProgressProvider>
        <Toaster />
        <SpeedInsights />
      </body>
    </html>
  );
}
