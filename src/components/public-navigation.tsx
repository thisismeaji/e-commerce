"use client";

import * as React from "react";
import { CommandIcon, MenuIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Produk", href: "/produk" },
  { label: "Kontak", href: "/kontak" },
  { label: "Blog", href: "/blog" },
];

export function PublicNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <ProgressLink href="/" className="flex items-center gap-2">
          <CommandIcon className="size-5" />
          <span className="text-base font-semibold">E-Commerce</span>
        </ProgressLink>

        <nav className="hidden items-center gap-6 md:flex">
          {navigationItems.map((item) => (
            <ProgressLink
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </ProgressLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button nativeButton={false} render={<ProgressLink href="/kontak" />}>
            Konsultasi Gratis
          </Button>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger
            render={<Button variant="outline" size="icon" className="md:hidden" />}
          >
            <MenuIcon />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent side="right" className="sm:max-w-sm">
            <SheetHeader>
              <SheetTitle>
                <span className="flex items-center gap-2">
                  <CommandIcon className="size-5" />
                  E-Commerce
                </span>
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-2 px-4">
              {navigationItems.map((item) => (
                <ProgressLink
                  key={item.label}
                  href={item.href}
                  className="rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </ProgressLink>
              ))}
            </nav>
            <div className="px-4">
              <Button
                className="w-full"
                nativeButton={false}
                render={<ProgressLink href="/kontak" />}
                onClick={() => setIsOpen(false)}
              >
                Konsultasi Gratis
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
