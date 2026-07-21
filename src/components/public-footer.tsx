"use client";

import { CommandIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";

const footerSections = [
  {
    title: "Toko",
    links: [
      { label: "Beranda", href: "/" },
      { label: "Produk", href: "/produk" },
      { label: "Favorit", href: "/favorit" },
      { label: "Keranjang", href: "/cart" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "Tentang", href: "/tentang" },
      { label: "Kontak", href: "/kontak" },
      { label: "Blog", href: "/blog" },
      { label: "Bantuan", href: "/kontak" },
    ],
  },
  {
    title: "Akun",
    links: [
      { label: "Masuk", href: "/login" },
      { label: "Daftar", href: "/register" },
      { label: "Checkout", href: "/checkout" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Kategori",
    links: [
      { label: "Apparel", href: "/produk?search=Apparel" },
      { label: "Accessories", href: "/produk?search=Accessories" },
      { label: "Home", href: "/produk?search=Home" },
      { label: "Electronics", href: "/produk?search=Electronics" },
    ],
  },
  {
    title: "Lainnya",
    links: [
      { label: "Produk terbaru", href: "/produk" },
      { label: "Artikel terbaru", href: "/blog" },
      { label: "Customer support", href: "/kontak" },
      { label: "Admin area", href: "/dashboard" },
    ],
  },
];

export function PublicFooter() {
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex max-w-sm flex-col gap-3">
            <ProgressLink href="/" className="flex items-center gap-2">
              <CommandIcon className="size-5" />
              <span className="text-base font-semibold">E-Commerce</span>
            </ProgressLink>
            <p className="text-sm text-muted-foreground">
              Katalog produk sederhana untuk menemukan pilihan favorit,
              menyimpan item, dan checkout dengan alur yang rapi.
            </p>
          </div>

          <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
            Lihat produk
          </Button>
        </div>

        <div className="grid gap-8 border-t py-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {footerSections.map((section) => (
            <nav key={section.title} className="flex flex-col gap-4">
              <h2 className="text-sm font-medium">{section.title}</h2>
              <div className="flex flex-col gap-3">
                {section.links.map((item) => (
                  <ProgressLink
                    key={item.label}
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </ProgressLink>
                ))}
              </div>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 E-Commerce. All rights reserved.</p>
          <div className="flex flex-wrap gap-0 md:justify-end">
            <ProgressLink
              href="#"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <InstagramBrandIcon />
            </ProgressLink>
            <ProgressLink
              href="#"
              aria-label="TikTok"
              className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <TiktokBrandIcon />
            </ProgressLink>
            <ProgressLink
              href="#"
              aria-label="Facebook"
              className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <FacebookBrandIcon />
            </ProgressLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function InstagramBrandIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
    </svg>
  );
}

function TiktokBrandIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M16.6 5.82a5.63 5.63 0 0 0 3.33 1.08v3.05a8.58 8.58 0 0 1-3.33-.68v5.92A6.31 6.31 0 1 1 10.3 8.9c.33 0 .65.03.96.08v3.18a3.21 3.21 0 1 0 2.24 3.05V2h3.1c.16 1.44.95 2.74 2.06 3.57-.63-.03-1.32-.25-2.06-.75Z" />
    </svg>
  );
}

function FacebookBrandIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M14 8.5V6.75c0-.83.67-1.25 1.35-1.25H17V2.7c-.8-.11-1.58-.2-2.6-.2-2.63 0-4.4 1.6-4.4 4.5v1.5H7v3.2h3V22h4V11.7h2.75l.45-3.2H14Z" />
    </svg>
  );
}
