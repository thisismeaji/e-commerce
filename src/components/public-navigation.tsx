"use client";

import * as React from "react";
import {
  CommandIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  ShoppingCartIcon,
  XIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { useCart } from "@/components/cart-context";
import { useFavorites } from "@/components/favorite-context";
import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/tentang" },
  { label: "Products", href: "/produk" },
  { label: "Contact", href: "/kontak" },
  { label: "Blog", href: "/blog" },
];

export function PublicNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const { getCartCount } = useCart();
  const { favoriteProductIds } = useFavorites();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!isSearchOpen) return;

    searchInputRef.current?.focus();
  }, [isSearchOpen]);

  React.useEffect(() => {
    if (!isSearchOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen]);

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = searchQuery.trim();
    const nextUrl = query
      ? `/produk?search=${encodeURIComponent(query)}#product-catalog`
      : "/produk#product-catalog";

    router.push(nextUrl);
    setIsSearchOpen(false);
    setIsOpen(false);
  }

  const count = mounted ? getCartCount() : 0;
  const favoriteCount = mounted ? favoriteProductIds.length : 0;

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

        <div className="hidden md:flex items-center gap-0">
          <Button
            variant="ghost"
            size="icon"
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen((current) => !current)}
          >
            <SearchIcon className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            nativeButton={false}
            render={<ProgressLink href="/favorit" />}
            aria-label="Favorites"
            className="relative"
          >
            <HeartIcon className="size-4" />
            {favoriteCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {favoriteCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            nativeButton={false}
            render={<ProgressLink href="/cart" />}
            aria-label="Cart"
            className="relative"
          >
            <ShoppingCartIcon className="size-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {count}
              </span>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-0 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen((current) => !current)}
          >
            <SearchIcon className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            nativeButton={false}
            render={<ProgressLink href="/favorit" />}
            aria-label="Favorites"
            className="relative"
          >
            <HeartIcon className="size-4" />
            {favoriteCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {favoriteCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            nativeButton={false}
            render={<ProgressLink href="/cart" />}
            aria-label="Cart"
            className="relative"
          >
            <ShoppingCartIcon className="size-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {count}
              </span>
            )}
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" />}
            >
              <MenuIcon className="size-5" />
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
              <nav className="flex flex-col gap-2 px-4 mt-6">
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
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/20 px-4 pt-24 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          onClick={() => setIsSearchOpen(false)}
        >
          <form
            className="flex w-full max-w-2xl items-center gap-2 rounded-lg border bg-background p-3 shadow-lg"
            onSubmit={submitSearch}
            onClick={(event) => event.stopPropagation()}
          >
            <SearchIcon className="size-4 text-muted-foreground" />
            <Input
              ref={searchInputRef}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products..."
              className="h-9"
            />
            <Button type="submit" size="sm">
              Search
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close search"
              onClick={() => setIsSearchOpen(false)}
            >
              <XIcon className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </header>
  );
}
