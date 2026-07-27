import { notFound } from "next/navigation";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { ProductActions } from "./product-actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/dashboard-dummy-data";
import { getProductBySlugFromDb } from "@/lib/products-db";

export const dynamic = "force-dynamic";

export default async function ProductCheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlugFromDb(slug);

  if (!product) {
    notFound();
  }

  const imageUrl = getDisplayImageUrl(product.imageUrl);
  const galleryImageUrls = getGalleryImageUrls(product.galleryImageUrls);
  const isAvailable = product.status === "Active" && product.stock > 0;
  const subtotal = product.price;
  const shipping = 5;
  const total = subtotal + shipping;

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 py-6 sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="flex flex-col gap-4">
          <Card>
            <Image
              src={imageUrl}
              alt={product.name}
              width={960}
              height={960}
              priority
              className="aspect-square w-full object-cover sm:aspect-video lg:aspect-square"
            />
          </Card>
          {galleryImageUrls.length ? (
            <Card>
              <CardHeader>
                <CardTitle>Galeri Produk</CardTitle>
                <CardDescription>Gambar tambahan produk.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {galleryImageUrls.map((galleryImageUrl, index) => (
                    <Image
                      key={`${galleryImageUrl}-${index}`}
                      src={getDisplayImageUrl(galleryImageUrl)}
                      alt={`${product.name} ${index + 1}`}
                      width={240}
                      height={240}
                      loading="lazy"
                      className="aspect-square w-full rounded-md object-cover"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : null}
          </div>

          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <CardTitle>{product.name}</CardTitle>
                    <CardDescription>{product.category}</CardDescription>
                  </div>
                  <Badge variant="outline">
                    {getStatusLabel(product.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-3xl font-semibold">
                  {formatCurrency(product.price)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Produk contoh untuk alur pembayaran. Data produk ini
                  terhubung dari daftar produk dashboard.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ProductMeta label="ID Produk" value={product.id} />
                  <ProductMeta label="Stok" value={`${product.stock}`} />
                  <ProductMeta label="Dibuat" value={product.createdDate} />
                  <ProductMeta label="Kategori" value={product.category} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pembayaran</CardTitle>
                <CardDescription>Tinjau ringkasan pesanan.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 text-sm">
                  <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
                  <SummaryRow label="Pengiriman" value={formatCurrency(shipping)} />
                  <div className="border-t pt-3">
                    <SummaryRow label="Total" value={formatCurrency(total)} />
                  </div>
                </div>
                {isAvailable ? (
                  <ProductActions product={product} />
                ) : (
                  <Button className="w-full" disabled>
                    Tidak tersedia
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}

function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    Active: "Aktif",
    Draft: "Draft",
    "Out of Stock": "Stok habis",
  };

  return labels[status] ?? status;
}

function ProductMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function getDisplayImageUrl(imageUrl: string) {
  return imageUrl.startsWith("data:")
    ? imageUrl
    : imageUrl.replace("w=96", "w=960");
}

function getGalleryImageUrls(galleryImageUrls?: string[]) {
  return (galleryImageUrls ?? []).filter(Boolean);
}
