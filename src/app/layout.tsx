import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { NavigationProgressProvider } from "@/components/navigation-progress";
import { PublicProviders } from "@/components/public-providers";
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: "E-Commerce",
  description: "Aplikasi e-commerce modern yang dibuat dengan Next.js dan shadcn/ui",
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
          <PublicProviders>{children}</PublicProviders>
        </NavigationProgressProvider>
        <Toaster />
        {process.env.NODE_ENV === "production" ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
