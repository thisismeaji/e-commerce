import Image from "next/image";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";
import { type ReactNode } from "react";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatCurrency,
  getProductSlug,
  type Product,
} from "@/lib/dashboard-dummy-data";
import { getProductsFromDb } from "@/lib/products-db";
import { ProductCardActions } from "./product-card-actions";

export const dynamic = "force-dynamic";

const PRODUCTS_PER_PAGE = 12;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const products = await getProductsFromDb();
  const resolvedSearchParams = await searchParams;
  const searchQuery = getSearchParam(resolvedSearchParams.cari).trim();
  const page = Math.max(
    1,
    Number(getSearchParam(resolvedSearchParams.page)) || 1
  );
  const filteredProducts = filterProducts(products, searchQuery);
  const pageCount = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );
  const currentPage = Math.min(page, pageCount);
  const currentPageProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="flex items-center pt-[64px] sm:pt-[96px]">
          <div className="mx-auto flex w-full max-w-7xl justify-center">
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Produk Kami
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eu lectus eget lectus laoreet efficitur ac et eros. Quisque sit amet porttitor metus.
              </p>
            </div>
          </div>
        </section>

        <section
          id="product-catalog"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentPageProducts.length ? (
              currentPageProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <Card className="sm:col-span-2 lg:col-span-4">
                <CardHeader>
                  <CardTitle>Produk tidak ditemukan</CardTitle>
                  <CardDescription>
                    Coba kata kunci lain atau kosongkan kolom pencarian.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}
          </div>

          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length
                ? `Menampilkan ${(currentPage - 1) * PRODUCTS_PER_PAGE + 1}-${Math.min(
                    currentPage * PRODUCTS_PER_PAGE,
                    filteredProducts.length
                  )} dari ${filteredProducts.length} produk`
                : "Menampilkan 0 produk"}
            </p>
            <div className="flex items-center justify-center gap-2">
              <PaginationButton
                href={getProductsHref(searchQuery, 1)}
                disabled={currentPage === 1}
                label="Ke halaman pertama"
              >
                <ChevronsLeftIcon className="size-4" />
              </PaginationButton>
              <PaginationButton
                href={getProductsHref(searchQuery, currentPage - 1)}
                disabled={currentPage === 1}
                label="Ke halaman sebelumnya"
              >
                <ChevronLeftIcon className="size-4" />
              </PaginationButton>
              <div className="px-2 text-sm font-medium">
                Halaman {currentPage} dari {pageCount}
              </div>
              <PaginationButton
                href={getProductsHref(searchQuery, currentPage + 1)}
                disabled={currentPage >= pageCount}
                label="Ke halaman berikutnya"
              >
                <ChevronRightIcon className="size-4" />
              </PaginationButton>
              <PaginationButton
                href={getProductsHref(searchQuery, pageCount)}
                disabled={currentPage >= pageCount}
                label="Ke halaman terakhir"
              >
                <ChevronsRightIcon className="size-4" />
              </PaginationButton>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const productUrl = `/produk/${product.slug ?? getProductSlug(product.name)}`;
  const imageUrl = getDisplayImageUrl(product.imageUrl, "w=480");
  const isAvailable = product.status === "Active" && product.stock > 0;

  return (
    <Card>
      <Image
        src={imageUrl}
        alt={product.name}
        width={480}
        height={480}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <CardHeader className="gap-2">
        <CardDescription className="text-xs">{product.category}</CardDescription>
        <CardTitle className="text-base font-medium leading-snug">
          {product.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-3">
        <div className="text-lg font-semibold">
          {formatCurrency(product.price)}
        </div>
        <span
          className={`text-xs ${
            isAvailable ? "text-muted-foreground" : "text-destructive"
          }`}
        >
          {isAvailable ? `${product.stock} tersedia` : "Habis"}
        </span>
      </CardContent>
      <CardFooter className="gap-2">
        <ProductCardActions
          product={product}
          productUrl={productUrl}
          isAvailable={isAvailable}
        />
      </CardFooter>
    </Card>
  );
}

function PaginationButton({
  href,
  disabled,
  label,
  children,
}: {
  href: string;
  disabled: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <Button
      variant="outline"
      size="icon"
      disabled={disabled}
      nativeButton={false}
      render={<ProgressLink href={href} />}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">{children}</span>
    </Button>
  );
}

function filterProducts(products: Product[], searchQuery: string) {
  if (!searchQuery) return products;

  const normalizedQuery = searchQuery.toLowerCase();

  return products.filter((product) =>
    [product.id, product.name, product.category, product.status]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  );
}

function getProductsHref(searchQuery: string, page: number) {
  const params = new URLSearchParams();

  if (searchQuery) {
    params.set("cari", searchQuery);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();

  return query ? `/produk?${query}` : "/produk";
}

function getSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function getDisplayImageUrl(imageUrl: string, width: string) {
  return imageUrl.startsWith("data:")
    ? imageUrl
    : imageUrl.replace("w=96", width);
}
