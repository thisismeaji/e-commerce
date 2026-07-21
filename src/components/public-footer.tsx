"use client";

import { CommandIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { ProgressLink } from "@/components/navigation-progress";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/tentang" },
  { label: "Products", href: "/produk" },
  { label: "Favorites", href: "/favorit" },
  { label: "Contact", href: "/kontak" },
  { label: "Blog", href: "/blog" },
];

export function PublicFooter() {
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <ProgressLink href="/" className="flex items-center gap-2">
            <CommandIcon className="size-5" />
            <span className="text-base font-semibold">E-Commerce</span>
          </ProgressLink>

          <nav className="flex flex-wrap justify-center gap-4 md:justify-end">
            {footerLinks.map((item) => (
              <ProgressLink
                key={item.label}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </ProgressLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-2 border-t pt-6 text-center text-sm text-muted-foreground md:flex-row md:justify-between md:text-left">
          <p>© 2026 E-Commerce. All rights reserved.</p>
          <p>Product catalog and articles for online store needs.</p>
        </div>
      </div>
    </footer>
  );
}
